import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaEntry, Quote, projectHref } from "@/components/sections";
import { Figure, Photo, TextLink, container } from "@/components/ui";
import { getMedia, getMetrics, getProject, getProjects, getSpeaking, getTestimonials, projectName } from "@/content";
import { sources } from "@/content/sources";
import type { Project } from "@/content/types";
import { statusLabels, ui } from "@/content/ui";
import { buttonClass } from "@/lib/button-class";
import { formatDate, locales, type Locale } from "@/lib/i18n";
import { JsonLd, projectSchema } from "@/lib/json-ld";
import { getLang, pageMetadata } from "@/lib/seo";
import { SplitTitle } from "@/components/site/split-title";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export const generateStaticParams = () =>
  locales.flatMap((lang) => getProjects().map((project) => ({ lang, slug: project.slug })));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = await getLang(params);
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    lang,
    path: `/work/${slug}`,
    title: projectName(project, lang),
    description: project.summary[lang],
    image: slug,
  });
}

/** One titled block of a case study. The title sits beside its content on wide screens. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="reveal grid gap-5 border-t border-border py-12 md:grid-cols-12 md:gap-8">
      <h2 className="text-xl font-semibold tracking-[-0.018em] md:col-span-4">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

const prose = "max-w-2xl text-lg leading-relaxed";

function Cover({ project, lang }: { project: Project; lang: Locale }) {
  const { cover, shots = [] } = project;
  if (!cover) return null;

  if (cover.kind === "phone") {
    const phones = [cover, ...shots.filter((shot) => shot.kind === "phone")].slice(0, 3);
    return (
      <div className={`${container} enter [--delay:160ms]`}>
        <div className="flex justify-center gap-3 rounded-3xl bg-surface px-4 pt-10 shadow-surface md:gap-8 md:px-12 md:pt-14">
          {phones.map((shot, index) => (
            <Photo
              key={shot.src}
              shot={shot}
              lang={lang}
              priority={index === 0}
              sizes="(max-width: 768px) 60vw, 280px"
              className={`max-h-[34rem] w-full max-w-[17rem] overflow-hidden ${phones.length === 1 ? "max-w-[18rem]" : ""}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${container} enter [--delay:160ms]`}>
      <Photo shot={cover} lang={lang} priority sizes="(max-width: 1152px) 100vw, 1088px" />
    </div>
  );
}

export default async function CaseStudy({ params }: { params: Params }) {
  const lang = await getLang(params);
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const next = all[(all.findIndex((item) => item.slug === slug) + 1) % all.length];
  const name = projectName(project, lang);
  const figures = getMetrics(project.metrics);
  const coverage = [...getMedia(), ...getSpeaking()].filter((item) => item.projects?.includes(slug));
  const testimonial = getTestimonials(slug)[0];

  // Screens already shown in the cover are not repeated in the gallery.
  const usedPhones =
    project.cover?.kind === "phone" ? (project.shots ?? []).filter((s) => s.kind === "phone").slice(0, 2) : [];
  const gallery = (project.shots ?? []).filter((shot) => !usedPhones.includes(shot));

  const facts = [
    [ui.role[lang], project.role?.[lang]],
    [ui.status[lang], project.status !== "unconfirmed" && statusLabels[project.status][lang]],
    [ui.industry[lang], project.industry[lang]],
    [ui.since[lang], project.date && formatDate(project.date, lang)],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <article>
      <JsonLd data={projectSchema(project, lang)} />

      <header className={`${container} pb-12 pt-32 md:pt-44`}>
        <SplitTitle as="h1" now text={name} className="display" />
        <p className="lede enter mt-6 max-w-2xl [--delay:80ms]">{project.summary[lang]}</p>
        <dl className="enter mt-10 grid gap-x-8 gap-y-5 border-t border-border pt-6 [--delay:120ms] sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-sm text-muted">{term}</dt>
              <dd className="mt-1 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        {project.disclaimer && (
          <p className="mt-6 max-w-2xl rounded-2xl bg-default p-4 text-sm leading-relaxed">{project.disclaimer[lang]}</p>
        )}
        {project.links && (
          <ul aria-label={ui.links[lang]} className="mt-6 flex flex-wrap gap-2">
            {project.links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                  {link.label[lang]} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <Cover project={project} lang={lang} />

      <div className={`${container} py-16 md:py-24`}>
        {figures.length > 0 && (
          <Block title={ui.numbers[lang]}>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {figures.map((metric) => (
                <Figure key={metric.id} metric={metric} lang={lang} />
              ))}
            </div>
          </Block>
        )}
        {project.origin && (
          <Block title={ui.problem[lang]}>
            <p className={prose}>{project.origin[lang]}</p>
          </Block>
        )}
        <Block title={ui.solution[lang]}>
          <p className={`${prose} whitespace-pre-line`}>{project.solution[lang]}</p>
        </Block>
        {project.contributions && (
          <Block title={ui.contributions[lang]}>
            <ul className={`${prose} flex flex-col gap-3`}>
              {project.contributions.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
          </Block>
        )}
        {project.capabilities && (
          <Block title={project.capabilitiesTitle?.[lang] ?? ui.capabilities[lang]}>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {project.capabilities.map((item) => (
                <li key={item.en} className="leading-snug">
                  {item[lang]}
                </li>
              ))}
            </ul>
          </Block>
        )}
        {project.technology && (
          <Block title={ui.technology[lang]}>
            <p className={prose}>{project.technology.join(", ")}</p>
          </Block>
        )}
        {project.initiative && (
          <section className="reveal mt-8 rounded-3xl bg-surface p-6 shadow-surface md:p-10">
            <p className="font-medium text-accent">{project.initiative.status[lang]}</p>
            <h2 className="heading mt-2">{project.initiative.title[lang]}</h2>
            <p className={`${prose} mt-4 whitespace-pre-line`}>{project.initiative.description[lang]}</p>
            {project.initiative.capabilities && (
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {project.initiative.capabilities.map((item) => (
                  <li key={item.en}>{item[lang]}</li>
                ))}
              </ul>
            )}
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{project.initiative.disclaimer[lang]}</p>
          </section>
        )}
      </div>

      {gallery.length > 0 && (
        <section className={`${container} pb-20`}>
          <SplitTitle text={ui.screens[lang]} className="title" />
          <div className={`mt-10 columns-1 gap-5 ${gallery.length > 1 ? "md:columns-2" : ""}`}>
            {gallery.map((shot) => (
              <Photo
                key={shot.src}
                shot={shot}
                lang={lang}
                caption
                sizes="(max-width: 768px) 100vw, 544px"
                className={`reveal mb-5 break-inside-avoid ${shot.kind === "phone" ? "mx-auto max-w-xs" : ""}`}
              />
            ))}
          </div>
        </section>
      )}

      {testimonial && (
        <div className={`${container} py-16`}>
          <Quote testimonial={testimonial} lang={lang} />
        </div>
      )}

      {coverage.length > 0 && (
        <section className={`${container} py-16`}>
          <SplitTitle text={ui.coverage[lang]} className="title" />
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {coverage.map((item) => (
              <div key={item.id} className="border-t border-border pt-6">
                <MediaEntry item={item} lang={lang} image={false} />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className={`${container} pb-24`}>
        {project.sources && (
          <div className="border-t border-border py-8 text-sm text-muted">
            <h2 className="font-medium text-foreground">{ui.sources[lang]}</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              {project.sources.map((id) => {
                const source = sources[id];
                return (
                  <li key={id}>
                    {source.url ? <TextLink href={source.url}>{source.label[lang]}</TextLink> : source.label[lang]}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {next && next.slug !== slug && (
          <Link href={projectHref(next, lang)} className="group block rounded-3xl bg-surface p-6 shadow-surface md:p-10">
            <span className="text-sm text-muted">{ui.nextProject[lang]}</span>
            <span className="title mt-2 block">
              {projectName(next, lang)}{" "}
              <span aria-hidden className="inline-block text-accent transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        )}
      </div>
    </article>
  );
}
