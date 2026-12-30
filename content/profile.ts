import { l } from "@/lib/i18n";

export const profile = {
  name: "Orlando Rivera-Bautista",
  alternateNames: ["Orlando Rivera Bautista", "Orlando Rivera"],
  url: "https://www.orlandoriverabautista.com",
  email: "orlandovaluta@hotmail.com",
  roles: l("Founder · Technology Leader · Software Engineer", "Fundador · Líder tecnológico · Ingeniero de software"),
  headline: l("Building things that matter.", "Construyendo cosas que importan."),
  headlineAccent: l("that matter.", "que importan."),
  description: l(
    "I build companies, technology and opportunities across borders, industries and communities.",
    "Creo empresas, tecnología y oportunidades a través de fronteras, industrias y comunidades."
  ),
  social: [
    { id: "github", label: "GitHub", url: "https://github.com/OrlandoRiveraBautista" },
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/orlando-rivera-bautista/" },
  ],
} as const;

/** First person, plain and factual. Only add what Orlando can stand behind. */
export const biography = {
  short: l(
    "I was born in Matamoros, Tamaulipas, and grew up in Houston. My life runs across Mexico and the United States. I care about technology, faith, community and creating opportunities for other people.",
    "Nací en Matamoros, Tamaulipas, y crecí en Houston. Mi vida transcurre entre México y Estados Unidos. Me importan la tecnología, la fe, la comunidad y abrir oportunidades para otros."
  ),
  chapters: [
    {
      title: l("Born in Matamoros, raised in Houston", "Nací en Matamoros, crecí en Houston"),
      body: [
        l(
          "I was born in Matamoros, Tamaulipas, and grew up in Houston. Both places are part of my life, and much of my work now moves between them.",
          "Nací en Matamoros, Tamaulipas, y crecí en Houston. Las dos ciudades son parte de mi vida, y hoy buena parte de mi trabajo va de una a la otra."
        ),
      ],
    },
    {
      title: l("Learning to build", "Aprender a construir"),
      body: [
        l(
          "In Houston I studied computer science at the University of Houston and started building websites for small businesses. In 2019 I founded Hex Star Technologies to do that work properly, and have since built software for businesses and organizations while growing as an engineer, including at Molten Cloud since 2022.",
          "En Houston estudié ciencias de la computación en la University of Houston y empecé a hacer sitios para pequeños negocios. En 2019 fundé Hex Star Technologies para hacer ese trabajo en serio, y desde entonces he construido software para empresas y organizaciones mientras crezco como ingeniero, incluido en Molten Cloud desde 2022."
        ),
      ],
    },
    {
      title: l("Building in Matamoros", "Construir en Matamoros"),
      body: [
        l(
          "Much of what I build now starts with something I can see in Matamoros: a student waiting for a bus, a line at the bridge, a talented person with nowhere to meet others who build. Peseros, US Border Time and Build Pa’l Norte come from there.",
          "Mucho de lo que construyo hoy empieza con algo que veo en Matamoros: un estudiante esperando la pesera, una fila en el puente, gente con talento sin un lugar donde encontrarse con otros que construyen. De ahí salen Peseros, US Border Time y Build Pa’l Norte."
        ),
        l(
          "I am committed to building technology in northern Mexico, and to showing that companies can be started here.",
          "Estoy comprometido con construir tecnología en el norte de México y con demostrar que aquí se pueden crear empresas."
        ),
      ],
    },
    {
      title: l("Faith and service", "Fe y servicio"),
      body: [
        l(
          "Faith is part of who I am. It shows up in DaylyBread, which I build so more people can read the Bible in their own language, and in the talks I have given at Spring First Church.",
          "La fe es parte de quién soy. Se nota en DaylyBread, que construyo para que más personas puedan leer la Biblia en su idioma, y en las pláticas que he dado en Spring First Church."
        ),
      ],
    },
  ],
};
