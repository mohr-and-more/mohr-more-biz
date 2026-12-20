/**
 * Prüft den statischen Export (Default: out/) darauf, dass keine internen
 * Film-Drehbücher, KI-Prompts oder leeren Video-Slots veröffentlicht sind,
 * die Startseite keine Personennamen zeigt und die Kunden-Einsatzgebiete
 * sowie /ueber-uns vollständig sind.
 *
 *   NEXT_STATIC_EXPORT=1 npx next build && node scripts/test-stage-content.mjs
 */
import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve(process.argv[2] ?? "out");
const TEXT_EXT = new Set([".html", ".txt", ".js", ".json", ".css", ".xml"]);
const FORBIDDEN = [
  "Prompt (Video-KI)",
  "Drehbuch",
  "Clip folgt",
  "Video-Slot",
  "one consistent look across all eight clips",
  ".stage-video",
  ".stage-script",
];

async function* walk(current) {
  for (const entry of await readdir(current, { withFileTypes: true })) {
    const full = path.join(current, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let files = 0;
const hits = [];
const oldSpelling = [];
let stageHtml = "";

try {
  for await (const file of walk(dir)) {
    if (!TEXT_EXT.has(path.extname(file))) continue;
    files += 1;
    const text = await readFile(file, "utf8");
    if (file === path.join(dir, "index.html")) stageHtml = text;
    for (const marker of FORBIDDEN) {
      if (text.includes(marker)) hits.push(`${path.relative(dir, file)}: ${marker}`);
    }
    if (/zeronomie/i.test(text)) oldSpelling.push(path.relative(dir, file));
  }
} catch (error) {
  assert.fail(
    `Export nicht lesbar (${dir}): ${error.message}. Erst NEXT_STATIC_EXPORT=1 npx next build ausführen.`,
  );
}

assert.ok(files > 0, "kein Export gefunden — erst NEXT_STATIC_EXPORT=1 npx next build laufen lassen");
assert.deepEqual(hits, [], "interne Film-Inhalte im öffentlichen Export");
assert.deepEqual(oldSpelling, [], "alte Schreibweise Zeronomie im Export (richtig: Zeronomy)");

// OG-Bild: echte PNG-/WebP-Dateien; die Meta-Tags zeigen auf die WebP-Variante.
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const [ogPng, ogWebp] = await Promise.all([
  readFile(path.join(dir, "og-image.png")).catch(() => Buffer.alloc(0)),
  readFile(path.join(dir, "og-image.webp")).catch(() => Buffer.alloc(0)),
]);
assert.ok(ogPng.subarray(0, 8).equals(pngSignature), "og-image.png ist kein echtes PNG");
assert.ok(
  ogWebp.subarray(0, 4).toString("latin1") === "RIFF" &&
    ogWebp.subarray(8, 12).toString("latin1") === "WEBP",
  "og-image.webp ist kein echtes WebP",
);
for (const meta of [
  '<meta property="og:image" content="https://mohr-more.biz/og-image.webp"/>',
  '<meta property="og:image:width" content="1200"/>',
  '<meta property="og:image:height" content="630"/>',
  '<meta name="twitter:image" content="https://mohr-more.biz/og-image.webp"/>',
]) {
  assert.ok(stageHtml.includes(meta), `Startseite: Meta-Tag für das OG-Bild fehlt: ${meta}`);
}

assert.ok(stageHtml.includes("Einsatzgebiete."), "Startseite index.html fehlt im Export");
assert.ok(stageHtml.includes("Trabusco"), "Firmenliste fehlt im Export");
assert.ok(stageHtml.includes("ohne Menschen"), "Autonomie-Beleg fehlt auf der Startseite");

// Die Startseite nennt keine Personen; Namen und Firmen-Details stehen auf /ueber-uns.
for (const marker of ["Gregor Mohr", "Gunnar Mohr", "Unternehmerduo"]) {
  assert.ok(!stageHtml.includes(marker), `Startseite nennt Personen zu prominent: ${marker}`);
}
assert.ok(!stageHtml.includes(">Heute<"), "Firmen-Detailkarten gehören auf /ueber-uns");

// Positionierung: MOHR & MORE ist die Gruppe, nicht die Zero Human Company.
// Der Hero nennt weder die Zero Human Company noch Zeronomy; beides kommt
// erst im Abschnitt "Die Gruppe" als Brücke.
const heroHtml = stageHtml.match(/<section[^>]*class="stage-hero"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";
assert.ok(heroHtml.length > 0, "Hero der Startseite fehlt im Export");
for (const marker of ["Zero Human", "Zero-Human", "Zeronomy"]) {
  assert.ok(!heroHtml.includes(marker), `Hero nennt die Zero Human Company zu früh: ${marker}`);
}
assert.ok(
  !/MOHR &amp; MORE ist (?:die|eine) Zero[-\s]Human/i.test(stageHtml),
  "Startseite behauptet, MOHR & MORE sei die Zero Human Company",
);
assert.ok(stageHtml.includes("EIGENE FIRMEN · EIN SYSTEM"), "Kopfzeile nennt nicht die Gruppe");
assert.ok(!stageHtml.includes(">ZERO HUMAN COMPANY<"), "Kopfzeile behauptet noch Zero Human Company");
const groupHtml = stageHtml.match(/<section[^>]*id="gruppe"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";
assert.ok(groupHtml.length > 0, "Abschnitt Die Gruppe fehlt im Export");
for (const marker of ["Zero Human Company", "Zeronomy.tech", "https://zeronomy.tech", "Zero Economy"]) {
  assert.ok(groupHtml.includes(marker), `Brücke zur Zero Human Company fehlt im Abschnitt Die Gruppe: ${marker}`);
}

// Konkrete Kunden-Einsatzgebiete auf der Startseite.
for (const marker of [
  "Leadgenerierung",
  "Social Media",
  "Kundensupport",
  "Buchhaltung",
  "Telefonie",
  "Recruiting",
]) {
  assert.ok(stageHtml.includes(marker), `Kunden-Einsatzgebiet fehlt im Export: ${marker}`);
}
assert.ok(
  (stageHtml.match(/Der Mensch/g) ?? []).length >= 6,
  "Use-Case-Karten ohne Abschnitt 'Der Mensch'",
);
for (const anchor of ["einsatzgebiete", "gruppe", "system", "kontrolle"]) {
  assert.ok(stageHtml.includes(`id="${anchor}"`), `Anker fehlt auf der Startseite: #${anchor}`);
}

// Pilotangebot auf der Startseite: Block im Ablauf, CTA mit Formular-Betreff.
assert.ok(stageHtml.includes('id="pilot"'), "Pilot-Anker fehlt auf der Startseite");
assert.ok(
  stageHtml.includes("Ein Prozess. Acht Wochen. Fester Preis."),
  "Pilot-Block fehlt auf der Startseite",
);
assert.ok(stageHtml.includes("Pilot anfragen"), "Pilot-CTA fehlt auf der Startseite");
assert.ok(
  stageHtml.includes("Festpreis nach dem Erstgespräch"),
  "Pilot-Preistext (ohne Zahlen) fehlt auf der Startseite",
);
assert.ok(stageHtml.includes("betreff=Pilot"), "Pilot-Link mit Betreff fehlt auf der Startseite");
assert.ok(
  stageHtml.includes("quelle=%2F%23pilot"),
  "Pilot-Link ohne Quelle auf der Startseite",
);

// Auch die Zero-Humans-Seite nennt keine Personennamen mehr.
const zeroHtml = await readFile(path.join(dir, "zero-humans.html"), "utf8").catch(() => "");
assert.ok(zeroHtml.length > 0, "zero-humans.html fehlt im Export");
for (const marker of ["Gregor Mohr", "Gunnar Mohr", "Unternehmerduo"]) {
  assert.ok(!zeroHtml.includes(marker), `Zero-Humans-Seite nennt Personen: ${marker}`);
}
assert.ok(
  !/MOHR &amp; MORE ist (?:die|eine) Zero[-\s]Human/i.test(zeroHtml),
  "Zero-Humans-Seite behauptet, MOHR & MORE sei die Zero Human Company",
);
for (const marker of ["Zero Economy", "Zeronomy.tech", "https://zeronomy.tech"]) {
  assert.ok(zeroHtml.includes(marker), `Zero-Humans-Seite führt nicht zu Zeronomy.tech: ${marker}`);
}

// Unterseite /ueber-uns: Personen und eigene Firmen im Detail.
const aboutHtml = await readFile(path.join(dir, "ueber-uns.html"), "utf8").catch(() => "");
assert.ok(aboutHtml.length > 0, "ueber-uns.html fehlt im Export");
for (const marker of ["Gregor Mohr", "Gunnar Mohr", "Trabusco", "Alles10Euro", ">Heute<", "in Entwicklung", "Zeronomy.tech"]) {
  assert.ok(aboutHtml.includes(marker), `Über-uns-Seite fehlt Inhalt: ${marker}`);
}
assert.ok(aboutHtml.includes("Verantwortung"), "Personen-Karten ohne Verantwortungsbereiche");
assert.ok(
  !aboutHtml.includes("noindex"),
  "Über-uns-Seite darf live nicht mehr noindex sein",
);
assert.ok(
  aboutHtml.includes("https://mohr-more.biz/ueber-uns"),
  "Über-uns-Seite ohne Canonical",
);

// Unterseite /kontakt: Pilot als dritter Weg und kompakt in der Formularspalte.
const contactHtml = await readFile(path.join(dir, "kontakt.html"), "utf8").catch(() => "");
assert.ok(contactHtml.length > 0, "kontakt.html fehlt im Export");
for (const marker of [
  'id="pilot"',
  "Pilot anfragen",
  "Umfang",
  "Entscheidung",
  "Festpreis nach dem Erstgespräch",
  "betreff=Pilot",
  "quelle=%2Fkontakt%23pilot",
]) {
  assert.ok(contactHtml.includes(marker), `Kontaktseite fehlt Pilot-Inhalt: ${marker}`);
}
assert.ok(
  !contactHtml.includes("noindex"),
  "Kontaktseite darf live nicht mehr noindex sein",
);
assert.ok(
  contactHtml.includes("https://mohr-more.biz/kontakt"),
  "Kontaktseite ohne Canonical",
);

// Preisschutz: Solange PILOT_PRICE_FRAME in src/components/pilot-offer.ts null ist,
// darf im Pilot-Block keine Preisangabe stehen. Gezielt den Block prüfen, damit
// Ziffernfolgen in Skripten oder Hashes nicht fälschlich anschlagen. Nach
// bestätigter Kalkulation Werte eintragen und diese Prüfung umstellen.
function pilotBlock(html, name) {
  const match = html.match(/<article[^>]*\bid="pilot"[^>]*>[\s\S]*?<\/article>/);
  assert.ok(match, `${name}: Pilot-Block fehlt im Export`);
  return match[0];
}
for (const [name, html] of [["index.html", stageHtml], ["kontakt.html", contactHtml]]) {
  const block = pilotBlock(html, name);
  assert.equal(
    (html.match(/\bid="pilot"/g) ?? []).length,
    1,
    `${name}: id="pilot" muss genau einmal vorkommen`,
  );
  assert.ok(
    !/\d\s*(?:€|EUR)|(?:€|EUR)\s*\d/.test(block),
    `${name}: Preisangabe mit Währung ohne Freigabe im Pilot-Block`,
  );
  for (const marker of ["6.900", "9.900", "1.900", "6900", "9900", "1900"]) {
    assert.ok(!block.includes(marker), `${name}: Preisangabe ohne Freigabe im Pilot-Block: ${marker}`);
  }
}

// Interne Links der neuen Seiten müssen im Export auflösbar sein;
// die alten /stage-Pfade dürfen live nicht mehr verlinkt werden.
for (const [name, html] of [
  ["index.html", stageHtml],
  ["zero-humans.html", zeroHtml],
  ["ueber-uns.html", aboutHtml],
  ["kontakt.html", contactHtml],
]) {
  assert.ok(!html.includes('href="/stage'), `${name}: verlinkt noch auf /stage`);
  const hrefs = new Set([...html.matchAll(/href="(\/[^"#]*)"/g)].map((match) => match[1]));
  for (const href of hrefs) {
    const clean = href.split("?")[0].replace(/\/$/, "");
    const rel = clean.replace(/^\//, "");
    const candidates = [
      path.join(dir, "index.html"),
      path.join(dir, `${rel}.html`),
      path.join(dir, rel, "index.html"),
      path.join(dir, rel),
    ];
    let found = false;
    for (const candidate of candidates) {
      const info = await stat(candidate).catch(() => null);
      if (info?.isFile()) found = true;
    }
    assert.ok(found, `${name}: interner Link ohne Ziel im Export: ${href}`);
  }
}

console.log(
  `ok: ${files} Textdateien geprüft, keine internen Film-Inhalte im Export; Startseite ohne Personennamen und ohne Zero Human Company im Hero, Brücke zu Zeronomy.tech vorhanden, Über-uns-Seite vollständig, Pilot eingebunden ohne Preise`,
);
