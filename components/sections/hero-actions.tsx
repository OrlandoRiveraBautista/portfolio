"use client";

import { buttonVariants } from "@heroui/react";

export function HeroActions() {
  return (
    <>
      <a
        href="#work"
        className={buttonVariants({ className: "bg-white text-black hover:bg-white/85" })}
      >
        View work
      </a>
      <a
        href="#contact"
        className={buttonVariants({
          variant: "ghost",
          className: "bg-white/15 text-white hover:bg-white/25",
        })}
      >
        Get in touch
      </a>
    </>
  );
}
