import type { Metadata } from "next";
import { ProjectCard, ProjectRow } from "@/components/sections";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { getProjects } from "@/content";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "Work",
    lede: "Companies, products and civic technology, each with its real status.",
    description: "Peseros, US Border Time, Aulapps, DaylyBread, Pulsar and civic technology projects by Orlando Rivera-Bautista.",
    civicTitle: "Civic and government technology",
    civicLede: "Work for cities and regions, including prototypes and proposals that are not yet in operation.",
  },
  es: {
    title: "Proyectos",
    lede: "Empresas, productos y tecnología cívica, cada uno con su estado real.",
    description: "Peseros, US Border Time, Aulapps, DaylyBread, Pulsar y proyectos de tecnología cívica de Orlando Rivera-Bautista.",
    civicTitle: "Tecnología cívica y de gobierno",
    civicLede: "Trabajo para ciudades y regiones, incluidos prototipos y propuestas que todavía no operan.",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/work", title: t.title, description: t.description, image: "work" });
}

export default async function Work({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];
  const projects = getProjects();
  // Flagships and ventures, with the illustrated cards first.
  const cards = projects
    .filter((project) => project.tier !== "civic")
    .sort((a, b) => Number(Boolean(b.cover)) - Number(Boolean(a.cover)));
  const civic = projects.filter((project) => project.tier === "civic");

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      <Section className="!pt-0">
        <div className="grid gap-5 lg:grid-cols-2">
          {cards.map((project) => (
            // A card without an image runs full width, so it never stretches beside a tall one.
            <ProjectCard key={project.slug} project={project} lang={lang} className={project.cover ? "" : "lg:col-span-2"} />
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading title={t.civicTitle} lede={t.civicLede} />
        <ul className="mt-12">
          {civic.map((project) => (
            <ProjectRow key={project.slug} project={project} lang={lang} />
          ))}
        </ul>
      </Section>
    </>
  );
}
