import { l } from "@/lib/i18n";
import type { Article, MediaItem, Shot } from "./types";

const image = (src: string, width: number, height: number, en: string, es: string, caption?: [string, string]): Shot => ({
  src,
  width,
  height,
  kind: "photo",
  alt: l(en, es),
  ...(caption && { caption: l(...caption) }),
});

/** Press coverage. Only pieces that exist and were opened are listed. */
export const media: MediaItem[] = [
  {
    id: "nmas-usbt",
    type: "press",
    outlet: "N+ Media",
    language: "es",
    title: "Cruza rápido la frontera",
    date: "2026-11-23",
    description: l(
      "A video interview about the four-hour wait that led to US Border Time, and how the app shows crossing times to the United States.",
      "Entrevista en video sobre la espera de cuatro horas que dio origen a US Border Time y cómo la app muestra los tiempos de cruce a Estados Unidos."
    ),
    url: "https://www.instagram.com/reel/DgF-bRDOOM1/",
    image: image("/media/press/nmas-usbt-portrait.webp", 1280, 720, "Orlando during his N+ Media interview in Matamoros", "Orlando durante su entrevista con N+ Media en Matamoros", ["Image: N+ Media", "Imagen: N+ Media"]),
    projects: ["us-border-time"],
    publication: "published",
  },
  {
    id: "posta-usbt",
    type: "press",
    outlet: "POSTA México",
    language: "es",
    title: "Joven de Tamaulipas crea app con IA para monitorear tiempos de espera de los puentes internacionales",
    date: "2026-11-20",
    description: l(
      "Coverage of US Border Time: the four-hour wait that started it, the wait times and cameras, and the AI assistant.",
      "Nota sobre US Border Time: las cuatro horas de fila que lo originaron, los tiempos de espera, las cámaras y el asistente con IA."
    ),
    url: "https://www.posta.com.mx/tamaulipas/black-friday-2026-joven-de-tamaulipas-crea-app-con-ia-para-monitorear-tiempos-de-espera-de-los-puentes-internacionales/vl2281202",
    projects: ["us-border-time"],
    publication: "published",
  },
  {
    id: "nuevolaredo-usbt",
    type: "syndicated",
    outlet: "nuevolaredo.tv",
    language: "es",
    title: "Joven de Tamaulipas crea app con IA para monitorear tiempos de espera de los puentes internacionales",
    date: "2026-11-20",
    description: l("Syndication of the POSTA story on US Border Time.", "Reproducción de la nota de POSTA sobre US Border Time."),
    url: "https://nuevolaredo.tv/joven-de-tamaulipas-crea-app-con-ia-para-monitorear-tiempos-de-espera-de-los-puentes-internacionales/",
    projects: ["us-border-time"],
    publication: "published",
  },
  {
    id: "enlacemx-usbt",
    type: "press",
    outlet: "Enlacemx",
    language: "es",
    title: "Orlando Rivera desarrolla U.S. Border Time, una aplicación para consultar cruces internacionales",
    date: "2026-11-17",
    description: l(
      "An interview about why he built US Border Time and what the AI assistant can answer at the border.",
      "Entrevista sobre por qué construyó US Border Time y qué puede responder el asistente con IA sobre el cruce."
    ),
    url: "https://enlacemx.info/2026/11/17/orlando-rivera-desarrolla-u-s-border-time-una-aplicacion-para-consultar-cruces-internacionales/",
    image: image("/media/press/enlacemx-interview.webp", 1280, 960, "Orlando during an interview with Enlacemx", "Orlando durante una entrevista con Enlacemx", ["Photo: Enlacemx", "Foto: Enlacemx"]),
    projects: ["us-border-time"],
    publication: "published",
  },
  {
    id: "enlacemx-peseros-interview",
    type: "press",
    outlet: "Enlacemx",
    language: "es",
    title: "¿Te imaginas saber exactamente por dónde viene tu Peseros?",
    date: "2026-05-24",
    description: l(
      "A video interview about Peseros beside a Matamoros bus: routes, live bus locations and the tools for riders and drivers.",
      "Entrevista en video sobre Peseros junto a un camión en Matamoros: rutas, ubicación de unidades en tiempo real y herramientas para usuarios y choferes."
    ),
    url: "https://www.facebook.com/reel/1508574964043995/",
    image: image("/media/press/enlacemx-peseros.webp", 600, 338, "Orlando with an Enlacemx reporter in front of a Matamoros bus", "Orlando con una reportera de Enlacemx frente a un camión de Matamoros", ["Photo: Enlacemx", "Foto: Enlacemx"]),
    projects: ["peseros"],
    publication: "published",
  },
  {
    id: "enlacemx-peseros-exclusive",
    type: "press",
    outlet: "Enlacemx",
    language: "es",
    title: "En exclusiva para EnlaceMx conocimos a Orlando Rivera Bautista, creador de “Peseros”",
    date: "2026-05-22",
    description: l(
      "Why Peseros was built, what riders and drivers can do with it, and the plan to bring it to iPhone.",
      "Por qué se creó Peseros, qué pueden hacer usuarios y choferes con la app y el plan de llevarla a iPhone."
    ),
    url: "https://www.facebook.com/EnlaceMxNoticia/posts/pfbid028DQWHDdWSKRtQVaGVxaaoY18km4tRfLtU7YKJ3uDv7gzjRxThamu1nJGZG6cP9Q2l",
    projects: ["peseros"],
    publication: "published",
  },
  {
    id: "enlacemx-peseros-launch",
    type: "press",
    outlet: "Enlacemx",
    language: "es",
    title: "Lanzan en Matamoros la nueva app de nombre “Peseros”",
    date: "2026-05-21",
    description: l(
      "A video report on the launch of Peseros, a private initiative for following public transport in real time.",
      "Reporte en video sobre el lanzamiento de Peseros, una iniciativa privada para seguir el transporte público en tiempo real."
    ),
    url: "https://www.facebook.com/reel/1486048912351396/",
    projects: ["peseros"],
    publication: "published",
  },
  {
    id: "mexnoticias-peseros",
    type: "press",
    outlet: "MexNoticias",
    language: "es",
    title: "Peseros busca modernizar el transporte público en Matamoros con app en tiempo real",
    date: "2026-05-20",
    description: l(
      "Coverage of the Peseros launch and its call for drivers to join. The piece quotes the team without naming them.",
      "Nota sobre el lanzamiento de Peseros y su invitación a los choferes a sumarse. Cita al equipo sin mencionar nombres."
    ),
    url: "https://www.mexnoticias.mx/matamoros/peseros/",
    projects: ["peseros"],
    publication: "published",
  },
  {
    id: "vertical-peseros",
    type: "press",
    outlet: "Revista Vertical",
    language: "es",
    title: "Impulsan en Matamoros aplicación para reducir esperas en el transporte",
    date: "2026-05-20",
    description: l(
      "Coverage of Peseros as it introduced live bus locations and arrival times in Matamoros. The piece refers to its developers without naming them.",
      "Nota sobre Peseros al presentar la ubicación de camiones y los tiempos de llegada en Matamoros. Habla de sus desarrolladores sin mencionarlos por nombre."
    ),
    url: "https://revistavertical.com.mx/impulsan-en-matamoros-aplicacion-para-reducir-esperas-en-el-transporte/",
    projects: ["peseros"],
    publication: "published",
  },
];

/** Talks, workshops and events that already happened. Invitations do not belong here. */
export const speaking: MediaItem[] = [
  {
    id: "tec-workshops",
    type: "workshop",
    outlet: "Tecnológico de Matamoros",
    language: "es",
    title: "De una idea a un producto: construcción con IA",
    date: "2026-10-26",
    location: l("Matamoros, Mexico", "Matamoros, México"),
    description: l(
      "Two hands-on workshops with students on turning ideas into applications with AI and modern tools.",
      "Dos talleres prácticos con estudiantes para convertir ideas en aplicaciones con IA y herramientas modernas."
    ),
    url: "https://buildpalnorte.com/blog/de-una-idea-a-un-producto-llevamos-la-construccion-con-ia-al-tecnologico-de-mata-cc01be60",
    image: image("/media/people/tec-workshop.webp", 1600, 900, "Orlando and Angel Lavín teaching a lab full of students", "Orlando y Angel Lavín frente a un laboratorio lleno de estudiantes"),
    publication: "published",
  },
  {
    id: "encuentro-2026",
    type: "talk",
    outlet: "Encuentro Internacional Empresarial 2026",
    language: "es",
    title: "De una idea a un producto real",
    date: "2026-10-01",
    dateEnd: "2026-10-03",
    location: l("Brownsville, Texas", "Brownsville, Texas"),
    description: l(
      "Presented the Build Pa’l Norte incubator on stage at the binational summit organized by CANACINTRA Matamoros and Greater Brownsville EDC, where Pulsar ran the door.",
      "Presentó la incubadora Build Pa’l Norte en el encuentro binacional de CANACINTRA Matamoros y Greater Brownsville EDC, donde Pulsar operó los accesos."
    ),
    url: "https://buildpalnorte.com/blog/build-pa-l-norte-impulsa-la-innovacion-en-el-encuentro-internacional-empresarial-7aacd2b1",
    image: image("/media/people/encuentro-stage.webp", 1079, 1080, "Orlando speaking on stage at the Encuentro", "Orlando hablando en el escenario del Encuentro"),
    projects: ["pulsar"],
    publication: "published",
  },
  {
    id: "hackathon-2026",
    type: "event",
    outlet: "Build Pa’l Norte Hackathon",
    language: "es",
    title: "Primera edición",
    date: "2026-07-25",
    dateEnd: "2026-07-26",
    location: l("Plaza 11-11, Matamoros", "Plaza 11-11, Matamoros"),
    description: l(
      "The first Build Pa’l Norte hackathon: 24 hours, 30 builders and six projects.",
      "El primer hackathon de Build Pa’l Norte: 24 horas, 30 participantes y seis proyectos."
    ),
    url: "https://buildpalnorte.com/recap",
    image: image("/media/people/hackathon-group.webp", 1600, 1342, "Participants of the first Build Pa’l Norte hackathon", "Participantes del primer hackathon de Build Pa’l Norte"),
    publication: "published",
  },
  {
    id: "dios-ve-lo-pequeno",
    type: "talk",
    outlet: "Spring First Church",
    language: "es",
    title: "Dios ve lo pequeño y lo hace grande",
    date: "2024-10-11",
    location: l("Spring, Texas", "Spring, Texas"),
    description: l("A talk in Spanish at Spring First Church, on video.", "Una plática en Spring First Church, disponible en video."),
    url: "https://www.youtube.com/watch?v=-1WeQ-nL0zY",
    image: image("/media/press/dios-ve-lo-pequeno.webp", 1280, 720, "Video thumbnail of the talk Dios ve lo pequeño y lo hace grande", "Miniatura del video Dios ve lo pequeño y lo hace grande"),
    publication: "published",
  },
  {
    id: "claves-para-ser-grande",
    type: "talk",
    outlet: "Spring First Church",
    language: "es",
    title: "Las claves para ser grande",
    date: "2024-09-27",
    location: l("Spring, Texas", "Spring, Texas"),
    description: l("A talk in Spanish at Spring First Church, on video.", "Una plática en Spring First Church, disponible en video."),
    url: "https://www.youtube.com/watch?v=XGu0heNqsiE",
    image: image("/media/press/claves-para-ser-grande.webp", 1280, 720, "Orlando speaking, with the title Las claves para ser grande", "Orlando hablando, con el título Las claves para ser grande"),
    publication: "published",
  },
];

const bpnPost = (slug: string, title: string, date: string, en: string, es: string): Article => ({
  title,
  date,
  language: "es",
  publisher: "Build Pa’l Norte",
  summary: l(en, es),
  url: `https://buildpalnorte.com/blog/${slug}`,
  publication: "published",
});

export const articles: Article[] = [
  bpnPost("del-hackathon-a-una-comunidad-que-construye-el-futuro-del-norte-8e46b282", "Del hackathon a una comunidad que construye el futuro del norte", "2026-11-05",
    "How a single hackathon started turning into a community of talent and projects.",
    "Cómo un hackathon empezó a convertirse en una comunidad de talento y proyectos."),
  bpnPost("build-house-el-talento-del-norte-ya-tiene-un-lugar-para-construir-5b4696c1", "Build House: el talento del norte ya tiene un lugar para construir", "2026-11-06",
    "Why builders in the region needed a physical room, and how one opened.",
    "Por qué hacía falta un lugar físico para construir en la región y cómo se abrió."),
  bpnPost("de-una-idea-a-un-producto-llevamos-la-construccion-con-ia-al-tecnologico-de-mata-cc01be60", "De una idea a un producto: llevamos la construcción con IA al Tecnológico de Matamoros", "2026-11-05",
    "Notes from two workshops on building with AI.",
    "Apuntes de dos talleres sobre cómo construir con IA."),
  bpnPost("us-border-time-la-forma-inteligente-de-cruzar-la-frontera-2b43dd7c", "US Border Time: la forma inteligente de cruzar la frontera", "2026-11-06",
    "What the border app does and how to use it before you leave.",
    "Qué hace la app del puente y cómo usarla antes de salir."),
  bpnPost("build-pa-l-norte-impulsa-la-innovacion-en-el-encuentro-internacional-empresarial-7aacd2b1", "Build Pa’l Norte impulsa la innovación en el Encuentro Internacional Empresarial 2026", "2026-11-05",
    "Running a binational business summit on our own software.",
    "Operar un encuentro empresarial binacional con software propio."),
  bpnPost("pulsar-una-nueva-forma-de-gestionar-invitados-eventos-y-accesos-en-tiempo-real-2a4cde5c", "Pulsar: una nueva forma de gestionar invitados, eventos y accesos en tiempo real", "2026-11-06",
    "Introducing the event platform.",
    "Presentación de la plataforma de eventos."),
];
