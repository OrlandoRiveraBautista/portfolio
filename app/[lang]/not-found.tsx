"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@heroui/react";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";
import { container } from "@/components/ui";

export default function NotFound() {
  // not-found receives no params, so the language comes from the address.
  const lang: Locale = /^\/es(\/|$)/.test(usePathname()) ? "es" : "en";

  return (
    <div className={`${container} flex min-h-[70svh] flex-col justify-center pt-24`}>
      <h1 className="display">{ui.notFoundTitle[lang]}</h1>
      <p className="lede mt-6">{ui.notFoundBody[lang]}</p>
      <p className="mt-8">
        <Link href={href(lang)} className={buttonVariants({})}>
          {ui.notFoundAction[lang]}
        </Link>
      </p>
    </div>
  );
}
