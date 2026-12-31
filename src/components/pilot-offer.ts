/**
 * Inhalte und Preis-Schaltung für das Pilotangebot auf / und /kontakt.
 *
 * Preise bleiben ausgeblendet, bis die interne Kalkulation bestätigt ist
 * (docs/internal/pilot-kalkulation.xlsx und anschluss-kalkulation.xlsx). Dann
 * `PILOT_PRICE_FRAME` mit den drei Netto-Werten befüllen. Die Seiten zeigen die
 * Zahlen automatisch. Danach die Preis-Sperre in `scripts/test-stage-content.mjs`
 * anpassen.
 *
 * Zweisprachig: Die exportierten DE-Konstanten bleiben unverändert; die
 * englischen Texte kommen über den `lang`-Parameter (Default "de").
 */

import type { Lang } from "@/lib/i18n";

export type PilotPriceFrame = {
  pilotMinNet: number;
  pilotMaxNet: number;
  followUpMonthlyNet: number;
};

/** Noch nicht bestätigt: null = Preise werden nicht veröffentlicht. */
export const PILOT_PRICE_FRAME: PilotPriceFrame | null = null;

export type PilotSource = "home" | "contact";

export const PILOT_LABEL = "Pilot";
export const PILOT_TITLE = "Ein Prozess. Acht Wochen. Fester Preis.";
export const PILOT_PITCH = "Ein Prozess, acht Wochen, fester Preis.";
export const PILOT_CTA = "Pilot anfragen";
export const PILOT_SUBJECT = "Pilot: Ein Prozess, acht Wochen";

const PILOT_SCOPE_TEXT =
  "Ein Einsatzgebiet, ein kleines Agententeam, die nötigen Schnittstellen und Regeln für Freigabe, Rechte, Protokoll und Eskalation. Dazu Einweisung und Messbericht.";

const PILOT_DECISION_TEXT =
  "Nach acht Wochen entscheidet die vorher vereinbarte Messgröße — stoppen, nachschärfen oder ausbauen.";

const PILOT_SCOPE_TEXT_EN =
  "One use case, a small agent team, the necessary interfaces and rules for approval, permissions, logging and escalation. Plus training and a measurement report.";

const PILOT_DECISION_TEXT_EN =
  "After eight weeks, the metric agreed in advance decides — stop, refine or scale.";

/** Sichtbare Texte des Pilotblocks je Sprache. */
export type PilotCopy = {
  label: string;
  title: string;
  pitch: string;
  cta: string;
  subject: string;
};

const PILOT_COPY: Record<Lang, PilotCopy> = {
  de: {
    label: PILOT_LABEL,
    title: PILOT_TITLE,
    pitch: PILOT_PITCH,
    cta: PILOT_CTA,
    subject: PILOT_SUBJECT,
  },
  en: {
    label: "Pilot",
    title: "One process. Eight weeks. Fixed price.",
    pitch: "One process, eight weeks, fixed price.",
    cta: "Request a pilot",
    subject: "Pilot: One process, eight weeks",
  },
};

export function pilotCopy(lang: Lang = "de"): PilotCopy {
  return PILOT_COPY[lang];
}

function formatNetAmount(value: number, lang: Lang = "de"): string {
  return new Intl.NumberFormat(lang === "en" ? "en-GB" : "de-DE", { maximumFractionDigits: 0 }).format(value);
}

function getPilotPriceTextEn(frame: PilotPriceFrame | null): string {
  if (!frame) {
    return "Fixed price after the intro call — depending on the process and its interfaces.";
  }
  const { pilotMinNet, pilotMaxNet, followUpMonthlyNet } = frame;
  const range =
    pilotMinNet === pilotMaxNet
      ? `${formatNetAmount(pilotMinNet, "en")} €`
      : `${formatNetAmount(pilotMinNet, "en")}–${formatNetAmount(pilotMaxNet, "en")} €`;
  return `${range} net (plus VAT), one-off for eight weeks. Fixed price after the intro call. Follow-up from ${formatNetAmount(followUpMonthlyNet, "en")} € net per month.`;
}

export function getPilotPriceText(
  frame: PilotPriceFrame | null = PILOT_PRICE_FRAME,
  lang: Lang = "de",
): string {
  if (lang === "en") {
    return getPilotPriceTextEn(frame);
  }
  if (!frame) {
    return "Festpreis nach dem Erstgespräch — abhängig von Prozess und Schnittstellen.";
  }
  const { pilotMinNet, pilotMaxNet, followUpMonthlyNet } = frame;
  const range =
    pilotMinNet === pilotMaxNet
      ? `${formatNetAmount(pilotMinNet)} €`
      : `${formatNetAmount(pilotMinNet)}–${formatNetAmount(pilotMaxNet)} €`;
  return `${range} netto (zzgl. MwSt.) einmalig für acht Wochen. Festpreis nach dem Erstgespräch. Anschluss ab ${formatNetAmount(followUpMonthlyNet)} € netto/Monat.`;
}

export function getPilotFacts(frame: PilotPriceFrame | null = PILOT_PRICE_FRAME, lang: Lang = "de") {
  if (lang === "en") {
    return [
      { label: "Scope", text: PILOT_SCOPE_TEXT_EN },
      { label: "Price", text: getPilotPriceTextEn(frame) },
      { label: "Decision", text: PILOT_DECISION_TEXT_EN },
    ];
  }
  return [
    { label: "Umfang", text: PILOT_SCOPE_TEXT },
    { label: "Preis", text: getPilotPriceText(frame) },
    { label: "Entscheidung", text: PILOT_DECISION_TEXT },
  ];
}

/** Ziel des Pilot-CTA: Kontaktformular mit vorausgefülltem Betreff und Quelle. */
export function pilotContactHref(source: PilotSource, lang: Lang = "de"): string {
  const quelle = source === "home" ? "/#pilot" : "/kontakt#pilot";
  if (lang === "en") {
    const enQuelle = source === "home" ? "/en#pilot" : "/en/contact#pilot";
    const params = new URLSearchParams({ subject: pilotCopy("en").subject, source: enQuelle });
    return `/en/contact?${params.toString()}#message`;
  }
  const params = new URLSearchParams({ betreff: PILOT_SUBJECT, quelle });
  return `/kontakt?${params.toString()}#nachricht`;
}
