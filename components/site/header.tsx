"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { MenuIcon } from "@animateicons/react/lucide/menu-icon";
import { Button, Drawer, buttonVariants, useOverlayState } from "@heroui/react";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";
import { ThemeToggle } from "./theme-toggle";

const navItems = ["work", "experience", "institutions", "community", "media", "about"] as const;
const menuItems = [...navItems, "writing", "contact"] as const;

/** The path without its language prefix, the same on the server and in the browser. */
const usePagePath = () => usePathname().replace(/^\/(en|es)(?=\/|$)/, "") || "/";

/** A full page load, so `<html lang>` and every server-rendered string change together. */
function LanguageSwitch({ lang, path }: { lang: Locale; path: string }) {
  const other: Locale = lang === "en" ? "es" : "en";

  return (
    <a
      href={href(other, path)}
      hrefLang={other}
      lang={other}
      aria-label={ui.switchLanguage[lang]}
      className={buttonVariants({ variant: "ghost", size: "sm", className: "font-semibold" })}
    >
      {other.toUpperCase()}
    </a>
  );
}

function MobileMenu({ lang, path }: { lang: Locale; path: string }) {
  const menu = useOverlayState();

  return (
    <div className="lg:hidden">
      <Button isIconOnly variant="ghost" id="menu-button" aria-label={ui.openMenu[lang]} onPress={menu.open}>
        <MenuIcon size={20} className="inline-flex" />
      </Button>
      <Drawer.Backdrop isOpen={menu.isOpen} onOpenChange={menu.setOpen} variant="blur">
        <Drawer.Content placement="right">
          <Drawer.Dialog>
            <Drawer.CloseTrigger aria-label={ui.closeMenu[lang]} />
            <Drawer.Header>
              <Drawer.Heading>{ui.menu[lang]}</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav aria-label={ui.menu[lang]} className="flex flex-col gap-1">
                <Link
                  href={href(lang)}
                  onClick={menu.close}
                  aria-current={path === "/" ? "page" : undefined}
                  className="rounded-2xl px-4 py-3 text-lg font-medium aria-[current=page]:bg-default"
                >
                  {ui.nav.home[lang]}
                </Link>
                {menuItems.map((item) => (
                  <Link
                    key={item}
                    href={href(lang, `/${item}`)}
                    onClick={menu.close}
                    aria-current={path.startsWith(`/${item}`) ? "page" : undefined}
                    className="rounded-2xl px-4 py-3 text-lg font-medium aria-[current=page]:bg-default"
                  >
                    {ui.nav[item][lang]}
                  </Link>
                ))}
              </nav>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
  );
}

export function Header({ lang }: { lang: Locale }) {
  const path = usePagePath();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setIsScrolled(y > 16));

  // Over the home hero the bar is clear; everywhere else it needs its material to stay legible.
  const solid = isScrolled || path !== "/";

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-5 pr-2 transition-[box-shadow,border-color] duration-300 ${
          solid ? "material border-border shadow-overlay" : "border-transparent"
        }`}
      >
        <Link href={href(lang)} aria-label="Orlando Rivera-Bautista" className="rounded-md text-lg font-semibold tracking-tight">
          ORB<span className="text-accent">;</span>
        </Link>

        <nav aria-label={ui.menu[lang]} className="hidden items-center lg:flex">
          {navItems.map((item) => {
            const active = path.startsWith(`/${item}`);
            return (
              <Link
                key={item}
                href={href(lang, `/${item}`)}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors xl:px-4 ${
                  active ? "text-foreground" : "text-muted hover:text-foreground"
                } ${solid ? "" : "bg-default/60"}`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-default"
                    transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                  />
                )}
                {/* Above the pill while it slides past from a neighbouring link */}
                <span className="relative z-10">{ui.nav[item][lang]}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitch lang={lang} path={path} />
          <ThemeToggle lang={lang} />
          <Link
            href={href(lang, "/contact")}
            className={buttonVariants({ variant: "tertiary", className: "hidden sm:inline-flex" })}
          >
            {ui.getInTouch[lang]}
          </Link>
          <MobileMenu lang={lang} path={path} />
        </div>
      </div>
    </header>
  );
}
