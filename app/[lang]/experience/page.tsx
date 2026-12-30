import type { Metadata } from "next";
import { ExperienceList } from "@/components/sections";
import { PageHeader, Section, SectionHeading, TextLink } from "@/components/ui";
import { getExperience } from "@/content";
import { href } from "@/lib/i18n";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "Experience",
    lede: "Founder, technology leader and software engineer. My own contributions are kept separate from what whole companies achieve.",
    description: "Orlando Rivera-Bautista’s experience: Peseros, Build Pa’l Norte, Hex Star Technologies, Molten Cloud and earlier work.",
    current: "Current",
    earlier: "Earlier",
    more: "See the projects behind these roles",
  },
  es: {
    title: "Trayectoria",
    lede: "Fundador, líder tecnológico e ingeniero de software. Mi aportación personal va aparte de los logros de cada empresa.",
    description: "Trayectoria de Orlando Rivera-Bautista: Peseros, Build Pa’l Norte, Hex Star Technologies, Molten Cloud y trabajo anterior.",
    current: "Actual",
    earlier: "Antes",
    more: "Ver los proyectos detrás de estos roles",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/experience", title: t.title, description: t.description, image: "experience" });
}

export default async function ExperiencePage({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];
  const roles = getExperience();

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      <Section className="!pt-0">
        <SectionHeading title={t.current} />
        <div className="mt-8">
          <ExperienceList items={roles.filter((item) => item.tier === "current")} lang={lang} detailed />
        </div>
      </Section>
      <Section>
        <SectionHeading title={t.earlier} />
        <div className="mt-8">
          <ExperienceList items={roles.filter((item) => item.tier === "earlier")} lang={lang} />
        </div>
        <p className="mt-8">
          <TextLink href={href(lang, "/work")}>{t.more}</TextLink>
        </p>
      </Section>
    </>
  );
}
