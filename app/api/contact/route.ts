import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const limits = { name: 100, email: 200, message: 5000 };
const emailPattern = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/;

const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => entities[char]);

const field = (value: unknown, max: number) => {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= max ? text : null;
};

const page = (body: string) =>
  `<!DOCTYPE html><html><body style="margin:0;padding:32px 20px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1d1d1f;line-height:1.6"><div style="max-width:560px;margin:0 auto">${body}</div></body></html>`;

/* The confirmation goes to an address a stranger typed, so it repeats nothing they sent. */
const confirmation = {
  en: {
    subject: "Your message arrived",
    lines: ["Thanks for writing. I read every message and will get back to you.", "Orlando Rivera-Bautista", "Founder · Technology Leader · Software Engineer"],
  },
  es: {
    subject: "Recibí tu mensaje",
    lines: ["Gracias por escribir. Leo todos los mensajes y te voy a responder.", "Orlando Rivera-Bautista", "Fundador · Líder tecnológico · Ingeniero de software"],
  },
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // The hidden field is only ever filled in by bots. Tell them it worked.
  if (body.website) return NextResponse.json({ message: "Email sent successfully" });

  const name = field(body.name, limits.name)?.replace(/[\r\n]+/g, " ");
  const email = field(body.email, limits.email);
  const message = field(body.message, limits.message);

  if (!name || !email || !emailPattern.test(email) || !message) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const { EMAIL_HOST, EMAIL_PORT, EMAIL_SECURE, EMAIL_USER, EMAIL_PASSWORD, EMAIL_FROM, EMAIL_TO } = process.env;

  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASSWORD) {
    console.error("Missing email configuration in environment variables");
    return NextResponse.json({ error: "Email service is not configured properly" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: parseInt(EMAIL_PORT || "587"),
    secure: EMAIL_SECURE === "true", // true for 465, false for other ports
    auth: { user: EMAIL_USER, pass: EMAIL_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: EMAIL_FROM || EMAIL_USER,
      to: EMAIL_TO || EMAIL_USER,
      replyTo: { name, address: email },
      subject: `Website message from ${name}`,
      html: page(
        `<p><strong>${escapeHtml(name)}</strong><br>${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`
      ),
      text: `${name}\n${email}\n\n${message}`,
    });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  // The message is already delivered, so a failed confirmation must not report failure.
  const reply = confirmation[body.lang === "es" ? "es" : "en"];
  try {
    await transporter.sendMail({
      from: EMAIL_FROM || EMAIL_USER,
      to: email,
      subject: reply.subject,
      html: page(reply.lines.map((line) => `<p>${line}</p>`).join("")),
      text: reply.lines.join("\n\n"),
    });
  } catch (error) {
    console.error("Error sending confirmation:", error);
  }

  return NextResponse.json({ message: "Email sent successfully" });
}
