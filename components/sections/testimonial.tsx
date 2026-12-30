"use client";

import { Button, Disclosure } from "@heroui/react";
import { ChevronDownIcon } from "@animateicons/react/lucide/chevron-down-icon";
import { Label, Section } from "../section";
import { Rise, SplitTitle } from "../entrance";

export function Testimonial() {
  return (
    <Section id="testimonial">
      <h2 className="sr-only">What people say</h2>
      <div className="mx-auto max-w-3xl text-center">
        <Rise>
          <Label>Kind words</Label>
        </Rise>
        <blockquote className="mt-4 text-balance text-2xl font-bold leading-snug tracking-[-0.02em] md:text-4xl md:leading-[1.2]">
          <SplitTitle
            as="p"
            delay={0.07}
            text="“It's extremely rare to find people who are willing to commit to delivering on a vision, especially when it takes a long time to fully get there.”"
          />
        </blockquote>

        <Rise as="p" delay={0.28} className="mt-8 font-medium">
          Cofounder, Peseros
        </Rise>

        <Disclosure className="mt-4">
          <Disclosure.Heading>
            <Button slot="trigger" variant="ghost">
              Read the full note
              <Disclosure.Indicator>
                <ChevronDownIcon size={16} isAnimated={false} />
              </Disclosure.Indicator>
            </Button>
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body className="space-y-4 pt-4 text-left leading-relaxed text-muted">
              <p>
                I&apos;m very grateful I got the chance to meet you and to work
                with you on this! It&apos;s extremely rare to find people who are
                willing to commit to delivering on a vision, especially when it
                takes a long time to fully get there.
              </p>
              <p>
                Your tenacity and creativity with being able to generate infinite
                novel solutions (and then actually take them to the real world)
                to make people&apos;s lives better is something genuinely unique
                that I haven&apos;t seen in anyone else.
              </p>
              <p>
                I&apos;m certain that Peseros is gonna become legendary no doubt
                🚀
              </p>
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
      </div>
    </Section>
  );
}
