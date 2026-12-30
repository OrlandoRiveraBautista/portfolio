import type { Metadata } from "next";
import { ContactBlock } from "@/components/sections";
import { PageHeader, Section } from "@/components/ui";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "Contact and collaboration",
    lede: "Tell me what you are working on. I read every message.",
    description: "Contact Orlando Rivera-Bautista about ventures, government and economic development, press, speaking or engineering.",
  },
  es: {
    title: "Contacto y colaboración",
    lede: "Cuéntame en qué estás trabajando. Leo todos los mensajes.",
    description: "Contacta a Orlando Rivera-Bautista sobre proyectos, gobierno y desarrollo económico, prensa, conferencias o ingeniería.",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/contact", title: t.title, description: t.description, image: "contact" });
}

export default async function Contact({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      <Section className="!pt-0">
        <ContactBlock lang={lang} heading={false} />
      </Section>
    </>
  );
}
