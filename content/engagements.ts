import { l } from "@/lib/i18n";
import type { Engagement } from "./types";

/*
  Describe only what happened. A meeting is not a partnership.
  Logos are left out until each organization's permission is confirmed.
*/
export const engagements: Engagement[] = [
  {
    id: "canacintra",
    organization: "CANACINTRA Matamoros",
    fullName: l("National Chamber of the Manufacturing Industry", "Cámara Nacional de la Industria de Transformación"),
    country: "MX",
    url: "https://canacintra.org.mx/",
    kinds: ["collaboration", "presentation"],
    themes: [l("Manufacturing and industry", "Industria y manufactura"), l("Technology entrepreneurship", "Emprendimiento tecnológico")],
    description: l(
      "At the chamber’s invitation, Build Pa’l Norte was technology sponsor of the Encuentro Internacional Empresarial 2026 and ran it on Pulsar. Build Pa’l Norte has also announced an alliance with the chamber for Build House, a physical space for builders.",
      "Por invitación de la cámara, Build Pa’l Norte fue patrocinador tecnológico del Encuentro Internacional Empresarial 2026 y lo operó con Pulsar. Build Pa’l Norte también anunció una alianza con la cámara para Build House, un espacio físico para quienes construyen."
    ),
    sources: ["bpnEncuentro", "bpnBuildHouse"],
    publication: "published",
  },
  {
    id: "gbedc",
    organization: "Greater Brownsville EDC",
    fullName: l("Greater Brownsville Economic Development Corporation", "Corporación de Desarrollo Económico del Gran Brownsville"),
    country: "US",
    url: "https://greaterbrownsville.com/",
    kinds: ["engagement", "presentation"],
    headline: l("Cross-border economic development and technology innovation", "Desarrollo económico transfronterizo e innovación tecnológica"),
    location: l("Brownsville, Texas, United States", "Brownsville, Texas, Estados Unidos"),
    since: "2026-10",
    themes: [
      l("Economic development", "Desarrollo económico"),
      l("Technology innovation", "Innovación tecnológica"),
      l("Institutional dialogue", "Diálogo institucional"),
      l("Exploration of cross-border initiatives", "Exploración de iniciativas transfronterizas"),
    ],
    description: l(
      "Through my leadership of Build Pa’l Norte, I have established an ongoing dialogue with the Greater Brownsville Economic Development Corporation to explore opportunities for technology entrepreneurship, workforce development, industrial innovation and binational economic collaboration.",
      "Al frente de Build Pa’l Norte, he establecido un diálogo continuo con la Corporación de Desarrollo Económico del Gran Brownsville para explorar oportunidades de emprendimiento tecnológico, desarrollo de talento, innovación industrial y colaboración económica binacional."
    ),
    details: [
      l(
        "My engagement has included meetings with economic development representatives, presentations to GBEDC leadership, discussions with Brownsville Mayor John Cowen Jr. and the exploration of technology solutions for regional business and institutional needs.",
        "Esto ha incluido reuniones con representantes de desarrollo económico, presentaciones ante la dirección de GBEDC, conversaciones con el alcalde de Brownsville, John Cowen Jr., y la exploración de soluciones tecnológicas para necesidades de empresas e instituciones de la región."
      ),
      l(
        "I have presented Build Pa’l Norte’s accomplishments, products, technical capabilities and vision for a stronger entrepreneurial ecosystem across the Brownsville–Matamoros region, including on stage at the 2026 Encuentro in Brownsville, organized by Greater Brownsville EDC and CANACINTRA Matamoros.",
        "He presentado los logros, productos y capacidades técnicas de Build Pa’l Norte, y su visión de un ecosistema emprendedor más fuerte en la región Brownsville–Matamoros, incluso en el escenario del Encuentro 2026 en Brownsville, organizado por Greater Brownsville EDC y CANACINTRA Matamoros."
      ),
      l(
        "These conversations have also extended into practical product discussions, including Pulsar and opportunities to use software infrastructure for organizational and regional needs.",
        "Las conversaciones también han pasado a lo práctico, sobre productos como Pulsar y sobre cómo aprovechar la infraestructura de software para necesidades de organizaciones y de la región."
      ),
      l(
        "My broader vision is to help connect South Texas’s expanding industrial and economic ecosystem with northern Mexico’s engineering talent, entrepreneurial potential and technological capabilities, creating opportunities that cross geographic and institutional boundaries.",
        "Mi visión es ayudar a conectar el ecosistema industrial y económico en expansión del sur de Texas con el talento de ingeniería, el potencial emprendedor y las capacidades tecnológicas del norte de México, y así crear oportunidades que crucen fronteras geográficas e institucionales."
      ),
    ],
    sources: ["encuentroSite", "bpnEncuentro"],
    publication: "published",
  },
  {
    id: "matamoros",
    organization: "Gobierno de Matamoros",
    fullName: l("Municipal Government of Matamoros", "Gobierno Municipal de Matamoros"),
    country: "MX",
    url: "https://matamoros.gob.mx/",
    kinds: ["collaboration", "presentation", "support"],
    headline: l(
      "GovTech, digital transformation, civic innovation and economic development",
      "GovTech, transformación digital, innovación cívica y desarrollo económico"
    ),
    location: l("Matamoros, Tamaulipas, Mexico", "Matamoros, Tamaulipas, México"),
    since: "2026",
    themes: [
      l("Government technology", "Tecnología para gobierno"),
      l("Digital transformation", "Transformación digital"),
      l("Economic development", "Desarrollo económico"),
      l("Civic innovation", "Innovación cívica"),
    ],
    description: l(
      "As a native of Matamoros, Tamaulipas, I have dedicated a significant part of my entrepreneurial and technological work to improving the city through software, artificial intelligence and the development of local technology talent.",
      "Como matamorense, he dedicado una parte importante de mi trabajo emprendedor y tecnológico a mejorar la ciudad con software, inteligencia artificial y la formación de talento tecnológico local."
    ),
    details: [
      l(
        "Through Peseros and Build Pa’l Norte, I have established working relationships with municipal government stakeholders across economic development, digital government, transportation, public safety, urban development and tourism.",
        "A través de Peseros y Build Pa’l Norte, he establecido relaciones de trabajo con actores del gobierno municipal en desarrollo económico, gobierno digital, transporte, seguridad pública, desarrollo urbano y turismo."
      ),
      l(
        "My work has included developing Emplea Matamoros in collaboration with the local economic development department, introducing real-time public transportation infrastructure through Peseros, developing Ciudadano AI as an intelligent service layer for municipal citizen engagement, and presenting Ruta Segura as a technology solution for visitor assistance and municipal dispatch coordination.",
        "Mi trabajo ha incluido desarrollar Emplea Matamoros en colaboración con el área local de desarrollo económico, llevar infraestructura de transporte público en tiempo real con Peseros, desarrollar Ciudadano AI como una capa inteligente de atención ciudadana para el municipio y presentar Ruta Segura como solución tecnológica para asistir a visitantes y coordinar el despacho municipal."
      ),
      l(
        "These initiatives have involved direct institutional dialogue, multidisciplinary presentations, product development and the exploration of new opportunities for technology adoption within municipal operations. The municipal Secretary of Economic Development also supported the first Build Pa’l Norte hackathon with food and equipment.",
        "Estas iniciativas han implicado diálogo institucional directo, presentaciones multidisciplinarias, desarrollo de producto y la exploración de nuevas oportunidades para adoptar tecnología en la operación municipal. El secretario municipal de Desarrollo Económico también apoyó el primer hackathon de Build Pa’l Norte con alimentos y equipo."
      ),
      l(
        "Beyond individual projects, my objective is to help develop Matamoros into a regional center for technology entrepreneurship and innovation, where local talent can build products, create companies and address the challenges facing their own communities.",
        "Más allá de cada proyecto, mi objetivo es ayudar a que Matamoros sea un centro regional de emprendimiento e innovación tecnológica, donde el talento local pueda construir productos, crear empresas y resolver los retos de sus propias comunidades."
      ),
      l(
        "My broader vision connects municipal digital transformation with economic development, education, industrial innovation and cross-border collaboration with South Texas.",
        "Mi visión conecta la transformación digital del municipio con el desarrollo económico, la educación, la innovación industrial y la colaboración transfronteriza con el sur de Texas."
      ),
    ],
    sources: ["bpnRecap"],
    publication: "published",
  },
  {
    id: "codem",
    organization: "CODEM",
    fullName: l("Matamoros Committee for Economic Development", "Comité para el Desarrollo Económico de Matamoros"),
    country: "MX",
    url: "https://www.codem.org/",
    kinds: ["engagement"],
    themes: [l("Regional economic development", "Desarrollo económico regional"), l("Industrial technology", "Tecnología industrial")],
    publication: "review",
  },
  {
    id: "costep",
    organization: "COSTEP",
    fullName: l("Council for South Texas Economic Progress", "Consejo para el Progreso Económico del Sur de Texas"),
    country: "US",
    url: "https://riosouthtexasregion.com/about-costep/",
    kinds: ["engagement"],
    themes: [l("Industrial technology", "Tecnología industrial"), l("Cross-border collaboration", "Colaboración transfronteriza")],
    publication: "review",
  },
  {
    id: "index",
    organization: "index Matamoros",
    fullName: l("Maquiladora and export manufacturing association", "Asociación de la industria maquiladora y de exportación"),
    country: "MX",
    url: "https://www.indexmatamoros.org.mx/",
    kinds: ["engagement"],
    themes: [l("Manufacturing and industry", "Industria y manufactura")],
    publication: "review",
  },
];

export const engagementLabels = {
  collaboration: l("Technology collaboration", "Colaboración tecnológica"),
  presentation: l("Presentation", "Presentación"),
  support: l("Event support", "Apoyo a un evento"),
  engagement: l("Institutional engagement", "Vinculación institucional"),
  client: l("Client engagement", "Proyecto para cliente"),
  partnership: l("Formal partnership", "Alianza formal"),
  proposed: l("Proposed initiative", "Iniciativa propuesta"),
} as const;

export const focusAreas = [
  l("Regional economic development", "Desarrollo económico regional"),
  l("Urban mobility", "Movilidad urbana"),
  l("Industrial technology", "Tecnología industrial"),
  l("Digital transformation", "Transformación digital"),
  l("Public-sector innovation", "Innovación en el sector público"),
  l("Technology entrepreneurship", "Emprendimiento tecnológico"),
  l("Cross-border collaboration", "Colaboración transfronteriza"),
  l("Employment infrastructure", "Infraestructura de empleo"),
  l("Manufacturing and industry", "Industria y manufactura"),
];
