#!/usr/bin/env node
/**
 * Baut die eigenständige Zeronomy-Website (Cloudflare-Pages-Projekt `zeronomy`)
 * nach `out-zeronomy/`.
 *
 * Aufruf: node scripts/build-zeronomy.mjs
 *
 * Grundsätze:
 * - Single source: Zahlen (Agenten, Abteilungen, Ebenen), Firmen und Design
 *   kommen aus dem Hauptprojekt (`src/data/team-agents.ts`, `src/components/
 *   stage-data.ts`, `src/app/(stage)/stage.css`, `src/app/design-system.css`).
 *   Nichts davon wird hier dupliziert.
 * - HTML baut `zeronomy/render.mjs`; diese Datei liest die Daten, füllt die
 *   Inhalte und schreibt die Dateien.
 * - Kontakt: dieselbe Pages Function wie bei mohr-more.biz. Kopiert werden nur
 *   `kontakt.ts`, `_mail.ts` und `_archive.ts`; die Middleware wird für
 *   zeronomy.tech erzeugt (www → Apex).
 * - Seiten: DE unter /, EN unter /en; Rechtstexte unter /impressum und
 *   /datenschutz (EN: /en/legal und /en/privacy); dazu 404.html.
 * - Keine Preise, keine Kundenstimmen, keine erfundenen Kennzahlen.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import deContent from "../zeronomy/content.de.mjs";
import enContent from "../zeronomy/content.en.mjs";
import {
  SITE,
  ROUTES,
  absoluteUrl,
  stripTags,
  renderHome,
  renderShell,
  renderLegal,
  renderNotFound,
} from "../zeronomy/render.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out-zeronomy");
const LAST_MOD = "2026-12-31";

// ---------------------------------------------------------------------------
// 1) Daten aus dem Hauptprojekt lesen (Single Source)
// ---------------------------------------------------------------------------
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const teamSrc = read("src/data/team-agents.ts");
const agents = (teamSrc.match(/\bslug:\s*"/g) ?? []).length;

// Abteilungen nach Namen gruppieren, nicht nach id: "Technologie & Engineering"
// und "Prototyping" teilen sich die id "engineering" (wie in stage-data.ts).
const deptsByKey = new Map();
for (const match of teamSrc.matchAll(
  /dept:\s*\{\s*id:\s*"([^"]+)",\s*de:\s*"([^"]+)",\s*en:\s*"([^"]+)",\s*emoji:\s*"([^"]*)"\s*\}/g,
)) {
  const [, id, de, en, emoji] = match;
  const key = `${id}|${de}|${en}`;
  const dept = deptsByKey.get(key) ?? { id, de, en, emoji, count: 0 };
  dept.count += 1;
  deptsByKey.set(key, dept);
}
const departments = [...deptsByKey.values()].sort(
  (a, b) => b.count - a.count || a.de.localeCompare(b.de, "de"),
);

const levelMap = new Map();
for (const match of teamSrc.matchAll(
  /level:\s*(\d+),\s*levelLabel:\s*\{\s*de:\s*"([^"]+)",\s*en:\s*"([^"]+)"\s*\}/g,
)) {
  if (!levelMap.has(Number(match[1]))) levelMap.set(Number(match[1]), { de: match[2], en: match[3] });
}
const levels = [...levelMap.entries()]
  .sort((a, b) => a[0] - b[0])
  .map(([level, label]) => ({
    level,
    de: label.de.replace(/^(Ebene|Level)\s*\d+\s*·\s*/, ""),
    en: label.en.replace(/^(Ebene|Level)\s*\d+\s*·\s*/, ""),
  }));

const stageDataSrc = read("src/components/stage-data.ts");
const firmsStart = stageDataSrc.indexOf("export const GROUP_FIRMS");
const firmsBlock = stageDataSrc.slice(firmsStart, stageDataSrc.indexOf("];", firmsStart));
const firms = [...firmsBlock.matchAll(
  /\{\s*name:\s*"([^"]+)",\s*field:\s*"([^"]+)",\s*fieldEn:\s*"([^"]+)",?\s*(?:url:\s*"([^"]+)")?\s*\}/g,
)].map((match) => ({
  name: match[1],
  field: match[2],
  fieldEn: match[3],
  url: match[4] ?? "",
}));

const securityDept =
  departments.find((dept) => dept.de === "IT-Sicherheit") ??
  departments.find((dept) => dept.en === "IT Security");

const countedAgents = departments.reduce((sum, dept) => sum + dept.count, 0);
if (agents < 1 || countedAgents !== agents || departments.length < 1 || levels.length < 1 || firms.length < 1) {
  throw new Error(
    `Zeronomy: Quelldaten unvollständig (agents=${agents}, counted=${countedAgents}, departments=${departments.length}, levels=${levels.length}, firms=${firms.length})`,
  );
}

// ---------------------------------------------------------------------------
// 2) Inhalte vorbereiten
// ---------------------------------------------------------------------------
const baseVars = {
  agents: String(agents),
  departments: String(departments.length),
  levels: String(levels.length),
  firms: String(firms.length),
  securityAgents: String(securityDept ? securityDept.count : 0),
  owners: "2",
};

function fill(value, vars) {
  if (typeof value === "string") {
    return value.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? vars[key] : match));
  }
  if (Array.isArray(value)) return value.map((item) => fill(item, vars));
  if (value && typeof value === "object") {
    const result = {};
    for (const [key, item] of Object.entries(value)) result[key] = fill(item, vars);
    return result;
  }
  return value;
}

const CONTENT = {
  de: fill(deContent, { ...baseVars, levelsList: levels.map((l) => l.de).join(" · ") }),
  en: fill(enContent, { ...baseVars, levelsList: levels.map((l) => l.en).join(" · ") }),
};

const OUTPUT_FILES = {
  home: { de: "index.html", en: "en/index.html" },
  impressum: { de: "impressum/index.html", en: "en/legal/index.html" },
  datenschutz: { de: "datenschutz/index.html", en: "en/privacy/index.html" },
};

// ---------------------------------------------------------------------------
// 3) Schreiben
// ---------------------------------------------------------------------------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const written = [];
function write(rel, content) {
  const target = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
  written.push(rel);
}

// Startseite DE + EN (mit WebSite- und FAQ-JSON-LD)
for (const lang of ["de", "en"]) {
  const c = CONTENT[lang];
  const meta = {
    title: c.meta.title,
    description: c.meta.description,
    canonical: absoluteUrl(ROUTES.home[lang]),
    altDe: absoluteUrl(ROUTES.home.de),
    altEn: absoluteUrl(ROUTES.home.en),
    extraHead: "",
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Zeronomy.tech",
      url: "https://zeronomy.tech/",
      inLanguage: ["de", "en"],
      description: c.meta.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.items.map((item) => ({
        "@type": "Question",
        name: stripTags(item.q),
        acceptedAnswer: { "@type": "Answer", text: stripTags(item.a) },
      })),
    },
  ];
  meta.extraHead = `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  write(
    OUTPUT_FILES.home[lang],
    renderShell(c, lang, "home", meta, renderHome(c, lang, departments, firms)),
  );
}

// Rechtstexte
for (const key of ["impressum", "datenschutz"]) {
  for (const lang of ["de", "en"]) {
    const c = CONTENT[lang];
    const l = c.legal[key];
    const meta = {
      title: l.metaTitle,
      description: l.metaDescription,
      canonical: absoluteUrl(ROUTES[key][lang]),
      altDe: absoluteUrl(ROUTES[key].de),
      altEn: absoluteUrl(ROUTES[key].en),
    };
    write(OUTPUT_FILES[key][lang], renderShell(c, lang, key, meta, renderLegal(c, lang, key)));
  }
}

// 404 (deutsch, noindex)
{
  const c = CONTENT.de;
  const meta = {
    title: c.notFound.metaTitle,
    description: c.notFound.text,
    canonical: absoluteUrl("/"),
    noindex: true,
  };
  write("404.html", renderShell(c, "de", "notfound", meta, renderNotFound(c)));
}

// Assets: Design aus dem Hauptprojekt + eigene Dateien
write("assets/base.css", read("zeronomy/base.css"));
write("assets/design-system.css", read("src/app/design-system.css"));
write("assets/stage.css", read("src/app/(stage)/stage.css"));
write("assets/zeronomy.css", read("zeronomy/zeronomy.css"));
write("assets/zeronomy.js", read("zeronomy/zeronomy.js"));
write("favicon.svg", read("zeronomy/favicon.svg"));

// Pages Functions: nur der Kontakt-Pfad + www→Apex-Middleware für zeronomy.tech
for (const file of ["kontakt.ts", "_mail.ts", "_archive.ts"]) {
  write(`functions/api/${file}`, read(`functions/api/${file}`));
}
const middleware = read("functions/_middleware.ts")
  .replaceAll("mohr-more.biz", "zeronomy.tech")
  .replaceAll("`mohr-more`", "`zeronomy`");
write("functions/_middleware.ts", middleware);

// Header, robots, sitemap
write(
  "_headers",
  [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "  X-Frame-Options: DENY",
    "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
    "",
  ].join("\n"),
);
write(
  "robots.txt",
  ["User-agent: *", "Allow: /", "", `Sitemap: ${SITE}/sitemap.xml`, ""].join("\n"),
);

const sitemapEntries = [];
for (const page of ["home", "impressum", "datenschutz"]) {
  for (const lang of ["de", "en"]) {
    sitemapEntries.push(
      [
        "  <url>",
        `    <loc>${absoluteUrl(ROUTES[page][lang])}</loc>`,
        `    <lastmod>${LAST_MOD}</lastmod>`,
        `    <xhtml:link rel="alternate" hreflang="de" href="${absoluteUrl(ROUTES[page].de)}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${absoluteUrl(ROUTES[page].en)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(ROUTES[page].de)}" />`,
        "  </url>",
      ].join("\n"),
    );
  }
}
write(
  "sitemap.xml",
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...sitemapEntries,
    "</urlset>",
    "",
  ].join("\n"),
);

// ---------------------------------------------------------------------------
// 4) Zusammenfassung
// ---------------------------------------------------------------------------
console.log("Zeronomy-Website gebaut:", path.relative(ROOT, OUT) + "/");
console.log(
  `  Quellen: ${agents} Agenten, ${departments.length} Abteilungen, ${levels.length} Ebenen, ${firms.length} Firmen, ${securityDept ? securityDept.count : 0} in der IT-Sicherheit`,
);
console.log(`  Dateien: ${written.length}`);
for (const rel of written.filter((item) => item.endsWith(".html") || item === "sitemap.xml")) {
  console.log(`  - ${rel}`);
}
