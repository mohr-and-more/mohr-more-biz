/**
 * Inhalte und Preis-Schaltung für das Pilotangebot auf / und /kontakt.
 *
 * Preise bleiben ausgeblendet, bis die interne Kalkulation bestätigt ist
 * (docs/internal/pilot-kalkulation.xlsx und anschluss-kalkulation.xlsx). Dann
 * `PILOT_PRICE_FRAME` mit den drei Netto-Werten befüllen. Die Seiten zeigen die
 * Zahlen automatisch. Danach die Preis-Sperre in `scripts/test-stage-content.mjs`
 * anpassen.
 */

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

function formatNetAmount(value: number): string {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(value);
}

export function getPilotPriceText(frame: PilotPriceFrame | null = PILOT_PRICE_FRAME): string {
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

export function getPilotFacts(frame: PilotPriceFrame | null = PILOT_PRICE_FRAME) {
  return [
    { label: "Umfang", text: PILOT_SCOPE_TEXT },
    { label: "Preis", text: getPilotPriceText(frame) },
    { label: "Entscheidung", text: PILOT_DECISION_TEXT },
  ];
}

export function pilotContactHref(source: PilotSource): string {
  const quelle = source === "home" ? "/#pilot" : "/kontakt#pilot";
  const params = new URLSearchParams({ betreff: PILOT_SUBJECT, quelle });
  return `/kontakt?${params.toString()}#nachricht`;
}
