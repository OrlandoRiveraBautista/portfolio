import { getProjects, projectName } from "@/content";
import { profile } from "@/content/profile";
import type { Project } from "@/content/types";
import { htmlLang, type Locale } from "./i18n";
import { absoluteUrl } from "./seo";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const personId = `${profile.url}/#person`;

const organization = (name: string, url?: string) => ({
  "@type": "Organization",
  name,
  ...(url && { url }),
});

export function personSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.alternateNames,
        url: profile.url,
        image: `${profile.url}/me-hero.webp`,
        description: profile.description[lang],
        jobTitle: profile.roles[lang],
        sameAs: profile.social.map((link) => link.url),
        worksFor: [
          organization("Peseros, Inc.", "https://www.peseros.com/"),
          organization("Molten Cloud", "https://www.moltencloud.com/"),
          organization("Build Pa’l Norte", "https://buildpalnorte.com/"),
          organization("Hex Star Technologies LLC"),
        ],
        knowsLanguage: ["en", "es"],
      },
      {
        "@type": "Organization",
        name: "Build Pa’l Norte",
        url: "https://buildpalnorte.com/",
        founder: [{ "@id": personId }],
      },
      {
        "@type": "Organization",
        name: "Hex Star Technologies LLC",
        foundingDate: "2019",
        founder: { "@id": personId },
      },
      {
        "@type": "WebSite",
        name: profile.name,
        url: profile.url,
        inLanguage: htmlLang[lang],
        about: { "@id": personId },
      },
      {
        "@type": "ItemList",
        name: lang === "en" ? "Projects" : "Proyectos",
        itemListElement: getProjects()
          .filter((project) => project.publication === "published")
          .map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: projectName(project, lang),
            url: absoluteUrl(lang, `/work/${project.slug}`),
          })),
      },
    ],
  };
}

export function projectSchema(project: Project, lang: Locale) {
  const url = absoluteUrl(lang, `/work/${project.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: projectName(project, lang),
        description: project.summary[lang],
        url,
        inLanguage: htmlLang[lang],
        // Only claim authorship where the role says so.
        ...(project.contributions || project.role
          ? { contributor: { "@type": "Person", "@id": personId, name: profile.name } }
          : {}),
        ...(project.links && { sameAs: project.links.map((link) => link.url) }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: absoluteUrl(lang) },
          { "@type": "ListItem", position: 2, name: lang === "en" ? "Work" : "Proyectos", item: absoluteUrl(lang, "/work") },
          { "@type": "ListItem", position: 3, name: projectName(project, lang), item: url },
        ],
      },
    ],
  };
}
