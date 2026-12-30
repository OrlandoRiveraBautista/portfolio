import { l } from "@/lib/i18n";
import type { Metric } from "./types";

/*
  Update a number here and it changes everywhere it appears.
  Always move `asOf` and `source` together with `value`.
*/

const aulapps = { asOf: "2026-12-29", source: "aulappsData", publication: "published" } as const;
const usbt = { asOf: "2026-12", source: "usbtAnalytics", publication: "published" } as const;

export const metrics = {
  peserosDau: {
    value: 17000,
    label: l("reported daily active users", "usuarios activos diarios reportados"),
    asOf: "2026-10",
    source: "peserosReported",
    note: l("A dated figure, not independently verified.", "Cifra fechada, sin verificación independiente."),
    publication: "published",
  },
  peserosAndroid: {
    value: 10000,
    suffix: "+",
    label: l("Android downloads", "descargas en Android"),
    asOf: "2026-12-29",
    source: "googlePlay",
    publication: "published",
  },

  usbtPorts: {
    value: 84,
    label: l("land ports of entry with synced wait times", "puertos terrestres con tiempos de espera sincronizados"),
    asOf: "2026-12-29",
    source: "usbtSite",
    note: l("54 on the Mexico border, 30 on the Canada border, as reported by CBP.", "54 en la frontera con México y 30 en la de Canadá, según CBP."),
    publication: "published",
  },
  usbtUses: {
    value: 110000,
    suffix: "+",
    label: l("platform uses", "usos de la plataforma"),
    note: l("Counts visits and sessions, not people.", "Cuenta visitas y sesiones, no personas."),
    ...usbt,
  },
  usbtUnique: {
    value: 20000,
    max: 25000,
    prefix: "~",
    label: l("estimated unique users", "usuarios únicos estimados"),
    ...usbt,
  },
  usbtDaily: {
    value: 2000,
    max: 2500,
    prefix: "~",
    label: l("estimated daily users", "usuarios diarios estimados"),
    ...usbt,
  },

  aulappsSchools: { value: 29, label: l("registered schools", "escuelas registradas"), ...aulapps },
  aulappsStudents: { value: 1077, label: l("students", "alumnos"), ...aulapps },
  aulappsRecords: { value: 23034, label: l("attendance records", "registros de asistencia"), ...aulapps },
  aulappsSessions: { value: 912, label: l("attendance sessions", "sesiones de asistencia"), ...aulapps },
  aulappsQr: { value: 15452, label: l("records captured by QR", "registros capturados con QR"), ...aulapps },
  aulappsManual: { value: 7582, label: l("records captured by hand", "registros capturados a mano"), ...aulapps },
  aulappsClasses: { value: 45, label: l("classes", "grupos"), ...aulapps },
  aulappsEnrollments: { value: 1115, label: l("active enrollments", "inscripciones activas"), ...aulapps },
  // Kept for the record, not shown prominently.
  aulappsAccounts: { value: 25, label: l("user accounts", "cuentas de usuario"), ...aulapps, publication: "draft" },
  aulappsSignIns: { value: 833, label: l("cumulative sign-ins", "inicios de sesión acumulados"), ...aulapps, publication: "draft" },

  daylybreadLanguages: {
    value: 2000,
    suffix: "+",
    label: l("languages", "idiomas"),
    asOf: "2026-12-29",
    source: "daylybreadSite",
    publication: "published",
  },
  daylybreadVersions: {
    value: 7000,
    suffix: "+",
    label: l("Bible versions", "versiones de la Biblia"),
    asOf: "2026-12-29",
    source: "daylybreadSite",
    publication: "published",
  },

  hackathonPeople: {
    value: 30,
    label: l("builders in the room", "participantes presenciales"),
    asOf: "2026-07-26",
    source: "bpnRecap",
    publication: "published",
  },
  hackathonProjects: {
    value: 6,
    label: l("projects", "proyectos"),
    asOf: "2026-07-26",
    source: "bpnRecap",
    publication: "published",
  },
  hackathonHours: {
    value: 24,
    label: l("hours of building", "horas de desarrollo"),
    asOf: "2026-07-26",
    source: "bpnRecap",
    publication: "published",
  },
  hackathonCategories: {
    value: 4,
    label: l("challenge categories", "categorías de reto"),
    asOf: "2026-07-26",
    source: "bpnRecap",
    publication: "published",
  },
} satisfies Record<string, Metric>;

export type MetricId = keyof typeof metrics;
