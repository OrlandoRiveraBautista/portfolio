import { l } from "@/lib/i18n";
import type { Initiative, Testimonial } from "./types";

export const initiatives: Initiative[] = [
  {
    id: "build-pal-norte",
    name: "Build Pa’l Norte",
    role: l("Co-founder, CEO & President", "Cofundador, CEO y presidente"),
    url: "https://buildpalnorte.com/",
    summary: l(
      "A project incubator and technology community from northern Mexico.",
      "Incubadora de proyectos y comunidad tecnológica del norte de México."
    ),
    publication: "published",
  },
  {
    // Publish only once the organization’s current status and the role are confirmed.
    id: "daylybread-charity",
    name: "The DaylyBread Charity Inc.",
    role: l("Officer", "Directivo"),
    summary: l(
      "A nonprofit organization, separate from the DaylyBread technology platform.",
      "Una organización sin fines de lucro, distinta de la plataforma tecnológica DaylyBread."
    ),
    publication: "draft",
  },
];

export const buildPalNorte = {
  story: [
    {
      title: l("It started as Tech & Tacos", "Empezó como Tech & Tacos"),
      body: l(
        "A free tech meetup in Matamoros, an open door for people who wanted to build software for their own city.",
        "Una reunión gratuita de tecnología en Matamoros, con la puerta abierta para quienes querían construir software para su propia ciudad."
      ),
    },
    {
      title: l("It became Build Pa’l Norte", "Se convirtió en Build Pa’l Norte"),
      body: l(
        "Orlando Rivera-Bautista, Eduardo Lorenzo and Félix E. Martínez founded it to give students, developers and creators in Matamoros a space to meet and build, something the city did not have.",
        "Orlando Rivera-Bautista, Eduardo Lorenzo y Félix E. Martínez lo fundaron para que estudiantes, desarrolladores y creadores de Matamoros tuvieran un espacio para reunirse y construir, algo que la ciudad no tenía."
      ),
    },
    {
      title: l("Now it is an incubator", "Hoy es una incubadora"),
      body: l(
        "The community is the support network. The goal is bigger: projects that become products, and products that can become companies.",
        "La comunidad es la red de apoyo. La meta es más grande: proyectos que se vuelvan productos, y productos que puedan volverse empresas."
      ),
    },
  ],
  vision: l(
    "The north already has talent, industry and problems worth solving. What it needs is a place that connects them, so people can start technology companies here instead of leaving to do it.",
    "El norte ya tiene talento, industria y problemas que vale la pena resolver. Lo que falta es un lugar que los conecte, para que la gente pueda crear empresas de tecnología aquí sin tener que irse."
  ),
  work: [
    l("Technology entrepreneurship", "Emprendimiento tecnológico"),
    l("Startup incubation", "Incubación de startups"),
    l("Community building", "Construcción de comunidad"),
    l("Technical workshops", "Talleres técnicos"),
    l("Hackathons", "Hackathons"),
    l("Educational initiatives", "Iniciativas educativas"),
    l("Industry engagement", "Vinculación con la industria"),
    l("Talent development", "Desarrollo de talento"),
    l("Product development", "Desarrollo de producto"),
  ],
  categories: [
    l("AI and intelligent systems", "IA y sistemas inteligentes"),
    l("Talent, workforce and community", "Talento, workforce y comunidad"),
    l("Enterprise and industrial innovation", "Enterprise e innovación industrial"),
    l("Civic innovation and border cities", "Innovación cívica y ciudades fronterizas"),
  ],
  committee: [
    { name: "Orlando Rivera-Bautista", role: l("Co-founder, CEO & President", "Cofundador, CEO y presidente") },
    { name: "Eduardo Lorenzo", role: l("Co-founder, COO", "Cofundador, COO") },
    { name: "Félix E. Martínez", role: l("Co-founder", "Cofundador") },
    { name: "Angel Lavín", role: l("CTO", "CTO") },
  ],
  timeline: [
    { date: "2026-07-25", text: l("First hackathon, Matamoros", "Primer hackathon, Matamoros") },
    { date: "2026-10-01", text: l("Technology sponsor of the Encuentro Internacional Empresarial", "Patrocinador tecnológico del Encuentro Internacional Empresarial") },
    { date: "2026-10-26", text: l("AI workshops at Tecnológico de Matamoros", "Talleres de IA en el Tecnológico de Matamoros") },
    { date: "2026-11", text: l("Build House announced with CANACINTRA Matamoros", "Anuncio de Build House con CANACINTRA Matamoros") },
    { date: "2027-05", text: l("Second hackathon, announced", "Segundo hackathon, anunciado") },
  ],
};

export const testimonials: Testimonial[] = [
  {
    id: "peseros-cofounder",
    quote: l(
      "It’s extremely rare to find people who are willing to commit to delivering on a vision, especially when it takes a long time to fully get there.",
      "Es muy raro encontrar personas dispuestas a comprometerse a hacer realidad una visión, sobre todo cuando toma mucho tiempo llegar."
    ),
    attribution: l("Cofounder, Peseros", "Cofundador, Peseros"),
    project: "peseros",
    publication: "published",
  },
];
