import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { href, isLocale, locales, type Locale } from "./i18n";

export type LangParams = Promise<{ lang: string }>;

export async function getLang(params: LangParams): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export const langStaticParams = () => locales.map((lang) => ({ lang }));

export const absoluteUrl = (lang: Locale, path = "/") => {
  const local = href(lang, path);
  return local === "/" ? profile.url : `${profile.url}${local}`;
};

export function pageMetadata({
  lang,
  path,
  title,
  description,
  image = "home",
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  /** Slug of the generated Open Graph image. */
  image?: string;
}): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${profile.name}`;
  const images = [{ url: `/og/${lang}/${image}`, width: 1200, height: 630, alt: fullTitle }];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: absoluteUrl(lang, path),
      languages: {
        en: absoluteUrl("en", path),
        "es-MX": absoluteUrl("es", path),
        "x-default": absoluteUrl("en", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: lang === "en" ? "en_US" : "es_MX",
      alternateLocale: lang === "en" ? "es_MX" : "en_US",
      url: absoluteUrl(lang, path),
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
