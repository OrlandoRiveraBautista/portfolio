"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpIcon } from "@animateicons/react/lucide/arrow-up-icon";
import { ActionLink } from "./action-link";
import { Rise, SplitTitle } from "./entrance";
import { navLinks } from "./navigation";
import { container } from "./section";
import { SocialLinks } from "./social-links";

const footerLinks = [...navLinks, { id: "contact", label: "Contact" }];

/** One stretch of letters. Sizes in cqw are tuned to Bebas Neue to fill the line. */
function Letters({ text, className }: { text: string; className: string }) {
  const reduce = useReducedMotion();

  return (
    <span className={`-mb-[0.1em] flex justify-between pt-[0.03em] ${className}`}>
      {[...text].map((letter, i) => (
        <motion.span
          key={i}
          variants={{ set: { y: reduce ? 0 : "105%" }, risen: { y: 0 } }}
          transition={{ type: "spring", bounce: 0, duration: 0.9 }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

/** The full name, each letter rising over the horizon. Three lines on phones, two above. */
function Wordmark() {
  const reduce = useReducedMotion();

  return (
    <div className="@container relative z-[2] mx-[2.5vw]">
      <motion.p
        aria-hidden
        className="flex select-none flex-col font-display leading-[0.8] text-[#fff3ea]"
        initial="set"
        whileInView="risen"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: reduce ? 0 : 0.035 }}
      >
        <Letters
          text="ORLANDO"
          className="overflow-hidden text-[35cqw] sm:justify-start sm:text-[min(10cqw,13svh)]"
        />
        {/* From sm up the two halves dissolve into one evenly spaced line. */}
        <span className="flex flex-col sm:-mb-[0.1em] sm:flex-row sm:justify-between sm:overflow-hidden sm:pt-[0.03em] sm:text-[min(19cqw,28svh)]">
          {/* display: contents still passes font-size down, so reset it. */}
          <Letters text="RIVERA-" className="overflow-hidden text-[41cqw] sm:contents sm:text-[length:inherit]" />
          <Letters text="BAUTISTA" className="overflow-hidden text-[34.5cqw] sm:contents sm:text-[length:inherit]" />
        </span>
      </motion.p>
    </div>
  );
}

/* The hero's mirror image: the sun comes up behind him as the page runs out. */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const sunY = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);
  const figureY = useTransform(scrollYProgress, [0, 1], ["18%", "0%"]);

  return (
    <footer
      ref={ref}
      className="footer-stage grain relative isolate flex min-h-[66rem] flex-col overflow-hidden sm:min-h-[60rem] lg:min-h-[max(100svh,42rem)]"
    >
      <div className={`${container} relative z-20 pt-20 max-lg:text-center lg:pt-32`}>
        <SplitTitle
          text={[
            ["Thanks for"],
            [{ text: "stopping by.", className: "font-serif italic tracking-[-0.01em]" }],
          ]}
          className="text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.04em]"
        />
        <Rise as="p" delay={0.28} className="mt-5 max-w-xs text-lg leading-snug max-lg:mx-auto">
          I&apos;m always glad to hear about a good problem.
        </Rise>
      </div>

      <div className="relative flex flex-1 flex-col justify-end">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 lg:left-[70%]"
        >
          <motion.div
            style={reduce ? undefined : { y: sunY }}
            className="absolute bottom-[14rem] sm:bottom-[7rem] size-[min(88vw,70svh)] -translate-x-1/2 rounded-full bg-linear-to-b from-[#fff3dc] via-[#ffb25f] to-[#ff5a14] shadow-[0_0_140px_40px_rgb(255_122_40/0.4)] lg:bottom-[9svh]"
          />
          <motion.div
            style={reduce ? undefined : { y: figureY }}
            className="absolute bottom-0 z-[1] -translate-x-1/2"
          >
            <Image
              src="/me-hero.webp"
              alt=""
              width={1700}
              height={2142}
              sizes="(max-width: 1024px) 420px, 760px"
              className="silhouette h-[34rem] w-auto max-w-none -scale-x-100 lg:h-[77svh]"
            />
          </motion.div>
        </div>

        <Wordmark />
      </div>

      <div className="relative z-20 bg-[#0b0503] text-white before:absolute before:inset-0 before:-z-10 before:bg-[url(/grain.svg)] before:opacity-5">
        <div
          className={`${container} flex flex-col items-center gap-4 py-6 lg:flex-row lg:justify-between`}
        >
          <p className="text-sm text-white/65 max-lg:order-last">
            © {new Date().getFullYear()} Orlando Rivera-Bautista
          </p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center">
            {footerLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full px-2 py-2 sm:px-3 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 [&_a]:text-white [&_a:hover]:bg-white/15">
            <SocialLinks />
            <ActionLink
              href="#top"
              icon={ArrowUpIcon}
              variant="ghost"
              aria-label="Back to top"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
