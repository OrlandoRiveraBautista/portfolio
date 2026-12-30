"use client";

import { motion, useReducedMotion } from "motion/react";

/*
  The /tramites entrance from usbordertime: titles rise out of a blur, word by word. With `now`
  it plays on load; otherwise it plays once, when it scrolls into view.
*/

const WORD_GAP = 0.055;
const VIEW = { once: true, margin: "-10% 0px" as const };
const FROM = { opacity: 0, y: 28, filter: "blur(6px)" };
const TO = { opacity: 1, y: 0, filter: "blur(0px)" };
const TIMING = { duration: 0.65, ease: "easeOut" } as const;
const REDUCED = { duration: 0.2 };

/** Words fade and rise in, one after another. Screen readers hear the full line once. */
export function SplitTitle({
  as: Tag = "h2",
  text,
  accent,
  className,
  delay = 0,
  now = false,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  /** The closing words of `text`, set in the cursive serif. */
  accent?: string;
  className?: string;
  delay?: number;
  now?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.match(/\S+\s*/g) ?? [text];
  const accentStart = accent && text.endsWith(accent) ? words.length - accent.split(" ").length : words.length;

  return (
    <Tag className={className}>
      <motion.span
        aria-hidden
        className="inline"
        initial="from"
        {...(now ? { animate: "to" } : { whileInView: "to", viewport: VIEW })}
      >
        {words.map((word, index) => (
          <motion.span
            key={index}
            className={`inline-block whitespace-pre ${index >= accentStart ? "font-serif font-normal italic tracking-[-0.01em]" : ""}`}
            variants={{ from: FROM, to: TO }}
            transition={reduce ? REDUCED : { ...TIMING, delay: delay + index * WORD_GAP }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
