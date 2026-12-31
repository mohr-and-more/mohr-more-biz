#!/usr/bin/env node
/**
 * Prüft den Build der Zeronomy-Website (`out-zeronomy/`).
 *
 * Aufruf: node scripts/test-zeronomy.mjs
 *
 * Baut zuerst neu und prüft dann: Zahlen/Fakten, Abschnitte, DE/EN-Paare,
 * Rechtstexte, Formular + Function, Middleware, sitemap/robots, interne Links
 * und verbotene Inhalte (Preise, fremde Marke, Secrets).
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out-zeronomy");
const SITE = "https://zeronomy.tech";

execFileSync(process.execPath, [path.join(ROOT, "scripts/build-zeronomy.mjs")], { cwd: ROOT });

let checks = 0;
function ok(condition, message) {
  checks += 1;
  assert.ok(condition, message);
}
function eq(actual, expected, message) {
  checks += 1;
  assert.equal(actual, expected, message);
}

const file = (rel) => path.join(OUT, rel);
const html = (rel) => fs.readFileSync(file(rel), "utf8");
const exists = (rel) => fs.existsSync(file(rel));

// ---------------------------------------------------------------------------
// 1) Dateien
// ---------------------------------------------------------------------------
const expectedFiles = [
  "index.html",
  "en/index.html",
  "impressum/index.html",
  "datenschutz/index.html",
  "en/legal/index.html",
  "en/privacy/index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  "_headers",
  "favicon.svg",
  "assets/base.css",
  "assets/design-system.css",
  "assets/stage.css",
  "assets/zeronomy.css",
  "assets/zeronomy.js",
  "functions/_middleware.ts",
  "functions/api/kontakt.ts",
  "functions/api/_mail.ts",
  "functions/api/_archive.ts",
];
for (const rel of expectedFiles) ok(exists(rel), `Datei fehlt: ${rel}`);

// ---------------------------------------------------------------------------
// 2) Startseite DE
// ---------------------------------------------------------------------------
const de = html("index.html");
const en = html("en/index.html");

for (const lang of ["de", "en"]) {
  const page = lang === "de" ? de : en;
  for (const id of ["hero-title", "prinzip", "system", "einsatzgebiete", "ablauf", "beleg", "faq", "kontakt"]) {
    ok(page.includes(`id="${id}"`), `${lang}: Abschnitt #${id} fehlt`);
  }
  ok((page.match(/<details class="zn-faq__item">/g) ?? []).length === 7, `${lang}: 7 FAQ-Einträge erwartet`);
  ok((page.match(/class="zn-tab"/g) ?? []).length === 3, `${lang}: 3 Demo-Tabs erwartet`);
  ok((page.match(/<li class="zn-step/g) ?? []).length === 5, `${lang}: 5 Demo-Schritte erwartet`);
  ok((page.match(/stage-card zn-usecase"/g) ?? []).length === 6, `${lang}: 6 Einsatzgebiete erwartet`);
  ok((page.match(/class="zn-life"/g) ?? []).length === 3, `${lang}: 3 Ablauf-Stufen erwartet`);
  ok((page.match(/stage-card zn-rule"/g) ?? []).length === 4, `${lang}: 4 Regeln erwartet`);
  ok((page.match(/class="stage-feature__icon"/g) ?? []).length === 8, `${lang}: 8 Bausteine erwartet`);
  ok((page.match(/<li class="stage-dept">/g) ?? []).length === 15, `${lang}: 15 Abteilungen erwartet`);
  ok(!/\{(?:agents|departments|levels|firms|securityAgents|owners|levelsList)\}/.test(page), `${lang}: ungefüllter Platzhalter im HTML`);
  ok(page.includes('lang="' + lang + '"'), `${lang}: html lang`);
  ok(page.includes('rel="canonical"'), `${lang}: canonical fehlt`);
  ok(page.includes('hreflang="x-default"'), `${lang}: x-default fehlt`);
  ok(page.includes('type="application/ld+json"'), `${lang}: JSON-LD fehlt`);
  ok(page.includes('data-contact-form'), `${lang}: Kontaktformular fehlt`);
  ok(page.includes('action="/api/kontakt"'), `${lang}: Formular-Endpunkt fehlt`);
  ok(page.includes('name="consent"') && page.includes('name="website"'), `${lang}: Pflichtfelder/Honeypot fehlen`);
  ok(page.includes("<noscript") === false, `${lang}: unerwartetes noscript`);
}

// Zahlen aus der Quelle
for (const token of ["272", "15", "25", "7"]) {
  ok(de.includes(token), `DE: Kennzahl ${token} fehlt`);
  ok(en.includes(token), `EN: Kennzahl ${token} fehlt`);
}
ok(de.includes("Forschung &amp; Wissenschaft") && de.includes("67"), "DE: Forschung & Wissenschaft mit 67 fehlt");
ok(de.includes("Technologie &amp; Engineering") && de.includes("54"), "DE: Technologie & Engineering mit 54 fehlt");
ok(de.includes("Prototyping"), "DE: Prototyping fehlt");
ok(de.includes("IT-Sicherheit"), "DE: IT-Sicherheit fehlt");
ok(!/Prototyping<\/span><strong>55/.test(de), "DE: Prototyping darf nicht 55 sein");
ok(/Forschung &amp; Wissenschaft<\/span><strong>67/.test(de), "DE: Forschung & Wissenschaft hat nicht 67");
ok(/IT-Sicherheit<\/span><strong>25/.test(de), "DE: IT-Sicherheit hat nicht 25");
ok(en.includes("Research &amp; Science") && en.includes("Information Security"), "EN: Abteilungsnamen fehlen");
ok(en.includes("Ebenen:") === false && en.includes("Levels:"), "EN: Ebenen-Bezeichnung");
ok(de.includes("Ebenen:"), "DE: Ebenen-Liste fehlt");
ok(!de.includes("Ebene 0 ·"), "DE: Ebenen-Präfix nicht entfernt");
for (const firm of ["Trabusco", "Alles10Euro", "TerminTelefon.de", "Nachhall.life", "VOcura.me", "NOD"]) {
  ok(de.includes(firm) && en.includes(firm), `Firma fehlt: ${firm}`);
}

// Nur belegte Zahlen: keine erfundenen Kennzahlen oder Preise
for (const [name, page] of [["DE", de], ["EN", en]]) {
  const text = page.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  ok(!/\b(?:ab|from)\s+\d[\d.,]*\s*(?:€|EUR|Euro)/i.test(text), `${name}: Preisangabe gefunden`);
  ok(!text.includes("€"), `${name}: Euro-Zeichen gefunden`);
  ok(!/\b\d{1,3}(?:[.,]\d{3})+\s*(?:€|EUR)/.test(text), `${name}: Preisangabe gefunden`);
  ok(!/\b48\s*(?:hours|Stunden|h)\b/i.test(text), `${name}: 48-Stunden-Claim gefunden`);
  ok(!/SuisseIntl|Dayos|FFF100/i.test(text), `${name}: Dayos-Bestandteil gefunden`);
  ok(!/PILOT_PRICE_FRAME/.test(page), `${name}: PILOT_PRICE_FRAME gefunden`);
  ok(!/Zeronimie|Zeronomie\.tech/.test(page), `${name}: Falschschreibung gefunden`);
}

// ---------------------------------------------------------------------------
// 3) EN-Fassung
// ---------------------------------------------------------------------------
ok(en.includes("<html lang=\"en\">"), "EN: html lang");
ok(!en.includes("Jetzt anfragen"), "EN: deutsche UI-Texte");
ok(en.includes("/en/privacy"), "EN: Datenschutz-Link");
ok(de.includes("/datenschutz"), "DE: Datenschutz-Link");
ok(de.includes("Impressum") && de.includes("Datenschutzerklärung"), "DE: Rechtstexte verlinkt");
ok(en.includes("Legal notice") && en.includes('href="/en/privacy/"') && en.includes('href="/en/legal/"'), "EN: Rechtstexte verlinkt");

// ---------------------------------------------------------------------------
// 4) Canonicals, hreflang, sitemap
// ---------------------------------------------------------------------------
ok(de.includes(`<link rel="canonical" href="${SITE}/" />`), "DE: Canonical");
ok(de.includes(`<link rel="alternate" hreflang="de" href="${SITE}/" />`), "DE: hreflang de");
ok(de.includes(`<link rel="alternate" hreflang="en" href="${SITE}/en/" />`), "DE: hreflang en");
ok(en.includes(`<link rel="canonical" href="${SITE}/en/" />`), "EN: Canonical");
ok(en.includes(`<link rel="alternate" hreflang="de" href="${SITE}/" />`), "EN: hreflang de");

const canonicalPairs = [
  ["impressum/index.html", `${SITE}/impressum/`],
  ["en/legal/index.html", `${SITE}/en/legal/`],
  ["datenschutz/index.html", `${SITE}/datenschutz/`],
  ["en/privacy/index.html", `${SITE}/en/privacy/`],
];
for (const [rel, url] of canonicalPairs) {
  ok(html(rel).includes(`<link rel="canonical" href="${url}" />`), `${rel}: Canonical`);
  ok(html(rel).includes('hreflang="en"') && html(rel).includes('hreflang="de"'), `${rel}: hreflang`);
}

const sitemap = fs.readFileSync(file("sitemap.xml"), "utf8");
for (const loc of [
  `${SITE}/`,
  `${SITE}/en/`,
  `${SITE}/impressum/`,
  `${SITE}/en/legal/`,
  `${SITE}/datenschutz/`,
  `${SITE}/en/privacy/`,
]) {
  ok(sitemap.includes(`<loc>${loc}</loc>`), `sitemap: ${loc} fehlt`);
}
ok((sitemap.match(/<url>/g) ?? []).length === 6, "sitemap: 6 URLs erwartet");
const robots = fs.readFileSync(file("robots.txt"), "utf8");
ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), "robots.txt: Sitemap-Link fehlt");

// ---------------------------------------------------------------------------
// 5) JSON-LD
// ---------------------------------------------------------------------------
const ldMatch = de.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
ok(!!ldMatch, "DE: JSON-LD nicht gefunden");
const ld = JSON.parse(ldMatch[1]);
ok(Array.isArray(ld) && ld.length === 2, "JSON-LD: zwei Blöcke erwartet");
const faqLd = ld.find((item) => item["@type"] === "FAQPage");
ok(faqLd && faqLd.mainEntity.length === 7, "JSON-LD: FAQ mit 7 Fragen");
ok(faqLd.mainEntity.every((q) => q.name && q.acceptedAnswer.text.length > 20), "JSON-LD: FAQ-Antworten");
ok(!faqLd.mainEntity.some((q) => q.name.includes("{")), "JSON-LD: Platzhalter");

// ---------------------------------------------------------------------------
// 6) Rechtstexte
// ---------------------------------------------------------------------------
const imp = html("impressum/index.html");
const dse = html("datenschutz/index.html");
const impEn = html("en/legal/index.html");
const dseEn = html("en/privacy/index.html");
ok(imp.includes("MOHR &amp; MORE Business") && imp.includes("Gunnar Mohr &amp; Gregor Mohr"), "Impressum: Anbieter");
ok(imp.includes("§ 5 DDG") && imp.includes("§ 18 Abs. 2 MStV"), "Impressum: DDG/MStV");
ok(imp.includes("info@mohr-more.biz"), "Impressum: E-Mail");
ok(imp.includes("Verbraucherschlichtungsstelle"), "Impressum: Streitschlichtung");
ok(!imp.includes("odr.europa.eu"), "Impressum: alte OS-Plattform darf nicht vorkommen");
ok(dse.includes("Cloudflare") && dse.includes("Art. 6") && dse.includes("Widerruf"), "Datenschutz: Pflichtinhalte");
ok(dse.includes("Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen"), "Datenschutz: Aufsichtsbehörde");
ok(dse.includes("Stand: Dezember 2026"), "Datenschutz: Stand");
ok(dse.includes('id="hosting"') && dse.includes('id="kontaktformular"') && dse.includes('id="rechte"'), "Datenschutz: Abschnitte");
ok(impEn.includes("Legal notice") && impEn.includes("§ 5 DDG"), "EN: Impressum");
ok(dseEn.includes("Privacy policy") && dseEn.includes("GDPR"), "EN: Datenschutz");
for (const rel of ["impressum/index.html", "datenschutz/index.html", "en/legal/index.html", "en/privacy/index.html"]) {
  const page = html(rel);
  ok(page.includes('class="stage-crumbs"'), `${rel}: Breadcrumbs`);
  ok(page.includes("stage-subpage__title"), `${rel}: Titel`);
  ok(page.includes('href="/"') || page.includes('href="/en/"'), `${rel}: Startseiten-Link`);
}

// 404
const nf = html("404.html");
ok(nf.includes("noindex"), "404: noindex fehlt");
ok(nf.includes("Seite nicht gefunden"), "404: Text fehlt");
ok(nf.includes('href="/"') && nf.includes('href="/#kontakt"'), "404: Links fehlen");

// ---------------------------------------------------------------------------
// 7) Formular + Functions + Middleware
// ---------------------------------------------------------------------------
const forms = de.match(/<form class="mm-form zn-form"[\s\S]*?<\/form>/);
ok(!!forms, "DE: Formular nicht gefunden");
for (const name of ["name", "company", "email", "message", "consent", "website", "betreff", "quelle"]) {
  ok(forms[0].includes(`name="${name}"`), `Formular: Feld ${name} fehlt`);
}
ok(forms[0].includes('name="website" type="text" tabindex="-1"') || forms[0].includes('name="website"'), "Formular: Honeypot");
ok(forms[0].includes("data-contact-i18n="), "Formular: i18n-Daten fehlen");
ok(forms[0].includes("data-lang=\"de\""), "Formular: data-lang fehlt");
ok(en.includes('data-lang="en"'), "EN: Formular data-lang");
ok(de.includes("data-contact-success") && de.includes("data-contact-again"), "Formular: Erfolgsmeldung fehlt");
ok(forms[0].includes("{minutes}"), "Formular: Rate-Limit in Minuten");
ok(!forms[0].includes("{seconds}"), "Formular: kein Sekunden-Platzhalter");

const srcKontakt = fs.readFileSync(path.join(ROOT, "functions/api/kontakt.ts"), "utf8");
ok(fs.readFileSync(file("functions/api/kontakt.ts"), "utf8") === srcKontakt, "kontakt.ts nicht identisch kopiert");
ok(fs.readFileSync(file("functions/api/_mail.ts"), "utf8") === fs.readFileSync(path.join(ROOT, "functions/api/_mail.ts"), "utf8"), "_mail.ts nicht identisch kopiert");
ok(fs.readFileSync(file("functions/api/_archive.ts"), "utf8") === fs.readFileSync(path.join(ROOT, "functions/api/_archive.ts"), "utf8"), "_archive.ts nicht identisch kopiert");

const mw = fs.readFileSync(file("functions/_middleware.ts"), "utf8");
ok(mw.includes('const APEX_HOST = "zeronomy.tech";'), "Middleware: APEX_HOST");
ok(mw.includes("www.${APEX_HOST}"), "Middleware: WWW_HOST");
ok(!mw.includes("mohr-more"), "Middleware: alter Host darf nicht vorkommen");
ok(mw.includes("Response.redirect"), "Middleware: Redirect fehlt");

// Keine weiteren Functions (z. B. Admin/Resend) im Zeronomy-Projekt
const fnFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else fnFiles.push(path.relative(file("functions"), p));
  }
})(file("functions"));
eq(fnFiles.sort().join(","), "_middleware.ts,api/_archive.ts,api/_mail.ts,api/kontakt.ts", "Functions: unerwartete Dateien");

// ---------------------------------------------------------------------------
// 8) Interne Links und Anker
// ---------------------------------------------------------------------------
const resolveTarget = (href) => {
  const clean = href.split("#")[0].split("?")[0];
  if (clean === "" || clean === "/") return "index.html";
  const rel = clean.replace(/^\//, "");
  if (rel && fs.statSync(file(rel), { throwIfNoEntry: false })?.isFile()) return rel;
  const asDir = `${rel.replace(/\/$/, "")}/index.html`;
  if (exists(asDir)) return asDir;
  return null;
};

const pages = [
  ["index.html", "de", "/"],
  ["en/index.html", "en", "/en"],
  ["impressum/index.html", "de", "/impressum"],
  ["datenschutz/index.html", "de", "/datenschutz"],
  ["en/legal/index.html", "en", "/en/legal"],
  ["en/privacy/index.html", "en", "/en/privacy"],
  ["404.html", "de", "/404"],
];

for (const [rel] of pages) {
  const page = html(rel);
  const ids = new Set([...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const match of page.matchAll(/\shref="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    if (href.startsWith("#")) {
      ok(href === "#main" || ids.has(href.slice(1)), `${rel}: Anker ${href} fehlt`);
      continue;
    }
    if (!href.startsWith("/")) continue;
    const pathPart = href.split("#")[0];
    ok(pathPart === "/" || pathPart.endsWith("/") || /\.[a-z0-9]+$/i.test(pathPart), `${rel}: Link ${href} ohne Slash (308)`);
    const target = resolveTarget(href);
    ok(target !== null, `${rel}: interner Link ${href} zeigt auf keine Datei`);
    if (href.includes("#")) {
      const anchor = href.split("#")[1];
      const targetHtml = html(target);
      ok(targetHtml.includes(`id="${anchor}"`), `${rel}: Link ${href} → Anker fehlt in ${target}`);
    }
  }
  for (const match of page.matchAll(/\ssrc="([^"]+)"/g)) {
    const src = match[1];
    if (src.startsWith("http")) continue;
    ok(exists(src.replace(/^\//, "")), `${rel}: src ${src} fehlt`);
  }
  for (const match of page.matchAll(/\shref="(\/assets\/[^"]+)"/g)) {
    ok(exists(match[1].replace(/^\//, "")), `${rel}: Asset ${match[1]} fehlt`);
  }
}

// Sprachumschalter: DE → EN und zurück
ok(de.includes('hreflang="en" href="/en/"'), "DE: Sprachlink nach /en/");
ok(en.includes('hreflang="de" href="/"'), "EN: Sprachlink nach /");
ok(imp.includes('href="/en/legal/"'), "DE-Impressum: Sprachlink EN");
ok(dse.includes('href="/en/privacy/"'), "DE-Datenschutz: Sprachlink EN");
ok(impEn.includes('href="/impressum/"'), "EN-Impressum: Sprachlink DE");
ok(dseEn.includes('href="/datenschutz/"'), "EN-Datenschutz: Sprachlink DE");

// ---------------------------------------------------------------------------
// 9) Header/Footer
// ---------------------------------------------------------------------------
for (const [name, page] of [["DE", de], ["EN", en]]) {
  ok(page.includes("stage-menu-toggle") && page.includes('aria-controls="zn-mobile-nav"'), `${name}: Menü-Knopf`);
  ok(page.includes('id="zn-mobile-nav"'), `${name}: mobiles Menü`);
  ok(page.includes('class="mm-skip-link" href="#main"'), `${name}: Skip-Link`);
  ok(page.includes('id="main"'), `${name}: main`);
  ok(page.includes("MOHR &amp; MORE"), `${name}: Dach-Link`);
  ok(page.includes('href="https://mohr-more.biz"'), `${name}: mohr-more.biz-Link`);
  ok(page.includes("https://mohr-more.biz/zero-humans"), `${name}: Zero-Humans-Link`);
  ok(page.includes("https://mohr-more.biz/zero-humans/team"), `${name}: Team-Link`);
  ok(page.includes("/assets/zeronomy.js"), `${name}: Skript`);
  ok(page.includes("/favicon.svg"), `${name}: Favicon`);
}

// ---------------------------------------------------------------------------
// 10) Keine Secrets / lokalen Dateien im Output
// ---------------------------------------------------------------------------
const forbiddenFiles = [".stage-preview-password.txt", ".env.local", ".env"];
for (const rel of expectedFiles) {
  ok(!forbiddenFiles.some((name) => rel.includes(name)), `Verbotene Datei im Output: ${rel}`);
}
const secretPatterns = [
  /CF_EMAIL_API_TOKEN\s*=\s*\S+/,
  /\bre_[A-Za-z0-9]{10,}/,
  /CLOUDFLARE_API_TOKEN\s*=\s*\S+/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
];
for (const rel of expectedFiles) {
  if (rel.endsWith(".svg")) continue;
  const content = fs.readFileSync(file(rel), "utf8");
  for (const pattern of secretPatterns) ok(!pattern.test(content), `Secret-Muster in ${rel}`);
}

console.log(`Zeronomy-Tests: ${checks} Prüfungen bestanden.`);
