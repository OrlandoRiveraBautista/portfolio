"use client";

import { Fragment, type ReactNode } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";

/*
  The /tramites entrance from usbordertime: everything rises out of a blur, one after another,
  and titles do it word by word. The hero plays on load (`now`); the rest plays once, when it
  scrolls into view.
*/

const WORD_GAP = 0.055;
const VIEW = { once: true, margin: "-10% 0px" as const };
const FROM = { opacity: 0, y: 28, filter: "blur(6px)" };
const TO = { opacity: 1, y: 0, filter: "blur(0px)" };
/** A leftover `blur(0px)` would stop glass surfaces inside from blurring, so it is dropped. */
const SETTLED = { ...TO, transitionEnd: { filter: "none" } };
const TIMING = { duration: 0.65, ease: "easeOut" } as const;
const REDUCED = { duration: 0.2 };

/** A run of words, optionally styled apart from the rest of its line. */
export type Segment = string | { text: string; className: string };

const split = (text: string) => text.match(/\S+\s*/g) ?? [text];

/** Words fade and rise in, one after another. Screen readers hear the full line once. */
export function SplitTitle({
  as: Tag = "h2",
  text,
  className,
  delay = 0,
  now = false,
  srPrefix = "",
}: {
  as?: "h1" | "h2" | "h3" | "p";
  /** A plain line, or a list of lines made of segments. */
  text: string | Segment[][];
  className?: string;
  delay?: number;
  now?: boolean;
  /** Read out before the line, never shown. */
  srPrefix?: string;
}) {
  const reduce = useReducedMotion();
  const lines = typeof text === "string" ? [[text]] : text;

  let count = 0;
  const words = lines.map((line) =>
    line.flatMap((segment) => {
      const { text: run, className: tone } =
        typeof segment === "string"
          ? { text: segment, className: "" }
          : segment;
      return split(run).map((word) => ({ word, tone, index: count++ }));
    })
  );
  const full = words
    .map((line) => line.map(({ word }) => word).join(""))
    .join(" ");

  return (
    <Tag className={className}>
      <motion.span
        aria-hidden
        className="inline"
        initial="from"
        {...(now ? { animate: "to" } : { whileInView: "to", viewport: VIEW })}
      >
        {words.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {line.map(({ word, tone, index }) => (
              <motion.span
                key={index}
                className={`inline-block whitespace-pre ${tone}`}
                variants={{ from: FROM, to: TO }}
                transition={
                  reduce
                    ? REDUCED
                    : { ...TIMING, delay: delay + index * WORD_GAP }
                }
              >
                {word}
              </motion.span>
            ))}
          </Fragment>
        ))}
      </motion.span>
      <span className="sr-only">
        {srPrefix}
        {full}
      </span>
    </Tag>
  );
}

const TAGS = { div: motion.div, li: motion.li, p: motion.p };

/** The same entrance for one element: a button, a card, a line of text. */
export function Rise({
  as = "div",
  className,
  delay = 0,
  now = false,
  children,
}: {
  as?: keyof typeof TAGS;
  className?: string;
  delay?: number;
  now?: boolean;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const Tag = TAGS[as];
  const transition: Transition = reduce ? REDUCED : { ...TIMING, delay };

  return (
    <Tag
      className={className}
      initial={FROM}
      {...(now
        ? { animate: SETTLED }
        : { whileInView: SETTLED, viewport: VIEW })}
      transition={transition}
    >
      {children}
    </Tag>
  );
}

/** One after another down a list, without making a long one wait. */
export const cascade = (index: number, start = 0.14) =>
  start + Math.min(index, 8) * 0.07;
