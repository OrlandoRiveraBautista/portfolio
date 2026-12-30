"use client";

import Image from "next/image";
import { Card, Tabs } from "@heroui/react";
import { PillLink } from "../pill-link";
import { Section, SectionIntro } from "../section";
import { cascade, Rise } from "../entrance";

type Project = {
  name: string;
  summary: string;
  category: string;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  url: string;
  images: string[];
  note?: string;
};

const peseros: Project = {
  name: "Peseros",
  summary: "Urban mobility platform",
  category: "Full-stack platform",
  problem:
    "Commuters in emerging economies often can't track buses, plan routes or know the exact fare. That wastes time and makes transit unreliable.",
  solution:
    "Built GPS tracking for drivers, a rider app with bus locations, arrival times and fares, and a fleet dashboard. Riders, drivers and city planners use one connected system.",
  impact:
    "Riders can track buses, plan routes and see fares. Drivers get route optimization, work tools and better income opportunities. City planners get data for infrastructure decisions.",
  tech: [
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Real-time GPS",
    "Mobile App (Android)",
    "Admin Dashboard",
  ],
  url: "https://www.peseros.com",
  images: ["/peseros-screenshot.png"],
};

const ordinex: Project = {
  name: "Ordinex",
  summary: "Universal checkout widget",
  category: "SaaS product",
  problem:
    "Businesses that wanted online orders faced complex integrations, custom code and design conflicts. Adding checkout could mean rebuilding the whole store.",
  solution:
    "A checkout widget installed with one script. It uses AI to detect products on a page and adds a cart without breaking the design. Shadow DOM keeps its styles separate.",
  impact:
    "Businesses can take orders in seconds instead of weeks. They paste one script tag, and the widget finds the products and adds checkout.",
  tech: [
    "JavaScript",
    "AI/ML",
    "Shadow DOM",
    "Webhooks",
    "Real-time Dashboard",
    "Payment Processing",
  ],
  url: "https://ordinex.vercel.app",
  images: ["/ordinex-screenshot.png"],
};

const molten: Project = {
  name: "Molten Cloud",
  summary: "Media rights platform",
  category: "Enterprise SaaS",
  problem:
    "Media and entertainment companies ran rights, royalties and content in separate systems. Manual work slowed them down and cost revenue.",
  solution:
    "An AI-powered cloud platform for rights management, one-click royalty calculation and content operations, shared by producers, distributors and streamers.",
  impact:
    "Used by companies on 6 continents. Clients report 3 to 5 times faster delivery, 15% lower staff costs and the capacity to grow their libraries 2.5 times. It manages billions of rights and petabytes of content.",
  tech: [
    "AI/ML",
    "Cloud Infrastructure",
    "Enterprise Architecture",
    "Workflow Automation",
    "Data Integration",
  ],
  url: "https://www.moltencloud.com",
  images: ["/molten-screenshot.png"],
  note: "Team project. I contribute to core platform development.",
};

const daylyBread: Project = {
  name: "DaylyBread",
  summary: "AI-powered Bible platform",
  category: "AI content platform",
  problem:
    "Billions of people couldn't read the Bible in their native language. Existing platforms lacked AI features and broad language support.",
  solution:
    "A Bible app with AI study features in over 2,000 languages and 7,000 versions, built for underserved and emerging faith communities.",
  impact:
    "Millions of people who had no digital Bible in their native language now have one.",
  tech: [
    "AI/ML",
    "Next.js",
    "TypeScript",
    "Multilingual Support",
  ],
  url: "https://www.daylybread.com",
  images: ["/daylybread-screenshot-1.png", "/daylybread-screenshot-2.png"],
};

const tabs = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
] as const;

function Details({ project }: { project: Project }) {
  return (
    <div className="flex flex-1 flex-col gap-5 px-3 pb-3 pt-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold tracking-[-0.025em]">
            {project.name}
          </h3>
          <p className="mt-1 text-muted">
            {project.summary}
            <span className="sr-only">, {project.category}</span>
          </p>
        </div>
        <PillLink href={project.url} external quiet>
          Visit<span className="sr-only"> {project.name}</span>
        </PillLink>
      </div>

      <Tabs defaultSelectedKey="solution" className="w-full">
        <Tabs.ListContainer>
          <Tabs.List aria-label={`${project.name} case study`}>
            {tabs.map((tab) => (
              <Tabs.Tab key={tab.id} id={tab.id}>
                {tab.label}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
        {/* Panels share one grid cell, so switching tabs never shifts the layout
            and all three stay in the HTML for search engines. */}
        <div className="grid">
          {tabs.map((tab) => (
            <Tabs.Panel
              key={tab.id}
              id={tab.id}
              shouldForceMount
              className="col-start-1 row-start-1 mt-2 px-1 py-0 leading-relaxed text-muted data-[inert]:invisible"
            >
              {project[tab.id]}
            </Tabs.Panel>
          ))}
        </div>
      </Tabs>

      <p className="mt-auto pt-1 text-sm text-muted">
        Built with {new Intl.ListFormat("en").format(project.tech)}.
      </p>

      {project.note && <p className="text-sm text-muted">{project.note}</p>}
    </div>
  );
}

/* Every project gets the same frame, so the grid lines up. */
function Media({ project }: { project: Project }) {
  const isPhone = project.images.length > 1;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      className={`relative block aspect-[16/10] overflow-hidden rounded-2xl ${
        isPhone
          ? "flex items-start justify-center gap-4 bg-accent px-6 pt-8"
          : "bg-surface-secondary"
      }`}
    >
      {isPhone ? (
        project.images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${project.name} mobile screenshot ${i + 1}`}
            width={412}
            height={908}
            sizes="200px"
            className={`h-auto w-[34%] rounded-2xl shadow-overlay ${i ? "mt-8" : ""}`}
          />
        ))
      ) : (
        <Image
          src={project.images[0]}
          alt={`${project.name} screenshot`}
          fill
          sizes="(max-width: 1024px) 100vw, 540px"
          className="object-cover object-left-top"
        />
      )}
    </a>
  );
}

export function Work() {
  return (
    <Section id="work">
      <SectionIntro
        label="Selected work"
        title="Products I've worked on"
        lead="Urban mobility, online checkout, media rights and a Bible app."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {[peseros, ordinex, molten, daylyBread].map((project, i) => (
          <Rise key={project.name} delay={cascade(i % 2)}>
            <Card className="h-full gap-0 p-3">
              <Media project={project} />
              <Details project={project} />
            </Card>
          </Rise>
        ))}
      </div>
    </Section>
  );
}
