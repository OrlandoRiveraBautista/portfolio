import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/home/hero";
import {
  ArticleList,
  ContactBlock,
  EngagementList,
  ExperienceList,
  MediaEntry,
  ProjectCard,
  ProjectMeta,
  Quote,
  projectHref,
} from "@/components/sections";
import { Figure, Photo, Section, SectionHeading, TextLink, container } from "@/components/ui";
import {
  getArticles,
  getEngagements,
  getExperience,
  getMedia,
  getMetrics,
  getProject,
  getSpeaking,
  getTestimonials,
} from "@/content";
import { buildPalNorte } from "@/content/community";
import { speaking } from "@/content/media";
import { biography, profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { href } from "@/lib/i18n";
import { JsonLd, personSchema } from "@/lib/json-ld";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";
import { SplitTitle } from "@/components/site/split-title";

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMetadata({
    lang,
    path: "/",
    title: `${profile.name} | ${profile.roles[lang]}`,
    description: profile.description[lang],
  });
}

const copy = {
  en: {
    intro: "I am a software engineer who builds companies and products around real problems, on both sides of the Mexico and United States border.",
    workTitle: "Ventures and products",
    workLede: "Software people use to catch a bus, cross a bridge, take attendance and read Scripture.",
    institutionsTitle: "Government, industry and economic development",
    institutionsLede: "Technology matters more when it reaches the people who run cities, plants and regional economies.",
    experienceTitle: "Technology leadership",
    experienceLede: "Founder and engineer: company building on one side, enterprise software on the other.",
    communityLede: "A project incubator I co-founded so people in northern Mexico can turn ideas into products and companies.",
    mediaTitle: "Media and speaking",
    journeyTitle: "Born in Matamoros, raised in Houston",
    writingTitle: "Writing",
    writingLede: "Notes published through Build Pa’l Norte.",
  },
  es: {
    intro: "Soy ingeniero de software y creo empresas y productos a partir de problemas reales, en los dos lados de la frontera entre México y Estados Unidos.",
    workTitle: "Empresas y productos",
    workLede: "Software con el que la gente toma el camión, cruza el puente, pasa lista y lee la Biblia.",
    institutionsTitle: "Gobierno, industria y desarrollo económico",
    institutionsLede: "La tecnología importa más cuando llega a quienes mueven ciudades, plantas y economías regionales.",
    experienceTitle: "Liderazgo tecnológico",
    experienceLede: "Fundador e ingeniero: creación de empresas por un lado, software empresarial por el otro.",
    communityLede: "Una incubadora de proyectos que cofundé para que la gente del norte de México convierta ideas en productos y empresas.",
    mediaTitle: "Prensa y conferencias",
    journeyTitle: "Nací en Matamoros, crecí en Houston",
    writingTitle: "Artículos",
    writingLede: "Textos publicados a través de Build Pa’l Norte.",
  },
};

export default async function Home({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];

  const highlights = [
    ["peserosAndroid", "Peseros"],
    ["usbtUses", "US Border Time"],
    ["aulappsRecords", "Aulapps"],
    ["daylybreadLanguages", "DaylyBread"],
  ].flatMap(([id, context]) => getMetrics([id]).map((metric) => ({ metric, context })));

  const peseros = getProject("peseros");
  const border = getProject("us-border-time");
  const ventures = ["aulapps", "daylybread", "pulsar"].flatMap((slug) => getProject(slug) ?? []);
  const testimonial = getTestimonials("peseros")[0];

  const engagements = getEngagements().slice(0, 4);
  const roles = getExperience().filter((item) => item.tier === "current");
  const stage = speaking.find((item) => item.id === "encuentro-2026")?.image;
  const group = speaking.find((item) => item.id === "hackathon-2026")?.image;
  const hackathon = getMetrics(["hackathonPeople", "hackathonProjects", "hackathonHours"]);

  const appearances = [...getMedia(), ...getSpeaking()];
  const featured = appearances.find((item) => item.id === "enlacemx-usbt");
  const others = ["posta-usbt", "encuentro-2026", "claves-para-ser-grande"].flatMap(
    (id) => appearances.find((item) => item.id === id) ?? []
  );

  return (
    <>
      <JsonLd data={personSchema(lang)} />
      <Hero lang={lang} />

      <Section>
        <SplitTitle
          as="p"
          text={t.intro}
          className="max-w-4xl text-balance text-[clamp(1.625rem,3.4vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.028em]"
        />
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ metric, context }) => (
            <Figure key={metric.id} metric={metric} lang={lang} context={context} />
          ))}
        </div>
      </Section>

      <Section id="work" className="!pt-8">
        <SectionHeading title={t.workTitle} lede={t.workLede} />

        {peseros && (
          <article className="reveal mt-12 overflow-hidden rounded-3xl bg-surface shadow-surface">
            <div className="p-6 md:p-10">
              <SplitTitle as="h3" text="Peseros" className="title" />
              <p className="lede mt-4 max-w-2xl">{peseros.summary[lang]}</p>
              <div className="mt-4">
                <ProjectMeta project={peseros} lang={lang} />
              </div>
              <p className="mt-5">
                <TextLink href={projectHref(peseros, lang)}>{ui.caseStudy[lang]}</TextLink>
              </p>
            </div>
            <div className="grid max-h-[34rem] grid-cols-3 gap-3 overflow-hidden px-4 md:gap-8 md:px-16">
              {[peseros.cover, peseros.shots?.[0], peseros.shots?.[1]].map(
                (shot, index) =>
                  shot && (
                    <Photo
                      key={shot.src}
                      shot={shot}
                      lang={lang}
                      sizes="(max-width: 768px) 33vw, 300px"
                      className={index === 1 ? "" : "pt-8 md:pt-16"}
                    />
                  )
              )}
            </div>
          </article>
        )}

        {border?.cover && (
          <article className="reveal mt-5 grid overflow-hidden rounded-3xl bg-surface shadow-surface md:grid-cols-2">
            <div className="flex flex-col justify-center p-6 md:p-10">
              <SplitTitle as="h3" text="US Border Time" className="title" />
              <p className="lede mt-4">{border.summary[lang]}</p>
              <div className="mt-4">
                <ProjectMeta project={border} lang={lang} />
              </div>
              <p className="mt-5">
                <TextLink href={projectHref(border, lang)}>{ui.caseStudy[lang]}</TextLink>
              </p>
            </div>
            <div className="flex max-h-[32rem] justify-center overflow-hidden px-8 pt-8">
              <Image
                src={border.cover.src}
                alt={border.cover.alt[lang]}
                width={border.cover.width}
                height={border.cover.height}
                sizes="300px"
                className="h-auto w-64 self-start rounded-t-[2rem] border border-border"
              />
            </div>
          </article>
        )}

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {ventures.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              lang={lang}
              wide={project.slug === "pulsar"}
              className={
                project.slug === "aulapps" ? "lg:col-span-7" : project.slug === "daylybread" ? "lg:col-span-5" : "lg:col-span-12"
              }
            />
          ))}
        </div>
        <p className="mt-8">
          <TextLink href={href(lang, "/work")}>{ui.allWork[lang]}</TextLink>
        </p>

        {testimonial && (
          <div className="mt-24">
            <Quote testimonial={testimonial} lang={lang} />
          </div>
        )}
      </Section>

      <Section id="institutions">
        <SectionHeading title={t.institutionsTitle} lede={t.institutionsLede} />
        {stage && (
          <Photo
            shot={stage}
            lang={lang}
            sizes="(max-width: 1152px) 100vw, 1088px"
            className="reveal mt-12"
            imageClassName="aspect-[4/3] w-full object-cover object-[50%_35%] md:aspect-[2/1]"
          />
        )}
        <div className="mt-10">
          <EngagementList items={engagements} lang={lang} />
        </div>
        <p className="mt-4">
          <TextLink href={href(lang, "/institutions")}>{ui.institutionsMore[lang]}</TextLink>
        </p>
      </Section>

      <Section id="experience">
        <SectionHeading title={t.experienceTitle} lede={t.experienceLede} />
        <div className="mt-12">
          <ExperienceList items={roles} lang={lang} />
        </div>
        <p className="mt-4">
          <TextLink href={href(lang, "/experience")}>{ui.fullExperience[lang]}</TextLink>
        </p>
      </Section>

      <section id="community" className="py-20 md:py-28">
        <div className={container}>
          {group && (
            <Photo
              shot={group}
              lang={lang}
              sizes="(max-width: 1152px) 100vw, 1088px"
              className="reveal"
              imageClassName="aspect-[4/3] w-full object-cover object-[50%_40%] md:aspect-[16/9]"
            />
          )}
          <div className="mt-12">
            <SectionHeading title="Build Pa’l Norte" lede={t.communityLede} />
          </div>
          <p className="reveal mt-6 max-w-2xl leading-relaxed">{buildPalNorte.vision[lang]}</p>
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {hackathon.map((metric) => (
              <Figure key={metric.id} metric={metric} lang={lang} />
            ))}
          </div>
          <p className="mt-8">
            <TextLink href={href(lang, "/community")}>{ui.communityMore[lang]}</TextLink>
          </p>
        </div>
      </section>

      <Section id="media">
        <SectionHeading title={t.mediaTitle} />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {featured && (
            <div className="lg:col-span-7">
              <MediaEntry item={featured} lang={lang} />
            </div>
          )}
          <div className="flex flex-col gap-8 lg:col-span-5">
            {others.map((item) => (
              <div key={item.id} className="border-t border-border pt-6">
                <MediaEntry item={item} lang={lang} image={false} />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10">
          <TextLink href={href(lang, "/media")}>{ui.mediaMore[lang]}</TextLink>
        </p>
      </Section>

      <Section id="about">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <SplitTitle text={t.journeyTitle} className="title" />
            <p className="lede reveal mt-6">{biography.short[lang]}</p>
            <p className="reveal mt-6">
              <TextLink href={href(lang, "/about")}>{ui.aboutMore[lang]}</TextLink>
            </p>
          </div>
          <figure className="reveal mx-auto w-full max-w-md">
            <Image
              src="/profile-photo.jpeg"
              alt={lang === "en" ? "Orlando working on a laptop while a grey cat climbs over his arm" : "Orlando trabajando en su laptop mientras un gato gris se le sube al brazo"}
              width={1200}
              height={1600}
              sizes="(max-width: 768px) 100vw, 448px"
              className="aspect-[4/5] w-full rounded-3xl border border-border object-cover"
            />
          </figure>
        </div>
      </Section>

      <Section id="writing">
        <SectionHeading title={t.writingTitle} lede={t.writingLede} />
        <div className="mt-12">
          <ArticleList items={getArticles().slice(0, 3)} lang={lang} />
        </div>
        <p className="mt-4">
          <TextLink href={href(lang, "/writing")}>{ui.writingMore[lang]}</TextLink>
        </p>
      </Section>

      <Section id="contact">
        <ContactBlock lang={lang} />
      </Section>
    </>
  );
}
