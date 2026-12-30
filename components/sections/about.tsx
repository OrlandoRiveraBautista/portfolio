import Image from "next/image";
import { PillLink } from "../pill-link";
import { headingClass, Label, Section } from "../section";
import { Rise, SplitTitle } from "../entrance";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Rise>
            <Label>About me</Label>
          </Rise>
          <SplitTitle
            text={[["Engineer."], ["Builder."], ["Systems thinker."]]}
            delay={0.07}
            className={headingClass}
          />
          <Rise as="p" delay={0.28} className="mt-6 max-w-lg text-xl font-semibold leading-snug">
            I&apos;m a software engineer who would rather ship than theorize. I
            write code to solve problems people actually have.
          </Rise>
          <Rise as="p" delay={0.36} className="mt-4 max-w-lg leading-relaxed text-muted">
            I&apos;ve worked on an urban mobility platform, a checkout widget for
            online businesses, a media platform that manages billions of rights
            and a multilingual Bible app. I care more about what the software
            changes than about the technology.
          </Rise>
          <Rise as="p" delay={0.44} className="mt-4 max-w-lg leading-relaxed text-muted">
            I treat each project as my own product, so I plan for scale, user
            experience and long-term maintenance.
          </Rise>
          <Rise delay={0.5} className="mt-8">
            <PillLink href="#work">View work</PillLink>
          </Rise>
        </div>

        <Rise delay={0.2} className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-surface">
            <Image
              src="/profile-photo.jpeg"
              alt="Orlando working on a laptop with a grey cat on his arm"
              fill
              sizes="(max-width: 1024px) 448px, 440px"
              className="object-cover object-top"
            />
          </div>
        </Rise>
      </div>
    </Section>
  );
}
