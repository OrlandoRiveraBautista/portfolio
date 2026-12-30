import { l, same } from "@/lib/i18n";
import type { Project, Shot } from "./types";

const phone = (src: string, en: string, es: string, width = 645, height = 1395): Shot => ({
  src,
  width,
  height,
  alt: l(en, es),
  kind: "phone",
});

const screen = (src: string, width: number, height: number, en: string, es: string): Shot => ({
  src,
  width,
  height,
  alt: l(en, es),
  kind: "screen",
});

/* Order here is the order on the site. */
export const projects: Project[] = [
  {
    slug: "peseros",
    name: "Peseros",
    tier: "flagship",
    publication: "published",
    status: "production",
    role: l("Founder & CEO", "Fundador y CEO"),
    industry: l("Urban mobility and public transportation", "Movilidad urbana y transporte público"),
    summary: l(
      "Real-time public transportation for cities where nobody knows when the bus is coming.",
      "Transporte público en tiempo real para ciudades donde nadie sabe a qué hora pasa el camión."
    ),
    origin: l(
      "In Matamoros, students and workers wait for the pesera with no way to know whether it is five minutes away or already gone. Drivers and operators work with almost no digital tools.",
      "En Matamoros, estudiantes y trabajadores esperan la pesera sin saber si viene a cinco minutos o si ya pasó. Choferes y concesionarios trabajan casi sin herramientas digitales."
    ),
    solution: l(
      "One connected system: a passenger app that shows buses on a live map with arrival times, an app for drivers, GPS hardware on vehicles and a dashboard for fleets. It runs in Matamoros today.",
      "Un solo sistema conectado: una app para pasajeros con los camiones en un mapa en vivo y sus tiempos de llegada, una app para choferes, hardware GPS en las unidades y un panel para flotas. Hoy opera en Matamoros."
    ),
    capabilities: [
      l("Passenger apps for iOS and Android", "Apps para pasajeros en iOS y Android"),
      l("Real-time vehicle tracking", "Rastreo de unidades en tiempo real"),
      l("Driver applications", "Aplicaciones para choferes"),
      l("Fleet management dashboards", "Paneles de administración de flotas"),
      l("GPS hardware integration", "Integración de hardware GPS"),
      l("Route information and estimated arrival times", "Información de rutas y tiempos estimados de llegada"),
      l("Transportation analytics", "Analítica de transporte"),
      l("Community chat by route", "Comunicación comunitaria por ruta"),
      l("Yuki, a voice and text assistant for fleet operators", "Yuki, asistente por voz y texto para operadores de flota"),
    ],
    contributions: [
      l("Founded the company and lead product and engineering.", "Fundé la empresa y dirijo producto e ingeniería."),
      l("Work directly with transportation operators, drivers and passengers.", "Trabajo directamente con concesionarios, choferes y pasajeros."),
      l("Lead field deployments on real vehicles and routes.", "Encabezo las instalaciones en campo, en unidades y rutas reales."),
      l("Take the conversation to government stakeholders.", "Llevo la conversación a actores de gobierno."),
    ],
    technology: ["Go", "React", "Mapbox", "gRPC", "iOS", "Android", "GPS"],
    metrics: ["peserosAndroid", "peserosDau"],
    cover: phone("/media/peseros/app-map.webp", "Peseros app showing Matamoros bus routes on a map", "App Peseros con las rutas de camión de Matamoros en un mapa"),
    shots: [
      phone("/media/peseros/app-nearby.webp", "Nearby stops screen in the Peseros app", "Pantalla de paradas cercanas en la app Peseros"),
      phone("/media/peseros/app-eta.webp", "Arrival time at a stop in the Peseros app", "Tiempo de llegada a una parada en la app Peseros"),
      phone("/media/peseros/app-route.webp", "Route detail in the Peseros app", "Detalle de una ruta en la app Peseros"),
      screen("/media/peseros/fleet-map.webp", 1920, 947, "Fleet map of Matamoros with live bus positions", "Mapa de flota de Matamoros con posiciones de camiones en vivo"),
    ],
    links: [
      { label: same("peseros.com"), url: "https://www.peseros.com/" },
      { label: same("App Store"), url: "https://apps.apple.com/mx/app/peseros/id6788278242" },
      { label: same("Google Play"), url: "https://play.google.com/store/apps/details?id=com.peseros.userapp" },
    ],
    sources: ["peserosSite", "appStore", "googlePlay"],
  },

  {
    slug: "us-border-time",
    name: "US Border Time",
    tier: "flagship",
    publication: "published",
    status: "production",
    date: "2026",
    role: l("Founder", "Fundador"),
    industry: l("Border technology and cross-border intelligence", "Tecnología fronteriza e información transfronteriza"),
    summary: l(
      "Border wait times, live cameras and answers, before you leave the house.",
      "Tiempos de cruce, cámaras en vivo y respuestas antes de salir de casa."
    ),
    origin: l(
      "A quick Saturday errand across the Puente Viejo in Matamoros turned into four hours in line. I built the first version over a weekend for my own use, then opened it to everyone.",
      "Una vuelta rápida un sábado por el Puente Viejo de Matamoros se convirtió en cuatro horas de fila. Construí la primera versión en un fin de semana para uso propio y después la abrí a todos."
    ),
    solution: l(
      "A free web app that brings official CBP wait times, cameras, alerts, exchange rates, community chat and an AI assistant into one place. It grew into a broader cross-border technology initiative.",
      "Una app web gratuita que reúne en un solo lugar los tiempos oficiales de CBP, cámaras, alertas, tipo de cambio, chat comunitario y un asistente con IA. Creció hasta ser una iniciativa más amplia de tecnología transfronteriza."
    ),
    capabilities: [
      l("Real-time wait times by lane", "Tiempos de espera en vivo por carril"),
      l("Live cameras on selected bridges", "Cámaras en vivo en puentes seleccionados"),
      l("Historical crossing information", "Historial de cruces"),
      l("Community chat for each bridge", "Chat comunitario por puente"),
      l("Notifications and crossing alerts", "Notificaciones y alertas de cruce"),
      l("Currency exchange information", "Tipo de cambio"),
      l("AI assistant for travelers, including what can be brought across", "Asistente con IA para viajeros, incluido qué se puede cruzar"),
    ],
    contributions: [
      l("Conceived, designed and built the platform.", "Ideé, diseñé y construí la plataforma."),
      l("Went to the international bridges in Matamoros to meet drivers and collect suggestions.", "Fui a los puentes internacionales de Matamoros a platicar con automovilistas y recoger sugerencias."),
      l("Added features such as the currency converter from community feedback.", "Sumé funciones como el conversor de divisas a partir de comentarios de la comunidad."),
    ],
    technology: ["Next.js", "CBP public data", "AI", "Web push"],
    metrics: ["usbtPorts", "usbtUses", "usbtUnique", "usbtDaily"],
    disclaimer: l(
      "US Border Time is an independent app. It is not affiliated with CBP or any government agency.",
      "US Border Time es una app independiente. No está afiliada a CBP ni a ninguna dependencia de gobierno."
    ),
    initiative: {
      title: l("Visa and immigration document automation", "Automatización de documentos de visa y migración"),
      status: l("Under development", "En desarrollo"),
      description: l(
        "Within US Border Time, I am working with Argo Consultants on technology to streamline visa application workflows.",
        "Dentro de US Border Time, trabajo con Argo Consultants en tecnología para agilizar los trámites de solicitud de visa."
      ),
      capabilities: [
        l("AI-powered document extraction", "Extracción de documentos con IA"),
        l("Document preparation", "Preparación de documentos"),
        l("Translation workflows", "Flujos de traducción"),
        l("DS-160 preparation and automation", "Preparación y automatización del formulario DS-160"),
        l("Digital signatures", "Firmas digitales"),
        l("Administrative workflow automation", "Automatización de procesos administrativos"),
      ],
      disclaimer: l(
        "This is private technology in development. It is not a government service, carries no government endorsement and does not issue or approve visas.",
        "Es tecnología privada en desarrollo. No es un servicio de gobierno, no cuenta con respaldo oficial y no emite ni aprueba visas."
      ),
    },
    cover: phone("/media/usbt/phone.webp", "US Border Time showing wait times for four Brownsville bridges", "US Border Time con los tiempos de espera de cuatro puentes de Brownsville", 780, 1688),
    shots: [
      screen("/media/usbt/web.webp", 1600, 1000, "US Border Time list of 84 crossings reported by CBP", "Lista de 84 cruces reportados por CBP en US Border Time"),
      {
        src: "/media/press/enlacemx-interview.webp",
        width: 1280,
        height: 960,
        kind: "photo",
        alt: l("Orlando speaking into a microphone during an interview with Enlacemx", "Orlando hablando al micrófono durante una entrevista con Enlacemx"),
        caption: l("Talking about US Border Time with Enlacemx, November 2026.", "Platicando sobre US Border Time con Enlacemx, noviembre de 2026."),
      },
    ],
    links: [{ label: same("usbordertime.com"), url: "https://www.usbordertime.com/" }],
    sources: ["usbtSite", "posta"],
  },

  {
    slug: "aulapps",
    name: "Aulapps",
    tier: "venture",
    publication: "published",
    status: "production",
    industry: l("Educational technology and SaaS", "Tecnología educativa y SaaS"),
    summary: l(
      "Attendance, classrooms and school analytics without the paper lists.",
      "Asistencia, grupos y analítica escolar sin listas de papel."
    ),
    origin: l(
      "Taking attendance on paper costs class time, and the information rarely reaches anyone who can act on it.",
      "Pasar lista en papel quita tiempo de clase, y la información casi nunca llega a quien puede hacer algo con ella."
    ),
    solution: l(
      "A platform where teachers take attendance with a QR code in seconds, manage their groups and keep parents and administrators informed.",
      "Una plataforma donde los maestros pasan lista con código QR en segundos, administran sus grupos y mantienen informados a padres y directivos."
    ),
    capabilities: [
      l("QR and manual attendance", "Asistencia con QR y manual"),
      l("Classroom management", "Administración de grupos"),
      l("Grades and report cards", "Calificaciones y boletas"),
      l("Institutional analytics", "Analítica institucional"),
      l("Absence notices for parents", "Avisos de faltas para padres"),
    ],
    metrics: ["aulappsSchools", "aulappsStudents", "aulappsRecords", "aulappsSessions", "aulappsQr", "aulappsManual", "aulappsClasses", "aulappsEnrollments"],
    disclaimer: l(
      "Figures are historical adoption and usage as of December 29, 2026, not a count of current active customers.",
      "Las cifras son de adopción y uso histórico al 29 de diciembre de 2026, no de clientes activos en este momento."
    ),
    cover: screen("/media/aulapps/web.webp", 1600, 1000, "Aulapps home page with a teacher taking attendance", "Página de Aulapps con un maestro pasando lista"),
    links: [{ label: same("aulapps.com"), url: "https://www.aulapps.com/" }],
    sources: ["aulappsData"],
  },

  {
    slug: "daylybread",
    name: "DaylyBread",
    tier: "venture",
    publication: "published",
    status: "production",
    date: "2022",
    role: l("Creator and developer", "Creador y desarrollador"),
    industry: l("Artificial intelligence, faith technology and accessibility", "Inteligencia artificial, tecnología para la fe y accesibilidad"),
    summary: l(
      "Scripture across languages, places and cultures, with AI to help people understand it.",
      "La Biblia más allá de idiomas, lugares y culturas, con IA que ayuda a entenderla."
    ),
    origin: l(
      "Many people still have little or no digital access to the Bible in the language they think and pray in.",
      "Muchas personas todavía tienen poco o ningún acceso digital a la Biblia en el idioma en el que piensan y oran."
    ),
    solution: l(
      "A multilingual Bible platform built on the Bible Brain API, with AI study tools designed to meet readers where they are. This is something I care about personally: technology used for a purpose that matters to me.",
      "Una plataforma bíblica multilingüe construida sobre la API de Bible Brain, con herramientas de estudio con IA pensadas para acompañar a cada lector. Es algo que me importa en lo personal: usar la tecnología para un propósito con sentido."
    ),
    capabilities: [
      l("Text and audio across thousands of versions", "Texto y audio en miles de versiones"),
      l("Breadcrumbs, an AI study assistant", "Breadcrumbs, un asistente de estudio con IA"),
      l("Mood check-in that suggests verses", "Registro de estado de ánimo que sugiere versículos"),
      l("Sermon preparation and church tools", "Preparación de sermones y herramientas para iglesias"),
    ],
    technology: ["Next.js", "TypeScript", "Bible Brain API", "AI"],
    metrics: ["daylybreadLanguages", "daylybreadVersions"],
    cover: phone("/media/daylybread/chat.webp", "DaylyBread study chat beside the text of Genesis", "Chat de estudio de DaylyBread junto al texto de Génesis", 636, 1400),
    shots: [
      phone("/media/daylybread/app.webp", "DaylyBread reading screen", "Pantalla de lectura de DaylyBread", 627, 1400),
      screen("/media/daylybread/web.webp", 1600, 1000, "DaylyBread website", "Sitio web de DaylyBread"),
    ],
    links: [
      { label: same("daylybread.com"), url: "https://www.daylybread.com/" },
      { label: l("Open the Bible app", "Abrir la app de la Biblia"), url: "https://bible.daylybread.com/" },
    ],
    sources: ["daylybreadSite", "github"],
  },

  {
    slug: "pulsar",
    name: "Pulsar",
    tier: "venture",
    publication: "published",
    status: "production",
    industry: l("Event management and payment infrastructure", "Gestión de eventos e infraestructura de pagos"),
    summary: l(
      "Registration, access and packages for events, updated live at the door.",
      "Registro, accesos y paquetes para eventos, actualizado en vivo en la puerta."
    ),
    origin: l(
      "Events run on spreadsheets, group chats and printed lists that are out of date the moment the doors open.",
      "Los eventos se operan con hojas de cálculo, chats y listas impresas que quedan viejas en cuanto se abren las puertas."
    ),
    solution: l(
      "Digital infrastructure for registration, ticketing and packages, payments, access control and administration, built as a Build Pa’l Norte product.",
      "Infraestructura digital para registro, boletos y paquetes, pagos, control de accesos y administración, desarrollada como producto de Build Pa’l Norte."
    ),
    capabilities: [
      l("Event registration with custom forms", "Registro con formularios personalizados"),
      l("Ticketing and packages", "Boletos y paquetes"),
      l("Payment tracking", "Seguimiento de pagos"),
      l("QR access control, with an offline queue", "Control de accesos con QR y cola sin conexión"),
      l("Live guest lists and capacity", "Listas y aforo en vivo"),
      l("Event administration and roles", "Administración del evento y roles"),
    ],
    contributions: [
      l("Deployed it for the three days of the Encuentro Internacional Empresarial 2026 in Brownsville, handling entry, packages and payments.", "La implementamos durante los tres días del Encuentro Internacional Empresarial 2026 en Brownsville para accesos, paquetes y pagos."),
    ],
    cover: screen("/media/pulsar/hero.webp", 1600, 960, "Pulsar home page reading The door is live over a flowing color background", "Página de Pulsar con la frase The door is live sobre un fondo de colores en movimiento"),
    shots: [
      {
        src: "/media/people/encuentro-stage.webp",
        width: 1079,
        height: 1080,
        kind: "photo",
        alt: l("Orlando presenting on stage at the Encuentro Internacional Empresarial 2026", "Orlando presentando en el escenario del Encuentro Internacional Empresarial 2026"),
        caption: l("On stage at the Encuentro, Brownsville, October 2026.", "En el escenario del Encuentro, Brownsville, octubre de 2026."),
      },
    ],
    links: [{ label: same("hipulsar.com"), url: "https://www.hipulsar.com/" }],
    sources: ["pulsarSite", "bpnEncuentro", "encuentroSite"],
  },

  {
    slug: "molten-vision",
    name: "Molten Vision",
    tier: "venture",
    publication: "published",
    status: "experiment",
    date: "2025-11",
    role: l("Senior Software Engineer at Molten Cloud", "Ingeniero de software senior en Molten Cloud"),
    industry: l("Media technology and artificial intelligence", "Tecnología para medios e inteligencia artificial"),
    summary: l(
      "Photograph a film poster and get its metadata back in seconds.",
      "Fotografía el póster de una película y obtén sus metadatos en segundos."
    ),
    origin: l(
      "Rights holders and distributors spend real effort assembling metadata for every title they handle.",
      "Distribuidores y titulares de derechos dedican mucho esfuerzo a reunir los metadatos de cada título que manejan."
    ),
    solution: l(
      "A lightweight web experiment from Molten Cloud: capture or upload a poster, and AI with live internet search identifies the title and returns its details, including the trailer. I introduced it publicly in November 2025.",
      "Un experimento web ligero de Molten Cloud: capturas o subes un póster, y la IA con búsqueda en internet identifica el título y entrega sus datos, incluido el tráiler. Lo presenté públicamente en noviembre de 2025."
    ),
    capabilities: [
      l("Poster capture or upload from a phone", "Captura o carga del póster desde el teléfono"),
      l("Title recognition", "Reconocimiento del título"),
      l("AI-generated metadata from live search", "Metadatos generados con IA a partir de búsqueda en vivo"),
      l("Saved discoveries", "Hallazgos guardados"),
    ],
    disclaimer: l(
      "Molten Vision is a Molten Cloud product and belongs to the company.",
      "Molten Vision es un producto de Molten Cloud y pertenece a la empresa."
    ),
    links: [
      { label: l("Company announcement", "Anuncio de la empresa"), url: "https://www.linkedin.com/posts/molten-inc_mediatech-rights-royalties-activity-7395138333997379584-GA9I" },
      { label: l("My post about it", "Mi publicación"), url: "https://www.linkedin.com/posts/orlando-rivera-bautista_i-am-proud-to-introduce-moltens-first-free-activity-7395155424578236416-GtGn" },
    ],
    sources: ["moltenVisionPost"],
  },

  {
    slug: "ordinex",
    name: "Ordinex",
    tier: "venture",
    publication: "published",
    status: "built",
    industry: l("Commerce infrastructure", "Infraestructura de comercio"),
    summary: l(
      "A checkout you add to any website with one script.",
      "Un checkout que se agrega a cualquier sitio con un solo script."
    ),
    origin: l(
      "Small businesses that wanted online orders faced custom integrations, design conflicts and often a full rebuild of their site.",
      "Los negocios pequeños que querían pedidos en línea se topaban con integraciones a la medida, choques de diseño y a veces con rehacer todo su sitio."
    ),
    solution: l(
      "A universal checkout widget. AI detects the products already on the page and adds a cart, while Shadow DOM keeps the widget’s styles isolated from the site’s own.",
      "Un widget de checkout universal. La IA detecta los productos que ya están en la página y agrega el carrito, mientras Shadow DOM mantiene sus estilos aislados de los del sitio."
    ),
    capabilities: [
      l("AI-powered product detection", "Detección de productos con IA"),
      l("One-script website integration", "Integración con un solo script"),
      l("Cart and order management", "Carrito y gestión de pedidos"),
      l("Shadow DOM style isolation", "Aislamiento de estilos con Shadow DOM"),
      l("Payment infrastructure and webhooks", "Infraestructura de pagos y webhooks"),
    ],
    technology: ["JavaScript", "Shadow DOM", "AI", "Webhooks"],
    cover: screen("/media/ordinex/web.webp", 1920, 1108, "Ordinex landing page describing its checkout widget", "Página de Ordinex que describe su widget de checkout"),
    links: [{ label: same("ordinex.vercel.app"), url: "https://ordinex.vercel.app/" }],
  },

  {
    slug: "ciudadano-ai",
    name: "Ciudadano AI",
    tier: "civic",
    publication: "published",
    status: "prototypePilot",
    industry: l("GovTech, artificial intelligence and civic innovation", "GovTech, inteligencia artificial e innovación cívica"),
    summary: l(
      "An AI-powered civic engagement initiative, developed through Build Pa’l Norte, to modernize how citizens interact with municipal governments.",
      "Una iniciativa de participación ciudadana con inteligencia artificial, desarrollada a través de Build Pa’l Norte, para modernizar la forma en que la ciudadanía se relaciona con los municipios."
    ),
    origin: l(
      "Residents know where the pothole, the leak or the broken light is. Getting that information to the right department is the hard part.",
      "La gente sabe dónde está el bache, la fuga o la luminaria apagada. Lo difícil es que esa información llegue al área correcta."
    ),
    solution: l(
      "The platform combines conversational AI, multimodal incident reporting, intelligent classification, duplicate detection and automated routing to improve access to municipal services while preserving human oversight.\n\nInitially designed around Matamoros’ existing RIGO infrastructure, Ciudadano AI aims to enhance public service delivery without requiring governments to replace their established systems.",
      "La plataforma combina IA conversacional, reportes multimodales de incidentes, clasificación inteligente, detección de duplicados y canalización automática para mejorar el acceso a los servicios municipales, con supervisión humana.\n\nDiseñada inicialmente en torno a la infraestructura RIGO que ya tiene Matamoros, Ciudadano AI busca mejorar la prestación de servicios públicos sin que los gobiernos tengan que sustituir sus sistemas."
    ),
    capabilitiesTitle: l("Intended capabilities", "Funciones previstas"),
    capabilities: [
      l("Conversational citizen reporting", "Reporte ciudadano conversacional"),
      l("Incident submissions with photos, voice and location", "Reportes con foto, voz y ubicación"),
      l("Intelligent classification", "Clasificación inteligente"),
      l("Duplicate report detection", "Detección de reportes duplicados"),
      l("Department routing", "Canalización por dependencia"),
      l("Municipal workflow automation", "Automatización de procesos municipales"),
    ],
    disclaimer: l(
      "A working prototype with simulated submissions. It is not an official or live municipal service.",
      "Es un prototipo funcional con reportes simulados. No es un servicio municipal oficial ni está en operación."
    ),
    initiative: {
      title: l("Cities Deliver grant proposal", "Propuesta para Cities Deliver"),
      status: l("Proposed municipal pilot", "Piloto municipal propuesto"),
      description: l(
        "The initiative was developed into a grant proposal for Cities Deliver: AI Solutions for Public Services, a $50 million global initiative launched by The Rockefeller Foundation and OpenAI Foundation to advance responsible AI adoption in municipal governments.\n\nThe proposed project brings together The DaylyBread Charity Inc. as the nonprofit applicant, Build Pa’l Norte as the technical implementation lead, and municipal government stakeholders in Matamoros, with a vision of developing scalable civic technology for communities throughout Mexico.",
        "La iniciativa se convirtió en una propuesta de fondos para Cities Deliver: AI Solutions for Public Services, una iniciativa global de 50 millones de dólares lanzada por The Rockefeller Foundation y OpenAI Foundation para impulsar el uso responsable de la IA en los gobiernos municipales.\n\nEl proyecto propuesto reúne a The DaylyBread Charity Inc. como solicitante sin fines de lucro, a Build Pa’l Norte como responsable de la implementación técnica y a actores del gobierno municipal de Matamoros, con la visión de desarrollar tecnología cívica que pueda crecer a comunidades de todo México."
      ),
      disclaimer: l(
        "A proposal, not an awarded grant. The program plans to announce recipients in April 2027.",
        "Es una propuesta, no un apoyo otorgado. El programa planea anunciar a los beneficiarios en abril de 2027."
      ),
    },
    cover: phone("/media/ciudadano-ai/app.webp", "Start screen of the Ciudadano AI demo, inviting residents to report by voice", "Pantalla de inicio de la demostración de Ciudadano AI, que invita a reportar con la voz", 780, 1688),
    links: [{ label: l("Interactive demonstration", "Demostración interactiva"), url: "https://ciudadano-ai-demo.vercel.app/" }],
    sources: ["rigo", "citiesDeliver"],
  },

  {
    slug: "ruta-segura",
    name: "Ruta Segura",
    tier: "civic",
    publication: "published",
    status: "demoPilot",
    industry: l("GovTech, public safety and cross-border tourism", "GovTech, seguridad pública y turismo fronterizo"),
    summary: l(
      "A municipal assistance and dispatch platform, developed through Build Pa’l Norte, for visitor safety, public service coordination and operational visibility in border cities.",
      "Una plataforma municipal de asistencia y despacho, desarrollada a través de Build Pa’l Norte, para la seguridad de los visitantes, la coordinación de servicios públicos y la visibilidad operativa en ciudades fronterizas."
    ),
    origin: l(
      "Someone who needs help on the road or in an unfamiliar city often does not know who to call or how to say where they are.",
      "Quien necesita ayuda en el camino o en una ciudad que no conoce muchas veces no sabe a quién llamar ni cómo explicar dónde está."
    ),
    solution: l(
      "Initially designed for Matamoros, Tamaulipas, the platform lets international visitors request assistance directly from their mobile phones through a bilingual, QR-accessible interface, with no app download or account registration.\n\nThe system connects visitors, centralized municipal dispatch and assistance units through real-time location tracking, incident management, human-controlled assignments and service performance analytics.",
      "Diseñada inicialmente para Matamoros, Tamaulipas, la plataforma permite que los visitantes internacionales pidan ayuda desde su celular con una interfaz en español e inglés a la que se entra con un código QR, sin descargar una app ni crear una cuenta.\n\nEl sistema conecta a visitantes, despacho municipal central y unidades de apoyo mediante ubicación en tiempo real, gestión de incidentes, asignaciones controladas por personas y análisis del desempeño del servicio."
    ),
    capabilitiesTitle: l("What the demonstration covers", "Lo que muestra la demostración"),
    capabilities: [
      l("Bilingual visitor interface", "Interfaz para visitantes en español e inglés"),
      l("QR access without a download or account", "Acceso con QR, sin descarga ni cuenta"),
      l("Real-time location tracking", "Ubicación en tiempo real"),
      l("Incident management", "Gestión de incidentes"),
      l("Human-controlled assignments", "Asignaciones controladas por personas"),
      l("Service performance analytics", "Análisis del desempeño del servicio"),
    ],
    initiative: {
      title: l("A proposed pilot for Matamoros", "Un piloto propuesto para Matamoros"),
      status: l("Proposed municipal pilot", "Piloto municipal propuesto"),
      description: l(
        "The initiative was presented to a multidisciplinary committee involving state and municipal police, traffic authorities, urban development and economic development representatives as part of a proposed municipal pilot.\n\nRuta Segura represents a broader vision of using technology to strengthen cross-border tourism, improve confidence among international visitors and modernize the way municipalities coordinate public assistance.",
        "La iniciativa se presentó ante un comité multidisciplinario con representantes de la policía estatal y municipal, tránsito, desarrollo urbano y desarrollo económico, como parte de una propuesta de piloto municipal.\n\nRuta Segura representa una visión más amplia: usar la tecnología para fortalecer el turismo fronterizo, dar más confianza a los visitantes internacionales y modernizar la forma en que los municipios coordinan la asistencia pública."
      ),
      disclaimer: l(
        "A presentation is not an approval or an endorsement. The pilot has not been deployed.",
        "Haber presentado el proyecto no implica aprobación ni respaldo. El piloto no se ha implementado."
      ),
    },
    disclaimer: l(
      "A functional demonstration and proposed pilot, not a deployed municipal service. The screens show test data.",
      "Es una demostración funcional y un piloto propuesto, no un servicio municipal en operación. Las pantallas muestran datos de prueba."
    ),
    cover: phone("/media/ruta-segura/app.webp", "Ruta Segura visitor app with options to ask for help", "App de Ruta Segura para visitantes con opciones para pedir ayuda", 600, 1298),
    shots: [
      phone("/media/ruta-segura/tracking.webp", "Visitor tracking an assigned unit on a map, demonstration data", "Visitante que sigue en el mapa a la unidad asignada, datos de demostración", 600, 1298),
      phone("/media/ruta-segura/unit.webp", "Assistance unit view of a request, demonstration data", "Vista de una solicitud en la unidad de apoyo, datos de demostración", 600, 1298),
      {
        ...screen("/media/ruta-segura/dispatch.webp", 1800, 1125, "Dispatch console with a request queue and a map, demonstration data", "Consola de despacho con la fila de solicitudes y un mapa, datos de demostración"),
        caption: l("Dispatch console with demonstration data", "Consola de despacho con datos de demostración"),
      },
    ],
    links: [
      { label: l("Website", "Sitio web"), url: "https://www.rutasegura.org/" },
      { label: l("Interactive demonstration", "Demostración interactiva"), url: "https://www.rutasegura.org/demo" },
    ],
    sources: ["rutaSeguraDemo"],
  },

  {
    slug: "emplea-matamoros",
    name: "Emplea Matamoros",
    tier: "civic",
    publication: "published",
    status: "prelaunch",
    industry: l("GovTech, HR technology and economic development", "GovTech, tecnología de recursos humanos y desarrollo económico"),
    summary: l(
      "A municipal employment platform, developed in collaboration with the Secretaría de Desarrollo Económico y del Empleo de Matamoros, to connect local talent with job opportunities and strengthen the city’s economic ecosystem.",
      "Una plataforma municipal de empleo, desarrollada en colaboración con la Secretaría de Desarrollo Económico y del Empleo de Matamoros, para conectar el talento local con oportunidades de trabajo y fortalecer el ecosistema económico de la ciudad."
    ),
    solution: l(
      "The platform is designed to modernize recruitment and job discovery through digital employment listings, talent discovery, industry-based searches and intelligent employment matching.\n\nOperating under the Alianza Matamoros initiative, Emplea Matamoros aims to serve businesses and professionals across manufacturing, technology, nearshoring, healthcare, logistics, commerce and municipal services.\n\nThe project represents my commitment to using technology as an instrument for economic mobility, workforce development and regional competitiveness.",
      "La plataforma está diseñada para modernizar el reclutamiento y la búsqueda de empleo con vacantes digitales, búsqueda de talento, filtros por industria y vinculación inteligente entre personas y empleos.\n\nComo parte de la iniciativa Alianza Matamoros, Emplea Matamoros busca servir a empresas y profesionistas de manufactura, tecnología, nearshoring, salud, logística, comercio y servicios municipales.\n\nEste proyecto representa mi compromiso de usar la tecnología como instrumento de movilidad económica, desarrollo laboral y competitividad regional."
    ),
    disclaimer: l("Not yet launched. The public page is a waitlist.", "Todavía no se lanza. La página pública es una lista de espera."),
    cover: screen("/media/emplea-matamoros/waitlist.webp", 1600, 960, "Emplea Matamoros waitlist page for job seekers and employers", "Lista de espera de Emplea Matamoros para quienes buscan empleo y para empresas"),
    links: [{ label: l("Website", "Sitio web"), url: "https://www.empleamatamoros.com/waitlist" }],
    sources: ["empleaSite"],
  },

  {
    slug: "industrial-capabilities",
    name: l("COSTEP Industrial Capabilities Platform", "Plataforma de capacidades industriales COSTEP"),
    tier: "civic",
    publication: "review",
    status: "unconfirmed",
    industry: l("Industrial technology and economic development", "Tecnología industrial y desarrollo económico"),
    summary: l(
      "Interactive visualization of industrial capabilities in South Texas.",
      "Visualización interactiva de las capacidades industriales del sur de Texas."
    ),
    solution: l(
      "Work on an interactive way to see what a region can manufacture and who does it, across several industries.",
      "Trabajo en una forma interactiva de ver qué puede fabricar una región y quién lo hace, en varias industrias."
    ),
    capabilitiesTitle: l("Sectors covered", "Sectores"),
    capabilities: [
      l("Automotive", "Automotriz"),
      l("Aerospace", "Aeroespacial"),
      l("Energy", "Energía"),
      l("Electrical and electronics", "Eléctrico y electrónico"),
      l("Biomedical", "Biomédico"),
    ],
  },
];
