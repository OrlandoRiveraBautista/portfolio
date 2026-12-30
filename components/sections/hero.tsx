import Image from "next/image";
import { SocialLinks } from "../social-links";
import { HeroActions } from "./hero-actions";
import { Rise, SplitTitle } from "../entrance";

/* Three layers: the name ghosted on the backdrop, the portrait over it, the headline on his jacket. */
export function Hero() {
  return (
    <section
      id="hero"
      className="hero-stage grain relative isolate h-[100svh] min-h-[36rem] overflow-hidden"
    >
      <p
        aria-hidden
        className="absolute inset-x-0 top-[19%] flex select-none justify-center px-[2.5vw] font-display text-[min(33vw,22svh)] leading-none text-white/70 dark:text-white/20 lg:bottom-[30%] lg:top-auto lg:items-start lg:justify-between lg:text-[min(11.5vw,27svh)] lg:leading-[0.85] lg:text-white/45 lg:dark:text-white/15"
      >
        <span>ORLANDO</span>
        <span className="max-lg:hidden">
          RIVERA-
          <br />
          BAUTISTA
        </span>
      </p>

      <div className="rise-figure pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
        <Image
          src="/me-hero.webp"
          alt="Orlando Rivera-Bautista in a black suit and sunglasses, looking over his shoulder"
          width={1700}
          height={2142}
          priority
          quality={90}
          sizes="(max-width: 1024px) 560px, 760px"
          className="h-[70svh] w-auto max-w-none max-lg:-translate-x-[7%] lg:h-[90svh]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-linear-to-t from-black/70 to-transparent px-5 pb-10 pt-24 text-center text-white lg:bg-none">
        <SplitTitle
          as="h1"
          now
          srPrefix="Orlando Rivera-Bautista, "
          text={[
            ["Software engineer"],
            ["& ", { text: "product builder", className: "font-serif italic tracking-[-0.01em]" }],
          ]}
          className="text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.98] tracking-[-0.035em] [text-shadow:0_2px_24px_rgb(0_0_0/0.6)]"
        />
        <Rise as="p" now delay={0.28} className="mt-4 max-w-sm leading-snug text-white/75">
          I design and build software that solves real problems.
        </Rise>
        <Rise now delay={0.4} className="mt-6 flex items-center gap-2">
          <HeroActions />
        </Rise>
      </div>

      <Rise
        now
        delay={0.5}
        className="absolute bottom-6 right-6 z-20 hidden text-white lg:block [&_a]:text-white [&_a:hover]:bg-white/20"
      >
        <SocialLinks />
      </Rise>
    </section>
  );
}
