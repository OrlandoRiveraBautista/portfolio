"use client";

import { useIconHover } from "@animateicons/react";
import { ChevronDownIcon } from "@animateicons/react/lucide/chevron-down-icon";
import { CodeXmlIcon } from "@animateicons/react/lucide/code-xml-icon";
import { LightbulbIcon } from "@animateicons/react/lucide/lightbulb-icon";
import { PenToolIcon } from "@animateicons/react/lucide/pen-tool-icon";
import { RocketIcon } from "@animateicons/react/lucide/rocket-icon";
import { Accordion } from "@heroui/react";
import type { AnimatedIcon } from "../action-link";
import { Section, SectionIntro } from "../section";
import { cascade, Rise } from "../entrance";

type Item = { icon: AnimatedIcon; title: string; description: string };

const steps: Item[] = [
  {
    icon: LightbulbIcon,
    title: "Think",
    description: "Understand the problem before writing code.",
  },
  {
    icon: PenToolIcon,
    title: "Design",
    description: "Map the architecture and user flows.",
  },
  {
    icon: CodeXmlIcon,
    title: "Build",
    description: "Write tested code that solves the problem.",
  },
  {
    icon: RocketIcon,
    title: "Scale",
    description: "Ship, measure and iterate.",
  },
];

const principles = [
  {
    title: "Clear communication",
    description: "I explain technical ideas in plain words.",
  },
  {
    title: "Tradeoff awareness",
    description:
      "I tell you what a technical decision costs before we make it.",
  },
  {
    title: "Ownership",
    description: "I treat every project like my own product.",
  },
];

function Step({ step, number }: { step: Item; number: number }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = step.icon;

  return (
    <div className="h-full border-t border-separator pt-5" {...triggerProps}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold tabular-nums text-accent">
          {String(number).padStart(2, "0")}
        </span>
        <Icon ref={ref} size={24} className="inline-flex text-muted" />
      </div>
      <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{step.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
    </div>
  );
}

function Principle({ principle }: { principle: (typeof principles)[number] }) {
  return (
    <Accordion.Item id={principle.title}>
      <Accordion.Heading>
        <Accordion.Trigger className="py-5 text-base">
          {principle.title}
          <Accordion.Indicator>
            <ChevronDownIcon size={16} isAnimated={false} />
          </Accordion.Indicator>
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body className="text-base leading-relaxed">
          {principle.description}
        </Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

export function Process() {
  return (
    <Section id="process">
      <SectionIntro
        label="How I work"
        title="Think, design, build, scale"
        lead="I understand the problem before I write code."
      />

      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <Rise as="li" key={step.title} delay={cascade(i)}>
            <Step step={step} number={i + 1} />
          </Rise>
        ))}
      </ol>

      <Rise className="mt-16">
        <Accordion
          variant="surface"
          defaultExpandedKeys={[principles[0].title]}
        >
          {principles.map((principle) => (
            <Principle key={principle.title} principle={principle} />
          ))}
        </Accordion>
      </Rise>
    </Section>
  );
}
