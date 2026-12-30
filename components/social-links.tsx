"use client";

import { GithubIcon } from "@animateicons/react/lucide/github-icon";
import { LinkedinIcon } from "@animateicons/react/lucide/linkedin-icon";
import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { ActionLink } from "./action-link";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/orlandoriverabautista",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/orlando-rivera-bautista/",
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: "mailto:orlandovaluta@hotmail.com",
    icon: MailIcon,
  },
];

export function SocialLinks() {
  return (
    <div className="flex items-center gap-1">
      {links.map((link) => (
        <ActionLink
          key={link.label}
          href={link.href}
          icon={link.icon}
          iconSize={18}
          variant="ghost"
          external={link.href.startsWith("http")}
          aria-label={link.label}
        />
      ))}
    </div>
  );
}
