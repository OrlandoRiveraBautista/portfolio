import type { Localized } from "@/lib/i18n";

/**
 * published: live on the site.
 * review:    needs the owner's confirmation. Visible in `next dev` with a marker,
 *            left out of production builds.
 * draft:     never rendered.
 */
export type Publication = "published" | "review" | "draft";

export type SourceKind =
  | "independent" // press or a third party
  | "public-record"
  | "first-party" // a product's own site or store listing
  | "self-published" // written by Orlando or his organizations
  | "owner"; // provided by Orlando, no public source yet

export type Source = {
  label: Localized;
  kind: SourceKind;
  url?: string;
};

export type Metric = {
  value: number;
  /** Printed around the number, e.g. "~" or "+". */
  prefix?: string;
  suffix?: string;
  /** Upper bound when the figure is a range. */
  max?: number;
  label: Localized;
  asOf: string;
  source: string;
  note?: Localized;
  publication: Publication;
};

export type Link = { label: Localized; url: string };

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
  kind: "phone" | "screen" | "photo";
};

export type ProjectStatus =
  | "production"
  | "prototype"
  | "pilot"
  | "prototypePilot"
  | "demoPilot"
  | "prelaunch"
  | "development"
  | "experiment"
  | "built"
  | "unconfirmed";

export type Project = {
  slug: string;
  name: string | Localized;
  summary: Localized;
  industry: Localized;
  status: ProjectStatus;
  role?: Localized;
  /** When the work started or first shipped. */
  date?: string;
  publication: Publication;
  /** Flagship ventures lead the home page. */
  tier: "flagship" | "venture" | "civic";
  origin?: Localized;
  solution: Localized;
  /** Heading for `capabilities`, when the default "What it does" is not accurate. */
  capabilitiesTitle?: Localized;
  capabilities?: Localized[];
  contributions?: Localized[];
  technology?: string[];
  /** Keys into `metrics`. */
  metrics?: string[];
  /** A plain statement that keeps the status honest. */
  disclaimer?: Localized;
  initiative?: {
    title: Localized;
    status: Localized;
    description: Localized;
    capabilities?: Localized[];
    disclaimer: Localized;
  };
  cover?: Shot;
  shots?: Shot[];
  links?: Link[];
  sources?: string[];
};

export type Company = {
  id: string;
  name: string;
  url?: string;
  location?: Localized;
  about: Localized;
};

export type Experience = {
  company: string;
  role: Localized;
  /** Left out when no start date has been confirmed. */
  start?: string;
  end?: string | "present";
  summary: Localized;
  focus?: Localized[];
  /** Facts about the employer, kept apart from personal contributions. */
  companyFacts?: Localized;
  projects?: string[];
  links?: Link[];
  sources?: string[];
  publication: Publication;
  tier: "current" | "earlier";
};

export type EngagementKind =
  | "collaboration"
  | "presentation"
  | "support"
  | "engagement"
  | "client"
  | "partnership"
  | "proposed";

export type Engagement = {
  id: string;
  organization: string;
  fullName?: Localized;
  country: "MX" | "US";
  url: string;
  kinds: EngagementKind[];
  themes: Localized[];
  description?: Localized;
  headline?: Localized;
  location?: Localized;
  /** When the relationship started, as YYYY-MM. */
  since?: string;
  /** Further paragraphs, shown on the Institutions page only. */
  details?: Localized[];
  sources?: string[];
  publication: Publication;
};

export type MediaItem = {
  id: string;
  type: "press" | "syndicated" | "talk" | "workshop" | "event";
  outlet: string;
  title: string;
  /** Language of the original. */
  language: "en" | "es";
  date: string;
  dateEnd?: string;
  location?: Localized;
  description: Localized;
  url: string;
  image?: Shot;
  projects?: string[];
  publication: Publication;
};

export type Article = {
  title: string;
  language: "en" | "es";
  date: string;
  publisher: string;
  summary: Localized;
  url: string;
  publication: Publication;
};

export type Testimonial = {
  id: string;
  quote: Localized;
  attribution: Localized;
  project?: string;
  publication: Publication;
};

export type Initiative = {
  id: string;
  name: string;
  role: Localized;
  url?: string;
  summary: Localized;
  publication: Publication;
};
