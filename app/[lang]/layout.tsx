import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Geist, Instrument_Serif } from "next/font/google";
import "../globals.css";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { htmlLang } from "@/lib/i18n";
import { getLang, langStaticParams, type LangParams } from "@/lib/seo";
import { Providers } from "../providers";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const bebas = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: "italic", subsets: ["latin"] });

export const generateStaticParams = langStaticParams;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0c0b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  authors: [{ name: profile.name }],
  creator: profile.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: LangParams }>) {
  const lang = await getLang(params);

  return (
    <html
      lang={htmlLang[lang]}
      className={`${geist.variable} ${bebas.variable} ${instrument.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
            {ui.skip[lang]}
          </a>
          <div id="top" />
          <Header lang={lang} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer lang={lang} />
        </Providers>
      </body>
    </html>
  );
}
