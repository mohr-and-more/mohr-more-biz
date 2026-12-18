/**
 * Prüft Prefill-Helfer (Kontaktformular) und Preistexte des Pilotangebots
 * mit und ohne Freigabe.
 *
 *   node scripts/test-pilot-offer.mjs
 */
import assert from "node:assert/strict";
import {
  PILOT_PRICE_FRAME,
  PILOT_SUBJECT,
  getPilotFacts,
  getPilotPriceText,
  pilotContactHref,
} from "../src/components/pilot-offer.ts";
import {
  MESSAGE_MIN_LENGTH,
  applyPrefill,
  checkMessageLength,
  readPrefill,
  stripPrefill,
} from "../src/components/contact-prefill.ts";

// --- Preistext ohne Freigabe ---

const hiddenText = getPilotPriceText(null);
assert.equal(
  hiddenText,
  "Festpreis nach dem Erstgespräch — abhängig von Prozess und Schnittstellen.",
  "Preistext ohne Freigabe",
);
assert.ok(!/\d/.test(hiddenText), "Preistext ohne Freigabe enthält Ziffern");
assert.ok(!hiddenText.includes("€"), "Preistext ohne Freigabe enthält Währungszeichen");

// --- Preistext mit Freigabe ---

const released = { pilotMinNet: 6900, pilotMaxNet: 9900, followUpMonthlyNet: 1900 };
assert.equal(
  getPilotPriceText(released),
  "6.900–9.900 € netto (zzgl. MwSt.) einmalig für acht Wochen. Festpreis nach dem Erstgespräch. Anschluss ab 1.900 € netto/Monat.",
  "Preistext mit Freigabe (Spanne)",
);
assert.equal(
  getPilotPriceText({ pilotMinNet: 5000, pilotMaxNet: 5000, followUpMonthlyNet: 2000 }),
  "5.000 € netto (zzgl. MwSt.) einmalig für acht Wochen. Festpreis nach dem Erstgespräch. Anschluss ab 2.000 € netto/Monat.",
  "Preistext mit Freigabe (Einzelpreis)",
);

// --- Fakten und CTA-Links ---

const hiddenFacts = getPilotFacts(null);
assert.deepEqual(
  hiddenFacts.map((fact) => fact.label),
  ["Umfang", "Preis", "Entscheidung"],
  "Reihenfolge der Pilot-Fakten",
);
assert.equal(hiddenFacts[1].text, hiddenText, "Pilot-Fakten ohne Freigabe nutzen falschen Preistext");

const homeHref = pilotContactHref("home");
const homeParams = new URLSearchParams(homeHref.split("?")[1].split("#")[0]);
assert.equal(homeHref.split("#")[1], "nachricht", "Anker des Pilot-Links");
assert.equal(homeHref.split("?")[0], "/kontakt", "Ziel des Pilot-Links");
assert.equal(homeParams.get("betreff"), PILOT_SUBJECT, "Betreff des Pilot-Links");
assert.equal(homeParams.get("quelle"), "/#pilot", "Quelle des Home-Pilot-Links");

const contactHref = pilotContactHref("contact");
const contactParams = new URLSearchParams(contactHref.split("?")[1].split("#")[0]);
assert.equal(contactParams.get("quelle"), "/kontakt#pilot", "Quelle des Kontakt-Pilot-Links");

// --- Aktueller Freigabe-Schalter ---

const currentText = getPilotPriceText();
if (PILOT_PRICE_FRAME === null) {
  assert.equal(currentText, hiddenText, "Ohne Freigabe muss der veröffentlichte Preistext der Hinweistext sein");
  assert.ok(!/\d/.test(currentText), "Ohne Freigabe dürfen keine Preiszahlen erscheinen");
} else {
  assert.ok(PILOT_PRICE_FRAME.pilotMinNet > 0, "pilotMinNet muss positiv sein");
  assert.ok(PILOT_PRICE_FRAME.pilotMaxNet >= PILOT_PRICE_FRAME.pilotMinNet, "pilotMaxNet < pilotMinNet");
  assert.ok(PILOT_PRICE_FRAME.followUpMonthlyNet > 0, "followUpMonthlyNet muss positiv sein");
  assert.equal(currentText, getPilotPriceText(PILOT_PRICE_FRAME), "Freigegebener Preistext weicht ab");
  assert.ok(currentText.includes("€"), "Freigegebener Preistext enthält keinen Preis");
}

// --- Prefill: Lesen ---

// URL aus pilotContactHref("home") muss das Pilot-Thema und die Quelle liefern.
const homeQuery = homeHref.slice(homeHref.indexOf("?"), homeHref.indexOf("#"));
const dePrefill = readPrefill(homeQuery, "/kontakt", "de");
assert.ok(dePrefill, "Prefill aus Pilot-Link fehlt");
assert.equal(dePrefill.subject, PILOT_SUBJECT, "Prefill-Betreff aus Pilot-Link");
assert.equal(dePrefill.source, "/#pilot", "Prefill-Quelle aus Pilot-Link");
assert.equal(
  dePrefill.prefix,
  `Betreff: ${PILOT_SUBJECT}\nQuelle: /#pilot\n\n`,
  "Deutscher Prefill-Vorspann",
);

assert.equal(readPrefill("", "/kontakt", "de"), null, "Ohne Parameter kein Prefill");
assert.equal(readPrefill("?foo=bar", "/kontakt", "de"), null, "Fremde Parameter kein Prefill");
assert.equal(
  readPrefill("?betreff=&quelle=", "/kontakt", "de"),
  null,
  "Leere Parameter erzeugen keinen leeren Vorspann",
);

// Nur Betreff: Quelle fällt auf den Pfad zurück.
const onlySubject = readPrefill("?betreff=Hallo", "/kontakt", "de");
assert.equal(onlySubject.subject, "Hallo");
assert.equal(onlySubject.source, null);
assert.equal(onlySubject.prefix, "Betreff: Hallo\nQuelle: /kontakt\n\n");

// Nur Quelle: Betreff fällt auf "Anfrage" zurück.
const onlySource = readPrefill("?quelle=%2F%23pilot", "/kontakt", "de");
assert.equal(onlySource.subject, null);
assert.equal(onlySource.source, "/#pilot");
assert.equal(onlySource.prefix, "Betreff: Anfrage\nQuelle: /#pilot\n\n");

// Englische Variante mit Fallback-Betreff.
const enPrefill = readPrefill("?quelle=%2F%23pilot", "/en/contact", "en");
assert.equal(enPrefill.subject, null);
assert.equal(enPrefill.prefix, "Subject: Inquiry\nSource: /#pilot\n\n", "Englischer Vorspann");

// Deutsche Parameter haben Vorrang vor englischen.
const mixed = readPrefill("?betreff=DE&subject=EN&quelle=%2Fde&source=%2Fen", "/kontakt", "de");
assert.equal(mixed.subject, "DE");
assert.equal(mixed.source, "/de");

// --- Prefill: Entfernen und Mindestlänge ---

// Vorspann allein ist keine Nachricht und zählt nicht zur Mindestlänge.
assert.equal(stripPrefill(dePrefill.prefix, dePrefill.prefix), "", "Nur Vorspann muss leer sein");
assert.equal(
  stripPrefill(`${dePrefill.prefix}  Kurztext  `, dePrefill.prefix),
  "Kurztext",
  "Vorspann muss vor dem Trimmen entfernt werden",
);
assert.equal(stripPrefill("Eigener Text", dePrefill.prefix), "Eigener Text", "Fremder Vorspann bleibt");
assert.equal(stripPrefill("  Text  ", dePrefill.prefix), "Text", "Ohne Vorspann wird getrimmt");

// --- Doppel-Prefill-Schutz ---

assert.equal(applyPrefill("", dePrefill.prefix), dePrefill.prefix, "Leeres Feld bekommt Vorspann");
assert.equal(
  applyPrefill("Eigener Text", dePrefill.prefix),
  `${dePrefill.prefix}Eigener Text`,
  "Vorhandener Text bekommt Vorspann davor",
);
assert.equal(
  applyPrefill(`${dePrefill.prefix}Text`, dePrefill.prefix),
  `${dePrefill.prefix}Text`,
  "Vorhandener Vorspann wird nicht doppelt",
);
assert.equal(
  applyPrefill(dePrefill.prefix, dePrefill.prefix),
  dePrefill.prefix,
  "Vorspann allein wird nicht doppelt",
);
assert.equal(
  applyPrefill("Betreff: Eigener Text", dePrefill.prefix),
  `${dePrefill.prefix}Betreff: Eigener Text`,
  "Nur der volle Vorspann gilt als vorhanden",
);

// --- Mindestlänge der Nachricht ---

assert.equal(MESSAGE_MIN_LENGTH, 20, "Mindestlänge");
assert.equal(checkMessageLength(""), "required", "Leere Nachricht");
assert.equal(checkMessageLength("   \n  "), "required", "Nur Leerzeichen ist leer");
assert.equal(checkMessageLength("x".repeat(19)), "tooShort", "19 Zeichen sind zu kurz");
assert.equal(checkMessageLength("x".repeat(20)), null, "20 Zeichen reichen");
assert.equal(checkMessageLength(`  ${"x".repeat(20)}  `), null, "Leerzeichen zählen nicht mit");
assert.equal(
  checkMessageLength(stripPrefill(`${dePrefill.prefix}${"x".repeat(19)}`, dePrefill.prefix)),
  "tooShort",
  "Vorspann zählt nicht zur Mindestlänge",
);
assert.equal(
  checkMessageLength(stripPrefill(`${dePrefill.prefix}${"x".repeat(20)}`, dePrefill.prefix)),
  null,
  "20 Zeichen nach dem Vorspann reichen",
);
assert.equal(
  checkMessageLength(stripPrefill(dePrefill.prefix, dePrefill.prefix)),
  "required",
  "Vorspann allein ist keine Nachricht",
);

console.log("ok: Preistext (ohne/mit Freigabe), Pilot-Links und Kontakt-Prefill geprüft");
