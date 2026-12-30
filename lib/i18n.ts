export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A string written in every supported language. */
export type Localized = Record<Locale, string>;

export const l = (en: string, es: string): Localized => ({ en, es });

/** Names that read the same in both languages. */
export const same = (value: string): Localized => ({ en: value, es: value });

/** English lives at the root (`/work`), Spanish under `/es`. */
export function href(lang: Locale, path = "/") {
  if (lang === defaultLocale) return path;
  if (path === "/") return "/es";
  return path.startsWith("/#") ? `/es${path.slice(1)}` : `/es${path}`;
}

export const htmlLang: Record<Locale, string> = { en: "en", es: "es-MX" };

const intlLocale: Record<Locale, string> = { en: "en-US", es: "es-MX" };

/** Accepts "2019", "2022-03" or "2026-12-29" and prints only what is known. */
export function formatDate(value: string, lang: Locale) {
  const [year, month, day] = value.split("-").map(Number);
  if (!month) return String(year);
  return new Intl.DateTimeFormat(intlLocale[lang], {
    year: "numeric",
    month: day ? "short" : "long",
    ...(day && { day: "numeric" }),
    timeZone: "UTC",
  }).format(Date.UTC(year, month - 1, day || 1));
}

export const formatNumber = (value: number, lang: Locale) =>
  new Intl.NumberFormat(intlLocale[lang]).format(value);
