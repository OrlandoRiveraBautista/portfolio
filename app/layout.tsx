import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0c0b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Orlando Rivera-Bautista | Software Engineer & Product Builder",
  description:
    "I design and build scalable software systems that solve real-world problems and create measurable impact. Full-stack engineer with expertise in UI/UX, infrastructure, and product development.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "Product Builder",
    "React",
    "Next.js",
    "TypeScript",
    "UI/UX",
    "Web Development",
    "Orlando Rivera-Bautista",
  ],
  authors: [{ name: "Orlando Rivera-Bautista" }],
  creator: "Orlando Rivera-Bautista",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://orlandorivera.dev",
    siteName: "Orlando Rivera-Bautista",
    title: "Orlando Rivera-Bautista | Software Engineer & Product Builder",
    description:
      "I design and build scalable software systems that solve real-world problems and create measurable impact.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Orlando Rivera-Bautista - Software Engineer & Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orlando Rivera-Bautista | Software Engineer & Product Builder",
    description:
      "I design and build scalable software systems that solve real-world problems and create measurable impact.",
    images: ["/og-image.png"],
    creator: "@orlandorivera",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${geistMono.variable} ${bebas.variable} ${instrument.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
