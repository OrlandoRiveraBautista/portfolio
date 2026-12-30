"use client";

import { useIconHover } from "@animateicons/react";
import { CloudIcon } from "@animateicons/react/lucide/cloud-icon";
import { HeartIcon } from "@animateicons/react/lucide/heart-icon";
import { LayersIcon } from "@animateicons/react/lucide/layers-icon";
import { PaintbrushIcon } from "@animateicons/react/lucide/paintbrush-icon";
import { ZapIcon } from "@animateicons/react/lucide/zap-icon";
import { Card } from "@heroui/react";
import type { AnimatedIcon } from "../action-link";
import { PillLink } from "../pill-link";
import { Section, SectionIntro } from "../section";
import { cascade, Rise } from "../entrance";

type Strength = {
  icon: AnimatedIcon;
  title: string;
  description: string;
};

const strengths: Strength[] = [
  {
    icon: LayersIcon,
    title: "Full-stack product engineering",
    description:
      "I build the frontend and the backend, with no handoffs between them.",
  },
  {
    icon: PaintbrushIcon,
    title: "UI/UX design",
    description:
      "I design interfaces around what users need and what the technology allows.",
  },
  {
    icon: CloudIcon,
    title: "Scalable infrastructure",
    description:
      "I use cloud services and APIs to build systems that hold up as they grow.",
  },
  {
    icon: ZapIcon,
    title: "Fast learning",
    description:
      "I pick up new stacks and unfamiliar domains, test early and ship.",
  },
  {
    icon: HeartIcon,
    title: "Mission-driven work",
    description:
      "I build software to make a real difference in people's lives.",
  },
];

function StrengthCard({ strength }: { strength: Strength }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = strength.icon;

  return (
    <div className="h-full" {...triggerProps}>
      <Card className="h-full gap-0 p-7">
        <span aria-hidden className="h-0.5 w-full rounded-full bg-accent" />
        <Icon ref={ref} size={26} className="mt-8 inline-flex self-start text-accent" />
        <h3 className="mt-5 text-xl font-bold tracking-[-0.02em]">
          {strength.title}
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{strength.description}</p>
      </Card>
    </div>
  );
}

export function Strengths() {
  return (
    <Section id="strengths">
      <SectionIntro
        label="Strengths"
        title="What I bring to a product"
        lead="I build the frontend and the backend."
        body="Interface design, infrastructure and delivery too."
      >
        <PillLink href="#contact">Get in touch</PillLink>
      </SectionIntro>
      <div className="grid gap-4 md:grid-cols-6">
        {strengths.map((strength, i) => (
          <Rise
            key={strength.title}
            delay={cascade(i)}
            className={i < 3 ? "md:col-span-2" : "md:col-span-3"}
          >
            <StrengthCard strength={strength} />
          </Rise>
        ))}
      </div>
    </Section>
  );
}
