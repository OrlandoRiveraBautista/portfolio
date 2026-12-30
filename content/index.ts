import type { Locale, Localized } from "@/lib/i18n";
import { initiatives, testimonials } from "./community";
import { engagements } from "./engagements";
import { experience } from "./experience";
import { articles, media, speaking } from "./media";
import { metrics, type MetricId } from "./metrics";
import { projects } from "./projects";
import type { Metric, Project, Publication } from "./types";

/*
  Pages read content through this file, so nothing unconfirmed can slip into production.
  `next dev` also shows items in review. SHOW_REVIEW_CONTENT=0 previews production there.
*/
export const showReview =
  process.env.NODE_ENV === "development" && process.env.SHOW_REVIEW_CONTENT !== "0";

export const isVisible = (item: { publication: Publication }) =>
  item.publication === "published" || (showReview && item.publication === "review");

const newestFirst = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

export const getProjects = () => projects.filter(isVisible);
export const getProject = (slug: string) => getProjects().find((project) => project.slug === slug);
export const getExperience = () => experience.filter(isVisible);
export const getEngagements = () => engagements.filter(isVisible);
export const getMedia = () => media.filter(isVisible).sort(newestFirst);
export const getSpeaking = () => speaking.filter(isVisible).sort(newestFirst);
export const getArticles = () => articles.filter(isVisible).sort(newestFirst);
export const getInitiatives = () => initiatives.filter(isVisible);
export const getTestimonials = (project?: string) =>
  testimonials.filter((item) => isVisible(item) && (!project || item.project === project));

export function getMetrics(ids: readonly string[] = []) {
  return ids.flatMap((id) => {
    const metric: Metric | undefined = metrics[id as MetricId];
    return metric && isVisible(metric) ? [{ id, ...metric }] : [];
  });
}

export const projectName = (project: Project, lang: Locale) =>
  typeof project.name === "string" ? project.name : project.name[lang];

export const pick = (value: Localized, lang: Locale) => value[lang];
