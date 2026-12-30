import type { Metadata } from "next";
import { MediaEntry } from "@/components/sections";
import { PageHeader, Section, SectionHeading } from "@/components/ui";
import { getMedia, getSpeaking } from "@/content";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "Media and speaking",
    lede: "Press coverage, talks and workshops, each linked to its original.",
    description: "Press coverage of US Border Time and Peseros, and talks and workshops by Orlando Rivera-Bautista.",
    speaking: "Speaking and events",
    press: "In the press",
  },
  es: {
    title: "Prensa y conferencias",
    lede: "Notas de prensa, pláticas y talleres, cada uno con enlace a su original.",
    description: "Cobertura de prensa de US Border Time y Peseros, y pláticas y talleres de Orlando Rivera-Bautista.",
    speaking: "Conferencias y eventos",
    press: "En la prensa",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/media", title: t.title, description: t.description, image: "media" });
}

export default async function MediaPage({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];
  const press = getMedia();
  const withImage = press.filter((item) => item.image);
  const textOnly = press.filter((item) => !item.image);

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      <Section className="!pt-0">
        <SectionHeading title={t.press} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-10 lg:col-span-7">
            {withImage.map((item) => (
              <MediaEntry key={item.id} item={item} lang={lang} />
            ))}
          </div>
          <div className="flex flex-col gap-8 lg:col-span-5">
            {textOnly.map((item) => (
              <div key={item.id} className="border-t border-border pt-6">
                <MediaEntry item={item} lang={lang} />
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading title={t.speaking} />
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {getSpeaking().map((item, index) => (
            // The newest appearance runs full width, which also keeps the rest in pairs.
            <div key={item.id} className={index === 0 ? "md:col-span-2 md:max-w-3xl" : ""}>
              <MediaEntry item={item} lang={lang} />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
