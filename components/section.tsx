import { Rise, SplitTitle } from "./entrance";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-8 py-20 md:py-28 ${className}`}>
      <div className={container}>{children}</div>
    </section>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-accent">{children}</p>;
}

export const headingClass =
  "mt-3 text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] md:text-[3.25rem]";

/** Label and heading on the left, a bold statement with detail on the right. */
export function SectionIntro({
  label,
  title,
  lead,
  body,
  children,
}: {
  label: string;
  title: string;
  lead: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:gap-16">
      <div>
        <Rise>
          <Label>{label}</Label>
        </Rise>
        <SplitTitle text={title} delay={0.07} className={`max-w-md ${headingClass}`} />
      </div>
      <div className="lg:pt-8">
        <Rise as="p" delay={0.28} className="max-w-md text-xl font-semibold leading-snug">
          {lead}
        </Rise>
        {body && (
          <Rise as="p" delay={0.36} className="mt-3 max-w-md leading-relaxed text-muted">
            {body}
          </Rise>
        )}
        {children && (
          <Rise delay={0.44} className="mt-6">
            {children}
          </Rise>
        )}
      </div>
    </div>
  );
}
