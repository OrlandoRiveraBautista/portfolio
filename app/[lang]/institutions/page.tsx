import type { Metadata } from "next";
import { EngagementList, ProjectRow } from "@/components/sections";
import { PageHeader, Photo, Section, SectionHeading, container } from "@/components/ui";
import { getEngagements, getProjects } from "@/content";
import { focusAreas } from "@/content/engagements";
import { speaking } from "@/content/media";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "Government, industry and economic development",
    lede: "Where technology meets the organizations that run cities, industry and regional economies on both sides of the border.",
    description: "Orlando Rivera-Bautista’s work with chambers, economic development organizations and government around Matamoros and Brownsville.",
    areas: "Where I focus",
    record: "What has happened so far",
    recordLede: "Each entry says what took place. Being listed here does not mean an organization endorses or partners with me unless it says so.",
    projects: "Civic and public-sector projects",
  },
  es: {
    title: "Gobierno, industria y desarrollo económico",
    lede: "Donde la tecnología se encuentra con las organizaciones que mueven ciudades, industria y economías regionales a ambos lados de la frontera.",
    description: "El trabajo de Orlando Rivera-Bautista con cámaras, organismos de desarrollo económico y gobierno en Matamoros y Brownsville.",
    areas: "En qué me enfoco",
    record: "Lo que ha pasado hasta ahora",
    recordLede: "Cada punto dice lo que ocurrió. Aparecer aquí no significa que una organización me respalde o sea mi socia, salvo que así se indique.",
    projects: "Proyectos cívicos y de sector público",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/institutions", title: t.title, description: t.description, image: "institutions" });
}

export default async function Institutions({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];
  const stage = speaking.find((item) => item.id === "encuentro-2026")?.image;
  const civic = getProjects().filter((project) => project.tier === "civic");

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      {stage && (
        <div className={container}>
          <Photo
            shot={stage}
            lang={lang}
            priority
            sizes="(max-width: 1152px) 100vw, 1088px"
            className="enter [--delay:160ms]"
            imageClassName="aspect-[4/3] w-full object-cover object-[50%_35%] md:aspect-[2/1]"
          />
        </div>
      )}
      <Section>
        <SectionHeading title={t.record} lede={t.recordLede} />
        <div className="mt-10">
          <EngagementList items={getEngagements()} lang={lang} detailed />
        </div>
      </Section>
      <Section>
        <SectionHeading title={t.areas} />
        <ul className="reveal mt-10 grid gap-x-8 gap-y-3 text-xl font-medium tracking-[-0.018em] sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <li key={area.en}>{area[lang]}</li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading title={t.projects} />
        <ul className="mt-10">
          {civic.map((project) => (
            <ProjectRow key={project.slug} project={project} lang={lang} />
          ))}
        </ul>
      </Section>
    </>
  );
}
