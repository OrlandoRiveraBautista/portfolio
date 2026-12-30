import Image from "next/image";
import Link from "next/link";
import { sources } from "@/content/sources";
import type { Metric, Shot } from "@/content/types";
import { formatDate, formatNumber, type Locale } from "@/lib/i18n";
import { SplitTitle } from "./site/split-title";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className={container}>{children}</div>
    </section>
  );
}

/** Opening block of an inner page. */
export function PageHeader({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={`${container} pb-12 pt-32 md:pb-16 md:pt-44`}>
      <SplitTitle as="h1" now text={title} className="display max-w-4xl" />
      {lede && (
        <p className="lede enter mt-6 max-w-2xl [--delay:80ms]">{lede}</p>
      )}
      {children}
    </header>
  );
}

export function SectionHeading({
  title,
  lede,
  id,
}: {
  title: string;
  lede?: string;
  id?: string;
}) {
  return (
    <div id={id} className="max-w-3xl">
      <SplitTitle text={title} className="title" />
      {lede && <p className="lede reveal mt-5 max-w-2xl">{lede}</p>}
    </div>
  );
}

const linkClass =
  "group inline-flex items-center gap-1.5 rounded-sm font-medium text-accent underline-offset-4 hover:underline";

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const content = (
    <>
      {children}
      <span
        aria-hidden
        className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
      >
        {external ? "↗" : "→"}
      </span>
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkClass} ${className}`}>
      {content}
    </a>
  ) : (
    <Link href={href} className={`${linkClass} ${className}`}>
      {content}
    </Link>
  );
}

export function metricValue(metric: Metric, lang: Locale) {
  const range = metric.max ? ` - ${formatNumber(metric.max, lang)}` : "";
  return `${metric.prefix ?? ""}${formatNumber(metric.value, lang)}${range}${metric.suffix ?? ""}`;
}

/** A number never travels without its label, date and source. */
export function Figure({
  metric,
  lang,
  context,
}: {
  metric: Metric;
  lang: Locale;
  context?: string;
}) {
  const source = sources[metric.source];
  const long = Boolean(metric.max);

  return (
    <div className="reveal border-t border-border pt-5">
      <p
        className={`font-semibold tabular-nums tracking-[-0.04em] ${
          long ? "text-[clamp(1.6rem,2.7vw,2.25rem)]" : "text-[clamp(2.25rem,4.2vw,3.5rem)]"
        } leading-none`}
      >
        {metricValue(metric, lang)}
      </p>
      <p className="mt-3 font-medium leading-snug">
        {context ? `${metric.label[lang]}, ${context}` : metric.label[lang]}
      </p>
      {metric.note && <p className="mt-1 text-sm leading-snug text-muted">{metric.note[lang]}</p>}
      <p className="mt-2 text-sm text-muted">
        {source.url ? (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border underline-offset-4 hover:text-foreground"
          >
            {source.label[lang]}
          </a>
        ) : (
          source.label[lang]
        )}
        {", "}
        {formatDate(metric.asOf, lang)}
      </p>
    </div>
  );
}

export function Photo({
  shot,
  lang,
  sizes,
  priority,
  className = "",
  imageClassName = "h-auto w-full",
  caption = false,
}: {
  shot: Shot;
  lang: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  caption?: boolean;
}) {
  return (
    <figure className={className}>
      <Image
        src={shot.src}
        alt={shot.alt[lang]}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className={`border border-border ${
          shot.kind === "phone" ? "rounded-[1.75rem]" : "rounded-3xl"
        } ${imageClassName}`}
      />
      {caption && shot.caption && (
        <figcaption className="mt-3 text-sm text-muted">{shot.caption[lang]}</figcaption>
      )}
    </figure>
  );
}
