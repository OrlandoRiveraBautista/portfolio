"use client";

import { useState } from "react";
import { CheckIcon } from "@animateicons/react/lucide/check-icon";
import { CopyIcon } from "@animateicons/react/lucide/copy-icon";
import { SendIcon } from "@animateicons/react/lucide/send-icon";
import {
  Alert,
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextArea,
  TextField,
} from "@heroui/react";
import { profile } from "@/content/profile";
import type { Locale } from "@/lib/i18n";
import { useHoverIcon } from "./site/use-hover-icon";

const copyText = {
  en: {
    name: "Name",
    email: "Email",
    message: "Message",
    placeholder: "you@example.com",
    send: "Send message",
    sending: "Sending",
    sentTitle: "Message sent",
    sentBody: "I’ll get back to you soon.",
    again: "Send another message",
    errorTitle: "Your message was not sent",
    errorBody: `Try again, or email me at ${profile.email}.`,
    copy: "Copy email address",
    copied: "Email address copied",
  },
  es: {
    name: "Nombre",
    email: "Correo",
    message: "Mensaje",
    placeholder: "tu@ejemplo.com",
    send: "Enviar mensaje",
    sending: "Enviando",
    sentTitle: "Mensaje enviado",
    sentBody: "Te respondo pronto.",
    again: "Enviar otro mensaje",
    errorTitle: "No se pudo enviar tu mensaje",
    errorBody: `Intenta de nuevo o escríbeme a ${profile.email}.`,
    copy: "Copiar correo",
    copied: "Correo copiado",
  },
} satisfies Record<Locale, Record<string, string>>;

export function CopyEmail({ lang }: { lang: Locale }) {
  const [copied, setCopied] = useState(false);
  const { ref, hoverProps } = useHoverIcon();
  const Icon = copied ? CheckIcon : CopyIcon;
  const t = copyText[lang];

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      isIconOnly
      size="sm"
      variant="ghost"
      aria-label={copied ? t.copied : t.copy}
      onPress={copy}
      {...hoverProps}
    >
      <Icon ref={ref} size={16} className="inline-flex" />
    </Button>
  );
}

function Fields({ lang }: { lang: Locale }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const { ref, hoverProps } = useHoverIcon();
  const isSending = status === "sending";
  const t = copyText[lang];

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      if (!response.ok) throw new Error("Failed to send message");
      setStatus("sent");
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center py-14 text-center">
        <p className="heading">{t.sentTitle}</p>
        <p className="mt-2 text-muted">{t.sentBody}</p>
        <Button className="mt-6" variant="tertiary" onPress={() => setStatus("idle")}>
          {t.again}
        </Button>
      </div>
    );
  }

  return (
    <Form onSubmit={submit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="name" isRequired maxLength={100} variant="secondary" autoComplete="name">
          <Label>{t.name}</Label>
          <Input />
          <FieldError />
        </TextField>
        <TextField name="email" type="email" isRequired maxLength={200} variant="secondary" autoComplete="email">
          <Label>{t.email}</Label>
          <Input placeholder={t.placeholder} />
          <FieldError />
        </TextField>
      </div>
      <TextField name="message" isRequired maxLength={5000} variant="secondary">
        <Label>{t.message}</Label>
        <TextArea rows={5} className="resize-none" />
        <FieldError />
      </TextField>

      {/* Left empty by people. Bots fill it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {status === "error" && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{t.errorTitle}</Alert.Title>
            <Alert.Description>{t.errorBody}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      <Button type="submit" size="lg" fullWidth isPending={isSending} {...hoverProps}>
        {isSending ? (
          <>
            <Spinner color="current" size="sm" />
            {t.sending}
          </>
        ) : (
          <>
            {t.send}
            <SendIcon ref={ref} size={18} className="inline-flex" />
          </>
        )}
      </Button>
    </Form>
  );
}

export function ContactForm({ lang }: { lang: Locale }) {
  return (
    <Card className="rounded-3xl p-6 md:p-8">
      <Fields lang={lang} />
    </Card>
  );
}
