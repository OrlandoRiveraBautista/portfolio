"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { MoonIcon } from "@animateicons/react/lucide/moon-icon";
import { SunIcon } from "@animateicons/react/lucide/sun-icon";
import { Button } from "@heroui/react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { useHoverIcon } from "./use-hover-icon";

const subscribe = () => () => {};

export function ThemeToggle({ lang }: { lang: Locale }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { ref, hoverProps } = useHoverIcon();
  // The theme is unknown on the server, so wait for the client before picking an icon.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const isDark = mounted && resolvedTheme === "dark";
  const Icon = isDark ? SunIcon : MoonIcon;

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    // Cross-fade between themes so the brightness change is not abrupt.
    if (!document.startViewTransition) return setTheme(next);
    document.startViewTransition(() => flushSync(() => setTheme(next)));
  };

  return (
    <Button
      id="theme-toggle"
      isIconOnly
      variant="ghost"
      aria-label={isDark ? ui.themeLight[lang] : ui.themeDark[lang]}
      onPress={toggle}
      {...hoverProps}
    >
      <Icon ref={ref} size={18} className="inline-flex" />
    </Button>
  );
}
