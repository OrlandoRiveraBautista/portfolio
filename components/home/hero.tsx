"use client";

import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@heroui/react";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";
import { SocialLinks } from "../site/social-links";
import { SplitTitle } from "../site/split-title";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/* Three layers: the name ghosted on the backdrop, the portrait over it, the headline on his jacket. */
export function Hero({ lang }: { lang: Locale }) {
  return (
    <section className="hero-stage grain relative isolate h-[100svh] min-h-[40rem] overflow-hidden">
      <p
        aria-hidden
        className="absolute inset-x-0 top-[17%] flex select-none justify-center px-[2.5vw] font-display text-[min(33vw,22svh)] leading-none text-white/70 dark:text-white/20 lg:bottom-[32%] lg:top-auto lg:items-start lg:justify-between lg:text-[min(11.5vw,27svh)] lg:leading-[0.85] lg:text-white/45 lg:dark:text-white/15"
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
          alt={
            lang === "en"
              ? "Orlando Rivera-Bautista in a black suit and sunglasses, looking over his shoulder"
              : "Orlando Rivera-Bautista de traje negro y lentes oscuros, mirando sobre el hombro"
          }
          width={1700}
          height={2142}
          priority
          quality={90}
          sizes="(max-width: 1024px) 560px, 760px"
          className="h-[70svh] w-auto max-w-none max-lg:-translate-x-[7%] lg:h-[90svh]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-linear-to-t from-black/85 via-black/60 to-transparent px-5 pb-8 pt-28 text-center text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.65)] lg:pb-10">
        <p className="enter text-sm font-medium text-white/85" style={delay(0)}>
          <span className="sr-only">{profile.name}. </span>
          {profile.roles[lang]}
        </p>
        <SplitTitle
          as="h1"
          now
          delay={0.1}
          text={profile.headline[lang]}
          accent={profile.headlineAccent[lang]}
          className="mt-3 max-w-4xl text-balance text-[clamp(2.125rem,5.4vw,4.75rem)] font-semibold leading-[1] tracking-[-0.045em]"
        />
        <p className="enter mt-4 max-w-md leading-snug text-white/80 lg:text-lg" style={delay(300)}>
          {profile.description[lang]}
        </p>
        <div className="enter mt-6 flex flex-wrap items-center justify-center gap-2 [text-shadow:none]" style={delay(400)}>
          <Link
            href={href(lang, "/work")}
            className={buttonVariants({ className: "bg-white text-black hover:bg-white/85" })}
          >
            {ui.viewWork[lang]}
          </Link>
          <Link
            href={href(lang, "/contact")}
            className={buttonVariants({ variant: "ghost", className: "bg-white/15 text-white hover:bg-white/25" })}
          >
            {ui.getInTouch[lang]}
          </Link>
        </div>
      </div>

      <div className="enter absolute bottom-6 right-6 z-20 hidden text-white xl:block [&_a]:text-white [&_a:hover]:bg-white/20" style={delay(500)}>
        <SocialLinks />
      </div>
    </section>
  );
}
