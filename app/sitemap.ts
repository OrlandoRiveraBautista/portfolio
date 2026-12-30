import type { MetadataRoute } from "next";
import { getProjects } from "@/content";
import { locales } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/work",
    ...getProjects()
      .filter((project) => project.publication === "published")
      .map((project) => `/work/${project.slug}`),
    "/experience",
    "/institutions",
    "/community",
    "/media",
    "/about",
    "/writing",
    "/contact",
  ];

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: absoluteUrl(lang, path),
      alternates: { languages: { en: absoluteUrl("en", path), "es-MX": absoluteUrl("es", path) } },
    }))
  );
}
