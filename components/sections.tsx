/* Blocks shared by the home page and the dedicated pages. */
import Image from "next/image";
import Link from "next/link";
import { getMetrics, projectName } from "@/content";
import { companies } from "@/content/experience";
import { profile } from "@/content/profile";
import { engagementLabels } from "@/content/engagements";
import type { Article, Engagement, Experience, MediaItem, Project, Testimonial } from "@/content/types";
import { statusLabels, ui } from "@/content/ui";
import { formatDate, href, type Locale } from "@/lib/i18n";
import { ContactForm, CopyEmail } from "./contact-form";
import { SocialLinks } from "./site/social-links";
import { TextLink, metricValue } from "./ui";
import { SplitTitle } from "./site/split-title";

export const projectHref = (project: Project, lang: Locale) => href(lang, `/work/${project.slug}`);

export function ProjectMeta({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <p className="text-sm text-muted">
      {project.role ? `${project.role[lang]}. ` : ""}
      {project.status !== "unconfirmed" && `${statusLabels[project.status][lang]}.`}
    </p>
  );
}

/** A card whose whole surface opens the case study. */
export function ProjectCard({
  project,
  lang,
  className = "",
  wide = false,
}: {
  project: Project;
  lang: Locale;
  className?: string;
  wide?: boolean;
}) {
  const cover = project.cover;
  const figures = getMetrics(project.metrics).slice(0, 2);

  return (
    <article
      className={`reveal group relative flex flex-col overflow-hidden rounded-3xl bg-surface shadow-surface ${
        wide ? "lg:flex-row" : ""
      } ${className}`}
    >
      <div className={`flex flex-col p-6 md:p-8 ${wide ? "lg:w-2/5 lg:justify-center" : ""}`}>
        <h3 className="heading">
          <Link href={projectHref(project, lang)} className="after:absolute after:inset-0 after:content-['']">
            {projectName(project, lang)}
          </Link>
        </h3>
        <p className="mt-3 max-w-prose leading-relaxed text-muted">{project.summary[lang]}</p>
        {figures.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {figures.map((metric) => (
              <li key={metric.id}>
                <span className="block text-2xl font-semibold tabular-nums tracking-[-0.03em]">
                  {metricValue(metric, lang)}
                </span>
                <span className="block text-sm text-muted">{metric.label[lang]}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5">
          <ProjectMeta project={project} lang={lang} />
        </div>
      </div>
      {cover && (
        <div className={`relative mt-auto ${wide ? "lg:w-3/5" : ""}`}>
          {cover.kind === "phone" ? (
            <div className="flex h-72 justify-center overflow-hidden px-8 md:h-80">
              <Image
                src={cover.src}
                alt={cover.alt[lang]}
                width={cover.width}
                height={cover.height}
                sizes="260px"
                className="h-auto w-56 rounded-t-[1.75rem] border border-border transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transform-none"
              />
            </div>
          ) : (
            <Image
              src={cover.src}
              alt={cover.alt[lang]}
              width={cover.width}
              height={cover.height}
              sizes="(max-width: 1024px) 100vw, 680px"
              className={`aspect-[16/10] w-full object-cover object-top ${wide ? "lg:h-full" : ""}`}
            />
          )}
        </div>
      )}
    </article>
  );
}

/** A compact row for projects that are better told in words. */
export function ProjectRow({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <li className="reveal group relative grid gap-2 border-t border-border py-7 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <h3 className="text-2xl font-semibold tracking-[-0.022em]">
          <Link href={projectHref(project, lang)} className="after:absolute after:inset-0 after:content-['']">
            {projectName(project, lang)}
          </Link>
        </h3>
        <div className="mt-1">
          <ProjectMeta project={project} lang={lang} />
        </div>
      </div>
      <p className="leading-relaxed text-muted md:col-span-7">{project.summary[lang]}</p>
      <span aria-hidden className="hidden justify-self-end text-xl text-accent transition-transform group-hover:translate-x-1 md:block">
        →
      </span>
    </li>
  );
}

export function Quote({ testimonial, lang }: { testimonial: Testimonial; lang: Locale }) {
  return (
    <figure className="reveal mx-auto max-w-3xl text-center">
      <blockquote className="text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-snug tracking-[-0.022em] text-balance">
        “{testimonial.quote[lang]}”
      </blockquote>
      <figcaption className="mt-5 text-muted">{testimonial.attribution[lang]}</figcaption>
    </figure>
  );
}

export function period(item: Pick<Experience, "start" | "end">, lang: Locale) {
  // Without a confirmed start date, a lone "Present" says nothing.
  if (!item.start) return "";
  const end = item.end === "present" ? ui.present[lang] : item.end && formatDate(item.end, lang);
  const start = formatDate(item.start, lang);
  return end ? `${start} - ${end}` : start;
}

export function ExperienceList({
  items,
  lang,
  detailed = false,
}: {
  items: Experience[];
  lang: Locale;
  detailed?: boolean;
}) {
  return (
    <ol>
      {items.map((item) => {
        const company = companies[item.company];
        return (
          <li
            key={`${item.company}-${item.role.en}`}
            className="reveal grid gap-2 border-t border-border py-7 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-5">
              <h3 className="text-2xl font-semibold tracking-[-0.022em]">{company.name}</h3>
              <p className="mt-1 font-medium">{item.role[lang]}</p>
              <p className="mt-1 text-sm tabular-nums text-muted">
                {[period(item, lang), company.location?.[lang]].filter(Boolean).join(", ")}
              </p>
            </div>
            <div className="md:col-span-7">
              <p className="leading-relaxed">{item.summary[lang]}</p>
              {detailed && (
                <>
                  <p className="mt-2 leading-relaxed text-muted">{company.about[lang]}</p>
                  {item.focus && (
                    <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-muted sm:grid-cols-2">
                      {item.focus.map((focus) => (
                        <li key={focus.en}>{focus[lang]}</li>
                      ))}
                    </ul>
                  )}
                  {item.companyFacts && (
                    <p className="mt-4 rounded-2xl bg-default p-4 text-sm leading-relaxed">{item.companyFacts[lang]}</p>
                  )}
                  {company.url && (
                    <p className="mt-4">
                      <TextLink href={company.url}>{company.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</TextLink>
                    </p>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function EngagementList({ items, lang, detailed }: { items: Engagement[]; lang: Locale; detailed?: boolean }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} className="reveal grid gap-3 border-t border-border py-7 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h3 className="text-2xl font-semibold tracking-[-0.022em]">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="rounded-sm underline-offset-4 hover:underline">
                {item.organization}
              </a>
            </h3>
            {item.fullName && <p className="mt-1 text-sm text-muted">{item.fullName[lang]}</p>}
            {detailed && (item.location || item.since) && (
              <dl className="mt-4 flex flex-col gap-1 text-sm text-muted">
                {item.location && (
                  <div>
                    <dt className="sr-only">{ui.location[lang]}</dt>
                    <dd>{item.location[lang]}</dd>
                  </div>
                )}
                {item.since && (
                  <div className="flex gap-1">
                    <dt>{ui.since[lang]}:</dt>
                    <dd>{formatDate(item.since, lang)}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
          <div className="md:col-span-7">
            <p className="text-sm font-medium text-accent">
              {item.kinds.map((kind) => engagementLabels[kind][lang]).join(", ")}
            </p>
            {detailed && item.headline && (
              <p className="mt-3 text-xl font-semibold tracking-[-0.018em]">{item.headline[lang]}</p>
            )}
            <p className="mt-2 leading-relaxed text-muted">
              {item.description?.[lang] ?? item.themes.map((theme) => theme[lang]).join(", ")}
            </p>
            {detailed && item.details && (
              <>
                {item.details.map((paragraph) => (
                  <p key={paragraph.en} className="mt-3 leading-relaxed text-muted">
                    {paragraph[lang]}
                  </p>
                ))}
                <p className="mt-4 text-sm font-medium">{item.themes.map((theme) => theme[lang]).join(", ")}</p>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MediaEntry({
  item,
  lang,
  image = true,
}: {
  item: MediaItem;
  lang: Locale;
  image?: boolean;
}) {
  const date = item.dateEnd
    ? `${formatDate(item.date, lang)} - ${formatDate(item.dateEnd, lang)}`
    : formatDate(item.date, lang);
  const isVideo = ["youtube.com", "facebook.com/reel/", "instagram.com/reel/"].some((part) => item.url.includes(part));
  const action = isVideo ? ui.watch[lang] : ui.readOriginal[lang];

  return (
    <article className="reveal flex flex-col">
      {image && item.image && (
        <figure className="mb-4">
          <Image
            src={item.image.src}
            alt={item.image.alt[lang]}
            width={item.image.width}
            height={item.image.height}
            sizes="(max-width: 768px) 100vw, 560px"
            className="aspect-video w-full rounded-3xl border border-border object-cover"
          />
          {item.image.caption && (
            <figcaption className="mt-2 text-xs text-muted">{item.image.caption[lang]}</figcaption>
          )}
        </figure>
      )}
      <p className="text-sm text-muted">
        {item.outlet}, {date}
      </p>
      <h3 lang={item.language} className="mt-1.5 text-xl font-semibold leading-snug tracking-[-0.018em]">
        {item.title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted">{item.description[lang]}</p>
      <p className="mt-3">
        <TextLink href={item.url}>
          {action}
          <span className="sr-only">: {item.title}</span>
        </TextLink>
      </p>
    </article>
  );
}

export function ArticleList({ items, lang }: { items: Article[]; lang: Locale }) {
  return (
    <ul>
      {items.map((article) => (
        <li key={article.url} className="reveal group relative grid gap-2 border-t border-border py-7 md:grid-cols-12 md:gap-8">
          <p className="text-sm text-muted md:col-span-3">
            {formatDate(article.date, lang)}
            <span className="block">{article.publisher}</span>
          </p>
          <div className="md:col-span-9">
            <h3 lang={article.language} className="text-xl font-semibold leading-snug tracking-[-0.018em]">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline"
              >
                {article.title}
              </a>
            </h3>
            <p className="mt-2 leading-relaxed text-muted">
              {article.summary[lang]}
              {lang !== article.language && ` ${ui.inSpanish[lang]}.`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const reasons = {
  en: ["Ventures and investment", "Government and economic development", "Press and speaking", "Engineering and product"],
  es: ["Proyectos e inversión", "Gobierno y desarrollo económico", "Prensa y conferencias", "Ingeniería y producto"],
};

export function ContactBlock({ lang, heading = true }: { lang: Locale; heading?: boolean }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        {heading && (
          <SplitTitle text={lang === "en" ? "Let’s work on something real." : "Trabajemos en algo real."} className="title" />
        )}
        <ul className={`${heading ? "mt-8" : ""} flex flex-col gap-2 text-lg`}>
          {reasons[lang].map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        <div className="mt-8 flex items-center gap-1">
          <a href={`mailto:${profile.email}`} className="min-w-0 break-all rounded-md font-medium underline-offset-4 hover:underline">
            {profile.email}
          </a>
          <CopyEmail lang={lang} />
        </div>
        <div className="mt-3">
          <SocialLinks />
        </div>
      </div>
      <div className="lg:col-span-7">
        <ContactForm lang={lang} />
      </div>
    </div>
  );
}
