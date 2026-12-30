import type { Metadata } from "next";
import Image from "next/image";
import { Figure, PageHeader, Photo, Section, SectionHeading, TextLink, container } from "@/components/ui";
import { getInitiatives, getMetrics } from "@/content";
import { buildPalNorte } from "@/content/community";
import { speaking } from "@/content/media";
import { formatDate, l } from "@/lib/i18n";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";
import { SplitTitle } from "@/components/site/split-title";

const copy = {
  en: {
    title: "Build Pa’l Norte",
    lede: "A project incubator born in Matamoros. I am its co-founder, CEO and President.",
    description: "How Tech & Tacos became Build Pa’l Norte: an incubator, community and hackathons for technology entrepreneurship in northern Mexico.",
    story: "From a meetup to an incubator",
    hackathon: "The first hackathon",
    hackathonLede: "July 25 and 26, 2026, at Plaza 11-11 in Matamoros, organized with Peseros.",
    categories: "Challenge categories",
    work: "What we do",
    timeline: "So far, and next",
    vision: "What comes next for the north",
    team: "Executive committee",
    other: "Community and philanthropy",
    site: "Visit buildpalnorte.com",
    recap: "Read the hackathon recap",
    discord: "Join the Discord",
  },
  es: {
    title: "Build Pa’l Norte",
    lede: "Una incubadora de proyectos nacida en Matamoros. Soy su cofundador, CEO y presidente.",
    description: "Cómo Tech & Tacos se convirtió en Build Pa’l Norte: incubadora, comunidad y hackathons para el emprendimiento tecnológico en el norte de México.",
    story: "De una reunión a una incubadora",
    hackathon: "El primer hackathon",
    hackathonLede: "25 y 26 de julio de 2026, en Plaza 11-11, Matamoros, organizado con Peseros.",
    categories: "Categorías de reto",
    work: "Lo que hacemos",
    timeline: "Lo que va y lo que sigue",
    vision: "Lo que sigue para el norte",
    team: "Comité ejecutivo",
    other: "Comunidad y filantropía",
    site: "Visitar buildpalnorte.com",
    recap: "Leer el recuento del hackathon",
    discord: "Unirse al Discord",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/community", title: t.title, description: t.description, image: "community" });
}

export default async function Community({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];
  const group = speaking.find((item) => item.id === "hackathon-2026")?.image;
  const workshop = speaking.find((item) => item.id === "tec-workshops")?.image;
  const figures = getMetrics(["hackathonPeople", "hackathonProjects", "hackathonHours", "hackathonCategories"]);
  const others = getInitiatives().filter((item) => item.id !== "build-pal-norte");

  return (
    <>
      <PageHeader title={t.title} lede={t.lede}>
        <p className="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [--delay:120ms]">
          <Image src="/media/bpn/mark.png" alt="" width={256} height={256} className="size-10 rounded-xl" />
          <TextLink href="https://buildpalnorte.com/">{t.site}</TextLink>
          <TextLink href="https://discord.gg/uqxY6XgsKW">{t.discord}</TextLink>
        </p>
      </PageHeader>

      {group && (
        <div className={container}>
          <Photo shot={group} lang={lang} priority sizes="(max-width: 1152px) 100vw, 1088px" className="enter [--delay:160ms]" />
        </div>
      )}

      <Section>
        <SectionHeading title={t.story} />
        <ol className="mt-12">
          {buildPalNorte.story.map((chapter) => (
            <li key={chapter.title.en} className="reveal grid gap-3 border-t border-border py-8 md:grid-cols-12 md:gap-8">
              <h3 className="text-2xl font-semibold tracking-[-0.022em] md:col-span-5">{chapter.title[lang]}</h3>
              <p className="text-lg leading-relaxed text-muted md:col-span-7">{chapter.body[lang]}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading title={t.hackathon} lede={t.hackathonLede} />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((metric) => (
            <Figure key={metric.id} metric={metric} lang={lang} />
          ))}
        </div>
        <h3 className="reveal mt-16 font-semibold">{t.categories}</h3>
        <ul className="reveal mt-4 grid gap-x-8 gap-y-3 text-xl tracking-[-0.018em] md:grid-cols-2">
          {buildPalNorte.categories.map((category) => (
            <li key={category.en}>{category[lang]}</li>
          ))}
        </ul>
        <p className="mt-8">
          <TextLink href="https://buildpalnorte.com/recap">{t.recap}</TextLink>
        </p>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SplitTitle text={t.work} className="title" />
            <ul className="reveal mt-8 grid gap-x-6 gap-y-2.5 text-lg sm:grid-cols-2">
              {buildPalNorte.work.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
          </div>
          {workshop && <Photo shot={workshop} lang={lang} sizes="(max-width: 1024px) 100vw, 544px" className="reveal" />}
        </div>
      </Section>

      <Section>
        <SectionHeading title={t.timeline} />
        <ol className="mt-10">
          {buildPalNorte.timeline.map((entry) => (
            <li key={entry.date + entry.text.en} className="reveal grid gap-1 border-t border-border py-5 md:grid-cols-12 md:gap-8">
              <time dateTime={entry.date} className="tabular-nums text-muted md:col-span-3">
                {formatDate(entry.date, lang)}
              </time>
              <p className="text-lg font-medium md:col-span-9">{entry.text[lang]}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading title={t.vision} />
        <p className="reveal mt-8 max-w-3xl text-[clamp(1.375rem,2.6vw,2rem)] font-medium leading-snug tracking-[-0.022em]">
          {buildPalNorte.vision[lang]}
        </p>
        <h3 className="reveal mt-16 font-semibold">{t.team}</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {buildPalNorte.committee.map((member) => (
            <li key={member.name} className="reveal border-t border-border pt-4">
              <p className="font-semibold">{member.name}</p>
              <p className="text-sm text-muted">{member.role[lang]}</p>
            </li>
          ))}
        </ul>
      </Section>

      {others.length > 0 && (
        <Section>
          <SectionHeading title={t.other} />
          <ul className="mt-10">
            {others.map((item) => (
              <li key={item.id} className="border-t border-border py-7">
                <h3 className="text-2xl font-semibold tracking-[-0.022em]">{item.name}</h3>
                <p className="mt-1 font-medium">{item.role[lang]}</p>
                <p className="mt-2 max-w-2xl text-muted">{item.summary[lang]}</p>
                {item.url && <TextLink href={item.url}>{l("Visit", "Visitar")[lang]}</TextLink>}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
