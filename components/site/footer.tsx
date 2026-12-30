"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { ArrowUpIcon } from "@animateicons/react/lucide/arrow-up-icon";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";
import { container } from "../ui";
import { ActionLink } from "./action-link";
import { SocialLinks } from "./social-links";
import { SplitTitle } from "./split-title";

const footerLinks = [
  "work",
  "experience",
  "institutions",
  "community",
  "media",
  "about",
  "writing",
  "contact",
] as const;

/** One stretch of letters. Sizes in cqw are tuned to Bebas Neue to fill the line. */
function Letters({ text, className }: { text: string; className: string }) {
  return (
    <span className={`-mb-[0.1em] flex justify-between pt-[0.03em] ${className}`}>
      {[...text].map((letter, i) => (
        <motion.span
          key={i}
          className="motion-reduce:transform-none!"
          variants={{ set: { y: "105%" }, risen: { y: 0 } }}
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
export function Footer({ lang }: { lang: Locale }) {
  const ref = useRef<HTMLElement>(null);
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
          as="p"
          text={ui.footerTitle[lang]}
          accent={ui.footerTitleAccent[lang]}
          className="text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance"
        />
        <p className="reveal mt-5 max-w-xs text-lg leading-snug max-lg:mx-auto">
          {ui.footerBody[lang]}
        </p>
      </div>

      <div className="relative flex flex-1 flex-col justify-end">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 lg:left-[70%]"
        >
          <motion.div
            style={{ y: sunY }}
            className="motion-reduce:transform-none! absolute bottom-[14rem] sm:bottom-[7rem] size-[min(88vw,70svh)] -translate-x-1/2 rounded-full bg-linear-to-b from-[#fff3dc] via-[#ffb25f] to-[#ff5a14] shadow-[0_0_140px_40px_rgb(255_122_40/0.4)] lg:bottom-[9svh]"
          />
          <motion.div
            style={{ y: figureY }}
            className="motion-reduce:transform-none! absolute bottom-0 z-[1] -translate-x-1/2"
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
        <div className={`${container} flex flex-col items-center gap-4 py-6`}>
          <nav aria-label="Footer" className="flex flex-wrap justify-center">
            {footerLinks.map((id) => (
              <Link
                key={id}
                href={href(lang, `/${id}`)}
                className="rounded-full px-2 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:px-3"
              >
                {ui.nav[id][lang]}
              </Link>
            ))}
          </nav>
          <div className="flex w-full flex-col items-center gap-3 border-t border-white/15 pt-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-white/65 max-sm:order-last">
              © {new Date().getFullYear()} Orlando Rivera-Bautista
            </p>
            <div className="flex items-center gap-2 [&_a]:text-white [&_a:hover]:bg-white/15">
              <SocialLinks />
              <ActionLink
                href="#top"
                icon={ArrowUpIcon}
                variant="ghost"
                aria-label={ui.backToTop[lang]}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
