import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getProject, getProjects, projectName } from "@/content";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { isLocale, locales, type Locale } from "@/lib/i18n";

export const dynamic = "force-static";
export const dynamicParams = false;

const pages = ["home", "work", "experience", "institutions", "community", "media", "about", "writing", "contact"] as const;

export const generateStaticParams = () =>
  locales.flatMap((lang) =>
    [...pages, ...getProjects().map((project) => project.slug)].map((slug) => ({ lang, slug }))
  );

function heading(slug: string, lang: Locale) {
  if (slug === "home") return profile.headline[lang];
  if (slug === "community") return "Build Pa’l Norte";
  const project = getProject(slug);
  if (project) return projectName(project, lang);
  return ui.nav[slug as (typeof pages)[number]][lang];
}

export async function GET(_: Request, { params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });

  const portrait = await readFile(path.join(process.cwd(), "public/media/og/portrait.png"));
  const title = heading(slug, lang);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#fff3ea",
          background: "linear-gradient(135deg, #0b0503 30%, #5c1d0a 68%, #e4571a 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={`data:image/png;base64,${portrait.toString("base64")}`}
          width={508}
          height={640}
          style={{ position: "absolute", right: 20, bottom: -30 }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 760 }}>
          <div style={{ display: "flex", fontSize: 30 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: title.length > 30 ? 62 : 84, lineHeight: 1.04, letterSpacing: "-0.04em" }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 26, opacity: 0.8 }}>{profile.roles[lang]}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
