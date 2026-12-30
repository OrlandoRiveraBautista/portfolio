"use client";

import { useIconHover } from "@animateicons/react";
import { ArrowRightIcon } from "@animateicons/react/lucide/arrow-right-icon";
import { ArrowUpRightIcon } from "@animateicons/react/lucide/arrow-up-right-icon";

/** Pill with the arrow in an accent circle. */
export function PillLink({
  href,
  external = false,
  quiet = false,
  children,
}: {
  href: string;
  external?: boolean;
  quiet?: boolean;
  children: React.ReactNode;
}) {
  const { ref, triggerProps } = useIconHover();
  const Icon = external ? ArrowUpRightIcon : ArrowRightIcon;

  return (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] ${
        quiet
          ? "bg-default text-foreground hover:bg-default-hover"
          : "bg-foreground text-background hover:bg-foreground/85"
      }`}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...triggerProps}
    >
      {children}
      <span className="flex size-7 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Icon ref={ref} size={14} className="inline-flex" />
      </span>
    </a>
  );
}
