import type { Metadata } from "next";
import { ArticleList } from "@/components/sections";
import { PageHeader, Section } from "@/components/ui";
import { getArticles } from "@/content";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "Writing",
    lede: "Notes on building technology from the border, published through Build Pa’l Norte.",
    description: "Articles by Orlando Rivera on hackathons, community, border technology and events, published by Build Pa’l Norte.",
  },
  es: {
    title: "Artículos",
    lede: "Apuntes sobre construir tecnología desde la frontera, publicados en Build Pa’l Norte.",
    description: "Artículos de Orlando Rivera sobre hackathons, comunidad, tecnología fronteriza y eventos, publicados en Build Pa’l Norte.",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/writing", title: t.title, description: t.description, image: "writing" });
}

export default async function Writing({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      <Section className="!pt-0">
        <ArticleList items={getArticles()} lang={lang} />
      </Section>
    </>
  );
}
