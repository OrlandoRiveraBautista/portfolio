"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { MenuIcon } from "@animateicons/react/lucide/menu-icon";
import { Button, Drawer, buttonVariants, useOverlayState } from "@heroui/react";
import { ThemeToggle } from "./theme-toggle";

export const navLinks = [
  { id: "about", label: "About" },
  { id: "strengths", label: "Strengths" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
];

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    // Track whichever section crosses the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    document
      .querySelectorAll("main section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

function MobileMenu() {
  const menu = useOverlayState();

  const goTo = (id: string) => {
    menu.close();
    // Wait for the drawer to release the scroll lock before moving the page.
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      window.history.pushState(null, "", `#${id}`);
    }, 260);
  };

  return (
    <div className="md:hidden">
      <Button isIconOnly variant="ghost" id="menu-button" aria-label="Open menu" onPress={menu.open}>
        <MenuIcon size={20} className="inline-flex" />
      </Button>
      <Drawer.Backdrop
        isOpen={menu.isOpen}
        onOpenChange={menu.setOpen}
        variant="blur"
      >
        <Drawer.Content placement="right">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Menu</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Button
                    key={link.id}
                    variant="ghost"
                    size="lg"
                    className="w-full justify-start"
                    onPress={() => goTo(link.id)}
                  >
                    {link.label}
                  </Button>
                ))}
              </nav>
            </Drawer.Body>
            <Drawer.Footer>
              <Button size="lg" className="w-full" onPress={() => goTo("contact")}>
                Get in touch
              </Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
  );
}

export function Navigation() {
  const active = useActiveSection();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setIsScrolled(y > 16));

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-5 pr-2 transition-[box-shadow,border-color] duration-300 ${
          isScrolled
            ? "material border-border shadow-overlay"
            : "border-transparent"
        }`}
      >
        <a href="#top" className="rounded-md text-lg font-semibold tracking-tight">
          ORB<span className="text-accent">;</span>
        </a>

        <nav className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                active === link.id
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              } ${isScrolled ? "" : "bg-default/60"}`}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-default"
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                />
              )}
              {/* Above the pill while it slides past from a neighbouring link */}
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href="#contact"
            className={buttonVariants({
              variant: "tertiary",
              className: "hidden md:inline-flex",
            })}
          >
            Get in touch
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
