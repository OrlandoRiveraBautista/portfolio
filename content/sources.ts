import { l, same } from "@/lib/i18n";
import type { Source } from "./types";

/** Every outside claim on the site points to one of these. Dates and notes: docs/RESEARCH.md. */
export const sources: Record<string, Source> = {
  owner: {
    label: l("Figure provided by Orlando", "Cifra proporcionada por Orlando"),
    kind: "owner",
  },
  peserosReported: {
    label: l("Reported by Peseros", "Reportado por Peseros"),
    kind: "owner",
  },
  aulappsData: {
    label: l("Aulapps production data", "Datos de producción de Aulapps"),
    kind: "owner",
    url: "https://www.aulapps.com/",
  },
  usbtAnalytics: {
    label: l("US Border Time usage data", "Datos de uso de US Border Time"),
    kind: "owner",
  },
  googlePlay: {
    label: l("Google Play listing", "Ficha en Google Play"),
    kind: "first-party",
    url: "https://play.google.com/store/apps/details?id=com.peseros.userapp",
  },
  appStore: {
    label: l("App Store listing", "Ficha en App Store"),
    kind: "first-party",
    url: "https://apps.apple.com/mx/app/peseros/id6788278242",
  },
  peserosSite: { label: same("peseros.com"), kind: "first-party", url: "https://www.peseros.com/en" },
  usbtSite: { label: same("usbordertime.com"), kind: "first-party", url: "https://www.usbordertime.com/" },
  daylybreadSite: { label: same("daylybread.com"), kind: "first-party", url: "https://www.daylybread.com/" },
  pulsarSite: { label: same("hipulsar.com"), kind: "first-party", url: "https://www.hipulsar.com/en" },
  moltenCompany: {
    label: l("Molten Cloud company page", "Página de la empresa Molten Cloud"),
    kind: "independent",
    url: "https://moltencloud.com/company",
  },
  moltenVisionPost: {
    label: l("Molten Cloud announcement on LinkedIn", "Anuncio de Molten Cloud en LinkedIn"),
    kind: "independent",
    url: "https://www.linkedin.com/posts/molten-inc_mediatech-rights-royalties-activity-7395138333997379584-GA9I",
  },
  linkedin: {
    label: l("Orlando's LinkedIn profile", "Perfil de LinkedIn de Orlando"),
    kind: "self-published",
    url: "https://www.linkedin.com/in/orlando-rivera-bautista/",
  },
  github: {
    label: l("Public GitHub repositories", "Repositorios públicos en GitHub"),
    kind: "self-published",
    url: "https://github.com/OrlandoRiveraBautista",
  },
  bpnRecap: {
    label: l("Build Pa’l Norte event recap", "Recuento del evento de Build Pa’l Norte"),
    kind: "self-published",
    url: "https://buildpalnorte.com/recap",
  },
  bpnTeam: {
    label: l("Build Pa’l Norte team page", "Página del equipo de Build Pa’l Norte"),
    kind: "self-published",
    url: "https://buildpalnorte.com/team",
  },
  bpnEncuentro: {
    label: l("Build Pa’l Norte on the 2026 Encuentro", "Build Pa’l Norte sobre el Encuentro 2026"),
    kind: "self-published",
    url: "https://buildpalnorte.com/blog/build-pa-l-norte-impulsa-la-innovacion-en-el-encuentro-internacional-empresarial-7aacd2b1",
  },
  bpnBuildHouse: {
    label: l("Build House announcement", "Anuncio de Build House"),
    kind: "self-published",
    url: "https://buildpalnorte.com/blog/build-house-el-talento-del-norte-ya-tiene-un-lugar-para-construir-5b4696c1",
  },
  encuentroSite: {
    label: l("Official Encuentro 2026 site", "Sitio oficial del Encuentro 2026"),
    kind: "independent",
    url: "https://www.encuentrointernacionalcanacintra.com/",
  },
  matamorosTechClub: {
    label: l("Matamoros Tech Club page on Peseros", "Página de Matamoros Tech Club en Peseros"),
    kind: "self-published",
    url: "https://www.peseros.com/en/build-with-us",
  },
  posta: {
    label: same("POSTA México"),
    kind: "independent",
    url: "https://www.posta.com.mx/tamaulipas/black-friday-2026-joven-de-tamaulipas-crea-app-con-ia-para-monitorear-tiempos-de-espera-de-los-puentes-internacionales/vl2281202",
  },
  rigo: {
    label: l("Matamoros government announcement of RIGO", "Anuncio de RIGO del Gobierno de Matamoros"),
    kind: "independent",
    url: "https://matamoros.gob.mx/gobierno-de-matamoros-presenta-la-plataforma-rigo/",
  },
  citiesDeliver: {
    label: l("Rockefeller Foundation announcement of Cities Deliver", "Anuncio de Cities Deliver de The Rockefeller Foundation"),
    kind: "independent",
    url: "https://www.rockefellerfoundation.org/news/rockefeller-openai-50-million-partnership-cities-improve-public-services-ai/",
  },
  rutaSeguraDemo: {
    label: l("Ruta Segura demonstration", "Demostración de Ruta Segura"),
    kind: "first-party",
    url: "https://www.rutasegura.org/demo",
  },
  empleaSite: {
    label: same("empleamatamoros.com"),
    kind: "first-party",
    url: "https://www.empleamatamoros.com/waitlist",
  },
};
