"use client";

import { GithubIcon } from "@animateicons/react/lucide/github-icon";
import { LinkedinIcon } from "@animateicons/react/lucide/linkedin-icon";
import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { profile } from "@/content/profile";
import { ActionLink } from "./action-link";

const icons = { github: GithubIcon, linkedin: LinkedinIcon };

const links = [
  ...profile.social.map((link) => ({ label: link.label, href: link.url, icon: icons[link.id] })),
  { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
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
