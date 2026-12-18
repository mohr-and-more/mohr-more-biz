/**
 * Prefill-Helfer für das Kontaktformular (?betreff=/?quelle= bzw. ?subject=/?source=).
 * Reine Funktionen ohne DOM, damit sie automatisiert testbar sind.
 */

export type PrefillLang = "de" | "en";

export type ContactPrefill = {
  subject: string | null;
  source: string | null;
  prefix: string;
};

/** Liest Betreff und Quelle aus der Query und baut den sichtbaren Vorspann. */
export function readPrefill(
  search: string,
  pathname: string,
  lang: PrefillLang,
): ContactPrefill | null {
  const params = new URLSearchParams(search);
  const subject = params.get("betreff") ?? params.get("subject");
  const source = params.get("quelle") ?? params.get("source");
  if (!subject && !source) return null;
  const resolvedSubject = subject ?? (lang === "en" ? "Inquiry" : "Anfrage");
  const resolvedSource = source ?? pathname;
  const prefix =
    lang === "en"
      ? `Subject: ${resolvedSubject}\nSource: ${resolvedSource}\n\n`
      : `Betreff: ${resolvedSubject}\nQuelle: ${resolvedSource}\n\n`;
  return { subject, source, prefix };
}

/** Entfernt den Vorspann, damit nur die echte Nachricht geprüft und gesendet wird. */
export function stripPrefill(message: string, prefix: string): string {
  return (message.startsWith(prefix) ? message.slice(prefix.length) : message).trim();
}

/** Fügt den Vorspann nur einmal vor die Nachricht. */
export function applyPrefill(value: string, prefix: string): string {
  return value.startsWith(prefix) ? value : prefix + value;
}

/** Mindestlänge der Nachricht ohne Vorspann. */
export const MESSAGE_MIN_LENGTH = 20;

export type MessageLengthError = "required" | "tooShort" | null;

/** Prüft Pflichtfeld und Mindestlänge der Nachricht (ohne Vorspann). */
export function checkMessageLength(
  message: string,
  minLength: number = MESSAGE_MIN_LENGTH,
): MessageLengthError {
  const trimmed = message.trim();
  if (!trimmed) return "required";
  if (trimmed.length < minLength) return "tooShort";
  return null;
}
