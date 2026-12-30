import { l, same } from "@/lib/i18n";
import type { Company, Experience } from "./types";

export const companies: Record<string, Company> = {
  peseros: {
    id: "peseros",
    name: "Peseros, Inc.",
    url: "https://www.peseros.com/",
    location: l("Matamoros, Mexico", "Matamoros, México"),
    about: l("Real-time public transportation technology.", "Tecnología de transporte público en tiempo real."),
  },
  buildPalNorte: {
    id: "buildPalNorte",
    name: "Build Pa’l Norte",
    url: "https://buildpalnorte.com/",
    location: l("Matamoros, Mexico", "Matamoros, México"),
    about: l("Project incubator and technology community from northern Mexico.", "Incubadora de proyectos y comunidad tecnológica del norte de México."),
  },
  hexStar: {
    id: "hexStar",
    name: "Hex Star Technologies LLC",
    location: same("Houston, Texas"),
    about: l("My US-based software development company.", "Mi empresa de desarrollo de software en Estados Unidos."),
  },
  molten: {
    id: "molten",
    name: "Molten Cloud",
    url: "https://www.moltencloud.com/",
    about: l("Rights, royalties and content software for film and television.", "Software de derechos, regalías y contenido para cine y televisión."),
  },
  jointVenture: {
    id: "jointVenture",
    name: "Joint Venture",
    location: same("Houston, Texas"),
    about: l("Blockchain research and tools for health and real estate.", "Investigación y herramientas blockchain para salud y bienes raíces."),
  },
  invictus: {
    id: "invictus",
    name: "Invictus Group LLC",
    location: same("Houston, Texas"),
    about: l("Websites for small businesses.", "Sitios web para pequeños negocios."),
  },
  ebenezer: {
    id: "ebenezer",
    name: "Iglesia Misionera Ebenezer",
    url: "https://iglesiaebenezer.netlify.app/",
    about: l("A local church.", "Una iglesia local."),
  },
  houston: {
    id: "houston",
    name: "University of Houston",
    location: same("Houston, Texas"),
    about: l("Computer science studies.", "Estudios en ciencias de la computación."),
  },
};

export const experience: Experience[] = [
  {
    company: "peseros",
    role: l("Founder & CEO", "Fundador y CEO"),
    end: "present",
    tier: "current",
    publication: "published",
    summary: l(
      "I lead the company building real-time public transportation for Matamoros, from the passenger apps to the hardware on the bus.",
      "Dirijo la empresa que construye el transporte público en tiempo real de Matamoros, desde las apps de pasajeros hasta el hardware en el camión."
    ),
    projects: ["peseros"],
  },
  {
    company: "buildPalNorte",
    role: l("Co-founder, CEO & President", "Cofundador, CEO y presidente"),
    end: "present",
    tier: "current",
    publication: "published",
    summary: l(
      "I lead an incubator that helps people in northern Mexico turn problems into products and companies.",
      "Encabezo una incubadora que ayuda a gente del norte de México a convertir problemas en productos y empresas."
    ),
    projects: ["pulsar", "us-border-time", "ciudadano-ai"],
    sources: ["bpnTeam"],
  },
  {
    company: "hexStar",
    role: l("Founder", "Fundador"),
    start: "2019",
    end: "present",
    tier: "current",
    publication: "published",
    summary: l(
      "Custom software for healthcare, retail, finance and day-to-day operations.",
      "Software a la medida para salud, comercio, finanzas y operación diaria."
    ),
    focus: [
      l("Technical architecture", "Arquitectura técnica"),
      l("Product development", "Desarrollo de producto"),
      l("Client relationships", "Relación con clientes"),
      l("Business operations", "Operación del negocio"),
    ],
  },
  {
    company: "molten",
    role: l("Senior Software Engineer", "Ingeniero de software senior"),
    start: "2022-03",
    end: "present",
    tier: "current",
    publication: "published",
    summary: l(
      "I build enterprise software for the media and entertainment industry as part of the engineering team.",
      "Construyo software empresarial para la industria de medios y entretenimiento como parte del equipo de ingeniería."
    ),
    focus: [
      l("Enterprise software systems", "Sistemas de software empresarial"),
      l("Content and rights management", "Gestión de contenido y derechos"),
      l("Royalties and operational automation", "Regalías y automatización operativa"),
      l("AI innovation", "Innovación con IA"),
      l("Cloud infrastructure", "Infraestructura en la nube"),
    ],
    companyFacts: l(
      "About the company, not my individual results: Molten Cloud reports serving film and TV companies on six continents, managing billions of rights and hosting petabytes of content.",
      "Sobre la empresa, no sobre mis resultados personales: Molten Cloud reporta atender a empresas de cine y TV en seis continentes, administrar miles de millones de derechos y alojar petabytes de contenido."
    ),
    projects: ["molten-vision"],
    links: [{ label: same("moltencloud.com"), url: "https://www.moltencloud.com/" }],
    sources: ["moltenCompany", "linkedin"],
  },
  {
    // Title awaiting confirmation. Publish once the official name is agreed.
    company: "molten",
    role: l("Head of Molten Labs", "Responsable de Molten Labs"),
    start: "2025",
    end: "present",
    tier: "current",
    publication: "review",
    summary: l(
      "Leading experimentation with artificial intelligence and new product ideas, including Molten Vision.",
      "Encabezo la experimentación con inteligencia artificial y nuevas ideas de producto, incluido Molten Vision."
    ),
    projects: ["molten-vision"],
  },
  {
    company: "jointVenture",
    role: l("Web3 developer and CTO", "Desarrollador Web3 y CTO"),
    start: "2021-12",
    end: "2023-07",
    tier: "earlier",
    publication: "published",
    summary: l(
      "Researched and built blockchain tools aimed at the health and real estate sectors.",
      "Investigué y construí herramientas blockchain para los sectores de salud y bienes raíces."
    ),
    sources: ["linkedin"],
  },
  {
    company: "ebenezer",
    role: l("Full-stack developer", "Desarrollador full-stack"),
    start: "2021",
    tier: "earlier",
    publication: "published",
    summary: l(
      "Built a web app during the pandemic so members could follow livestreams, post and give online.",
      "Construí durante la pandemia una app web para que los miembros siguieran las transmisiones, publicaran y donaran en línea."
    ),
    links: [{ label: l("Visit the site", "Ver el sitio"), url: "https://iglesiaebenezer.netlify.app/" }],
    sources: ["github"],
  },
  {
    company: "invictus",
    role: l("Web developer", "Desarrollador web"),
    start: "2018-04",
    end: "2020-04",
    tier: "earlier",
    publication: "published",
    summary: l(
      "Fast, search-friendly websites for Houston small businesses, in a small team of developers and designers from the university.",
      "Sitios rápidos y bien posicionados para pequeños negocios de Houston, en un equipo de desarrolladores y diseñadores de la universidad."
    ),
    sources: ["linkedin"],
  },
  {
    company: "houston",
    role: l("Computer science studies", "Estudios en ciencias de la computación"),
    start: "2018",
    end: "2020",
    tier: "earlier",
    publication: "published",
    summary: l("Studied computer science.", "Cursé estudios de ciencias de la computación."),
    sources: ["linkedin"],
  },
];
