"use client";

import type { ComponentType, Ref } from "react";
import { useIconHover, type IconHandle } from "@animateicons/react";
import { buttonVariants } from "@heroui/react";

export type AnimatedIcon = ComponentType<{
  ref?: Ref<IconHandle>;
  size?: number;
  className?: string;
}>;

/** A link whose icon plays when any part of the link is hovered. */
export function ActionLink({
  href,
  icon: Icon,
  children,
  className,
  variant,
  size,
  external = false,
  iconSize = 16,
  "aria-label": ariaLabel,
}: {
  href: string;
  icon: AnimatedIcon;
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "tertiary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  iconSize?: number;
  "aria-label"?: string;
}) {
  const { ref, triggerProps } = useIconHover();

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={
        variant
          ? buttonVariants({ variant, size, isIconOnly: !children, className })
          : className
      }
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...triggerProps}
    >
      {children}
      <Icon ref={ref} size={iconSize} className="inline-flex" />
    </a>
  );
}
