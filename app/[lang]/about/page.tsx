import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader, Photo, Section, TextLink, container } from "@/components/ui";
import { speaking } from "@/content/media";
import { biography } from "@/content/profile";
import { href } from "@/lib/i18n";
import { getLang, pageMetadata, type LangParams } from "@/lib/seo";

const copy = {
  en: {
    title: "About",
    lede: "Born in Matamoros, raised in Houston. Building on both sides of the border.",
    description: "Orlando Rivera-Bautista was born in Matamoros, Tamaulipas, and grew up in Houston. He is a founder and software engineer building technology across Mexico and the United States.",
    experience: "Full experience",
    community: "Community work",
    alt: "Orlando working on a laptop while a grey cat climbs over his arm",
  },
  es: {
    title: "Sobre mí",
    lede: "Nacido en Matamoros, crecido en Houston. Construyendo a ambos lados de la frontera.",
    description: "Orlando Rivera-Bautista nació en Matamoros, Tamaulipas, y creció en Houston. Es fundador e ingeniero de software y construye tecnología entre México y Estados Unidos.",
    experience: "Trayectoria completa",
    community: "Trabajo en comunidad",
    alt: "Orlando trabajando en su laptop mientras un gato gris se le sube al brazo",
  },
};

export async function generateMetadata({ params }: { params: LangParams }): Promise<Metadata> {
  const lang = await getLang(params);
  const t = copy[lang];
  return pageMetadata({ lang, path: "/about", title: t.title, description: t.description, image: "about" });
}

export default async function About({ params }: { params: LangParams }) {
  const lang = await getLang(params);
  const t = copy[lang];
  const stage = speaking.find((item) => item.id === "encuentro-2026")?.image;

  return (
    <>
      <PageHeader title={t.title} lede={t.lede} />
      <div className={`${container} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Image
            src="/profile-photo.jpeg"
            alt={t.alt}
            width={1200}
            height={1600}
            priority
            sizes="(max-width: 1024px) 100vw, 440px"
            className="enter aspect-[3/4] w-full rounded-3xl border border-border object-cover [--delay:160ms] lg:sticky lg:top-24"
          />
        </div>
        <div className="flex flex-col gap-14 lg:col-span-7">
          {biography.chapters.map((chapter) => (
            <section key={chapter.title.en} className="reveal">
              <h2 className="heading">{chapter.title[lang]}</h2>
              {chapter.body.map((paragraph) => (
                <p key={paragraph.en} className="mt-4 text-lg leading-relaxed">
                  {paragraph[lang]}
                </p>
              ))}
            </section>
          ))}
          <p className="flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href={href(lang, "/experience")}>{t.experience}</TextLink>
            <TextLink href={href(lang, "/community")}>{t.community}</TextLink>
          </p>
        </div>
      </div>
      <Section>
        {stage && (
          <Photo
            shot={stage}
            lang={lang}
            sizes="(max-width: 768px) 100vw, 768px"
            className="reveal mx-auto max-w-3xl"
          />
        )}
      </Section>
    </>
  );
}
