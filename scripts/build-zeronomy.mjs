#!/usr/bin/env node
/**
 * Zeronomy.tech — statischer Build für Cloudflare Pages.
 *
 * Aufruf (Repo-Wurzel):  node scripts/build-zeronomy.mjs
 * Ausgabe:               out-zeronomy/
 *
 * Quellen:
 *   zeronomy/content.site.mjs      Rahmen, Navigation, Footer, Konsole, Formular, Recht
 *   zeronomy/content.pages.mjs     Startseite, Paperclip, Einsatzgebiete
 *   zeronomy/content.company.mjs   Preise, Sicherheit, Integrationen, Über uns, Agenten
 *   zeronomy/render.mjs            HTML-Renderer
 *   zeronomy/site.css|site.js      Assets (werden unverändert kopiert)
 *   src/data/team-agents.ts        Agentenverzeichnis (Fakten: Anzahl, Abteilungen, Ebenen)
 *   functions/                     Pages Functions (Kontakt-API, Middleware)
 *
 * Es werden keine Zahlen erfunden: Alle Agentenzahlen kommen aus team-agents.ts,
 * alle Preise stehen als „Auf Anfrage“ in den Inhalten.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as R from "../zeronomy/render.mjs";
import siteSource from "../zeronomy/content.site.mjs";
import pagesSource from "../zeronomy/content.pages.mjs";
import companySource from "../zeronomy/content.company.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "out-zeronomy");
const SITE = "https://zeronomy.tech";
const LAST_MODIFIED = new Date().toISOString().slice(0, 10);
const LANGS = ["de", "en"];

// ---------------------------------------------------------------------------
// 1. Agentendaten aus team-agents.ts lesen und auswerten
// ---------------------------------------------------------------------------
async function loadAgents() {
  const file = path.join(ROOT, "src", "data", "team-agents.ts");
  const source = await readFile(file, "utf8");
  const start = source.indexOf("= [");
  const end = source.lastIndexOf("];");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("team-agents.ts: Agenten-Array nicht gefunden.");
  }
  const literal = source.slice(start + 2, end + 1);
  // Die Datei enthält ein reines Objekt-Array (JS-kompatibel); kein TS-Code im Array.
  const raw = new Function(`"use strict"; return (${literal});`)();
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error("team-agents.ts: Agenten-Array ist leer.");
  }
  return raw;
}

function monogram(name) {
  const parts = String(name)
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "–";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function buildData(raw) {
  const deptMap = new Map();
  const levelMap = new Map();
  const statuses = new Set(["active", "idle", "running", "error"]);

  for (const agent of raw) {
    if (!agent || !agent.name || !agent.dept || typeof agent.level !== "number") {
      throw new Error("team-agents.ts: Eintrag ohne name/dept/level.");
    }
    const id = String(agent.dept.id);
    if (!deptMap.has(id)) {
      deptMap.set(id, {
        key: id,
        de: String(agent.dept.de),
        en: String(agent.dept.en),
        count: 0,
      });
    }
    deptMap.get(id).count += 1;

    if (!levelMap.has(agent.level)) {
      levelMap.set(agent.level, {
        level: agent.level,
        de: String(agent.levelLabel?.de ?? `Ebene ${agent.level}`),
        en: String(agent.levelLabel?.en ?? `Level ${agent.level}`),
      });
    }
  }

  const departments = [...deptMap.values()].sort(
    (a, b) => b.count - a.count || a.de.localeCompare(b.de, "de")
  );
  const levels = [...levelMap.values()].sort((a, b) => a.level - b.level);
  const securityDept = departments.find((d) => d.key === "security");

  const counts = {
    agents: raw.length,
    departments: departments.length,
    levels: levels.length,
    securityAgents: securityDept ? securityDept.count : 0,
  };

  // Englische Titel nur dort, wo der Quelltext einen deutschen Satz als Titel führt.
  const titleEnOverrides = {
    ying: "CEO assistance for innovation, creativity and speed",
    yang: "CEO assistance for safety, quality and robustness",
  };

  const agents = raw.map((agent) => {
    const id = String(agent.dept.id);
    const dept = deptMap.get(id);
    const title = String(agent.title ?? "");
    return {
      name: String(agent.name),
      title,
      titleEn: titleEnOverrides[String(agent.slug ?? "")] ?? title,
      status: statuses.has(agent.status) ? agent.status : "idle",
      level: agent.level,
      levelLabelDe: String(agent.levelLabel?.de ?? `Ebene ${agent.level}`),
      levelLabelEn: String(agent.levelLabel?.en ?? `Level ${agent.level}`),
      descDe: String(agent.desc?.de ?? ""),
      descEn: String(agent.desc?.en ?? ""),
      deptKey: id,
      deptDe: dept.de,
      deptEn: dept.en,
      monogram: monogram(agent.name),
    };
  });

  return { counts, departments, levels, agents };
}

// ---------------------------------------------------------------------------
// 2. Lokalisierung (de/en-Paare) und Platzhalter
// ---------------------------------------------------------------------------
function isPair(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return (
    keys.length === 2 &&
    keys.includes("de") &&
    keys.includes("en") &&
    typeof value.de === "string" &&
    typeof value.en === "string"
  );
}

function makeLocalizer(counts) {
  const fill = (text) =>
    String(text).replace(/\{(agents|departments|levels|securityAgents)\}/g, (_, key) =>
      String(counts[key])
    );

  const localize = (value, lang) => {
    if (typeof value === "string") return fill(value);
    if (Array.isArray(value)) return value.map((item) => localize(item, lang));
    if (value && typeof value === "object") {
      if (isPair(value)) return fill(value[lang]);
      const out = {};
      for (const key of Object.keys(value)) out[key] = localize(value[key], lang);
      return out;
    }
    return value;
  };

  return localize;
}

// ---------------------------------------------------------------------------
// 3. Strukturierte Daten (JSON-LD)
// ---------------------------------------------------------------------------
function buildJsonLd(lang, description, faqItems, includeWebsite) {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Zeronomy.tech",
      url: `${SITE}/`,
      email: "info@mohr-more.biz",
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: lang === "de" ? "Köln" : "Cologne",
        addressCountry: "DE",
      },
    },
  ];
  if (includeWebsite) {
    graph.push({
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Zeronomy.tech",
      inLanguage: lang,
      publisher: { "@id": `${SITE}/#organization` },
    });
  }
  if (faqItems && faqItems.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: R.stripTags(item.q),
        acceptedAnswer: { "@type": "Answer", text: R.stripTags(item.a) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ---------------------------------------------------------------------------
// 4. Seiten bauen
// ---------------------------------------------------------------------------
const routeKeys = R.PAGE_KEYS;

function buildPageMeta(lang, key, { title, description, faq = [], website = false }, organizationText) {
  if (typeof title !== "string" || !title.trim()) {
    throw new Error(`Meta-Titel fehlt: ${key}/${lang}`);
  }
  if (typeof description !== "string" || !description.trim()) {
    throw new Error(`Meta-Beschreibung fehlt: ${key}/${lang}`);
  }
  const routes = R.PAGE_ROUTES[key];
  return {
    title,
    description,
    canonical: SITE + routes[lang],
    altDe: SITE + routes.de,
    altEn: SITE + routes.en,
    jsonLd: buildJsonLd(lang, organizationText, faq, website),
  };
}

async function main() {
  const rawAgents = await loadAgents();
  const data = buildData(rawAgents);
  const localize = makeLocalizer(data.counts);

  // Assets mit Inhalts-Hash ausliefern, damit neue Deployments nicht auf das
  // einstündig gecachte /assets/* des vorherigen Deployments treffen.
  const assetContents = {};
  const assetHashes = {};
  for (const asset of ["site.css", "site.js"]) {
    const contents = await readFile(path.join(ROOT, "zeronomy", asset), "utf8");
    assetContents[asset] = contents;
    assetHashes[asset] = createHash("sha256").update(contents).digest("hex").slice(0, 10);
  }
  const assetPaths = {
    css: `/assets/site.${assetHashes["site.css"]}.css`,
    js: `/assets/site.${assetHashes["site.js"]}.js`,
  };

  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const pages = []; // { route, html }
  const siteByLang = {};

  const pageBuilders = {
    home: (ctx) => ({
      main: R.renderHome(ctx.site, ctx.lang, ctx.pages.home, ctx.data),
      title: ctx.pages.home.meta.title,
      description: ctx.pages.home.meta.description,
      faq: ctx.pages.home.faq.items,
      website: true,
    }),
    paperclip: (ctx) => ({
      main: R.renderPaperclip(ctx.site, ctx.lang, ctx.pages.paperclip, ctx.data),
      title: ctx.pages.paperclip.meta.title,
      description: ctx.pages.paperclip.meta.description,
      faq: ctx.pages.paperclip.faq.items,
    }),
    useCases: (ctx) => ({
      main: R.renderUseCases(ctx.site, ctx.lang, ctx.pages.useCases),
      title: ctx.pages.useCases.meta.title,
      description: ctx.pages.useCases.meta.description,
    }),
    pricing: (ctx) => ({
      main: R.renderPricing(ctx.site, ctx.lang, ctx.company.pricing),
      title: ctx.company.pricing.meta.title,
      description: ctx.company.pricing.meta.description,
      faq: ctx.company.pricing.faq.items,
    }),
    security: (ctx) => ({
      main: R.renderSecurity(ctx.site, ctx.lang, ctx.company.security),
      title: ctx.company.security.meta.title,
      description: ctx.company.security.meta.description,
      faq: ctx.company.security.faq.items,
    }),
    integrations: (ctx) => ({
      main: R.renderIntegrations(ctx.site, ctx.lang, ctx.company.integrations),
      title: ctx.company.integrations.meta.title,
      description: ctx.company.integrations.meta.description,
      faq: ctx.company.integrations.faq.items,
    }),
    about: (ctx) => ({
      main: R.renderAbout(ctx.site, ctx.lang, ctx.company.about),
      title: ctx.company.about.meta.title,
      description: ctx.company.about.meta.description,
    }),
    agents: (ctx) => ({
      main: R.renderAgents(ctx.site, ctx.lang, ctx.company.agents, ctx.data),
      title: ctx.company.agents.meta.title,
      description: ctx.company.agents.meta.description,
    }),
    contact: (ctx) => ({
      main: R.renderContact(ctx.site, ctx.lang, ctx.site.contactPage),
      title: ctx.site.contactPage.meta.title,
      description: ctx.site.contactPage.meta.description,
    }),
    faq: (ctx) => ({
      main: R.renderFaqPage(ctx.site, ctx.lang, ctx.site.faqPage),
      title: ctx.site.faqPage.meta.title,
      description: ctx.site.faqPage.meta.description,
      faq: ctx.site.faqPage.groups.flatMap((group) => group.items),
    }),
  };

  for (const lang of LANGS) {
    const site = localize(siteSource, lang);
    site.assets = assetPaths;
    const pagesLocalized = localize(pagesSource, lang);
    const company = localize(companySource, lang);
    siteByLang[lang] = site;
    const ctx = { lang, site, pages: pagesLocalized, company, data };
    const organizationText = localize(siteSource.meta.defaultDescription, lang);

    for (const key of routeKeys) {
      let result;
      if (key === "impressum" || key === "datenschutz") {
        const doc = site.legal[key];
        result = {
          main: R.renderLegal(site, lang, key, doc),
          title: doc.metaTitle,
          description: doc.metaDescription,
        };
      } else {
        const builder = pageBuilders[key];
        if (!builder) throw new Error(`Kein Builder für Seite: ${key}`);
        result = builder(ctx);
      }
      const meta = buildPageMeta(lang, key, result, organizationText);
      const html = R.renderShell(site, lang, key, meta, result.main);
      pages.push({ route: R.PAGE_ROUTES[key][lang], html });
    }
  }

  // 404 (deutsch, noindex)
  const nfSite = siteByLang.de;
  const nfMeta = {
    title: nfSite.notFound.metaTitle,
    description: nfSite.notFound.text,
    canonical: `${SITE}/404.html`,
    noindex: true,
  };
  const notFoundHtml = R.renderShell(
    nfSite,
    "de",
    "home",
    nfMeta,
    R.renderNotFound(nfSite, "de", nfSite.notFound)
  );

  // -------------------------------------------------------------------------
  // 5. Seiten schreiben
  // -------------------------------------------------------------------------
  async function writeFileAt(relative, contents) {
    const target = path.join(OUT, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, contents, typeof contents === "string" ? "utf8" : undefined);
    return target;
  }

  for (const page of pages) {
    const relative =
      page.route === "/"
        ? "index.html"
        : path.join(page.route.replace(/^\/+|\/+$/g, ""), "index.html");
    await writeFileAt(relative, page.html);
  }
  await writeFileAt("404.html", notFoundHtml);

  // Assets (Inhalts-Hash im Dateinamen)
  await writeFileAt(path.join("assets", `site.${assetHashes["site.css"]}.css`), assetContents["site.css"]);
  await writeFileAt(path.join("assets", `site.${assetHashes["site.js"]}.js`), assetContents["site.js"]);

  // Lokale Schriftarten (WOFF2) mit ausliefern
  const fontsDir = path.join(ROOT, "zeronomy", "fonts");
  const fontFiles = (await readdir(fontsDir)).filter((name) => name.endsWith(".woff2")).sort();
  if (fontFiles.length === 0) throw new Error("zeronomy/fonts: keine WOFF2-Dateien gefunden.");
  for (const font of fontFiles) {
    await writeFileAt(path.join("assets", "fonts", font), await readFile(path.join(fontsDir, font)));
  }
  const favicon = await readFile(path.join(ROOT, "zeronomy", "favicon.svg"), "utf8");
  await writeFileAt("favicon.svg", favicon);

  // robots.txt
  await writeFileAt(
    "robots.txt",
    ["User-agent: *", "Allow: /", "Disallow: /api/", "", `Sitemap: ${SITE}/sitemap.xml`, ""].join(
      "\n"
    )
  );

  // sitemap.xml mit hreflang-Alternativen
  const sitemapUrls = [];
  for (const key of routeKeys) {
    const routes = R.PAGE_ROUTES[key];
    for (const lang of LANGS) {
      sitemapUrls.push(
        [
          "  <url>",
          `    <loc>${SITE}${routes[lang]}</loc>`,
          `    <lastmod>${LAST_MODIFIED}</lastmod>`,
          `    <xhtml:link rel="alternate" hreflang="de" href="${SITE}${routes.de}"/>`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${routes.en}"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${routes.de}"/>`,
          "  </url>",
        ].join("\n")
      );
    }
  }
  await writeFileAt(
    "sitemap.xml",
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...sitemapUrls,
      "</urlset>",
      "",
    ].join("\n")
  );

  // Sicherheits-Header (Cloudflare Pages _headers)
  await writeFileAt(
    "_headers",
    [
      "/*",
      "  X-Content-Type-Options: nosniff",
      "  X-Frame-Options: DENY",
      "  Referrer-Policy: strict-origin-when-cross-origin",
      "  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()",
      "  Strict-Transport-Security: max-age=31536000",
      "  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
      "",
      "/assets/*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "",
      "/favicon.svg",
      "  Cache-Control: public, max-age=86400",
      "",
    ].join("\n")
  );

  // -------------------------------------------------------------------------
  // 6. Pages Functions nach out-zeronomy/functions kopieren
  // -------------------------------------------------------------------------
  const functionsOut = path.join(OUT, "functions");
  await mkdir(path.join(functionsOut, "api"), { recursive: true });

  for (const name of ["kontakt.ts", "_mail.ts", "_archive.ts"]) {
    let code = await readFile(path.join(ROOT, "functions", "api", name), "utf8");
    if (name === "_mail.ts") {
      // Herkunft der Anfrage auf die Zeronomy-Domain umstellen; Empfänger- und
      // Absenderadressen bleiben die Postfächer des Betreibers (MOHR & MORE).
      code = code.replaceAll("mohr-more.biz/api/kontakt", "zeronomy.tech/api/kontakt");
    }
    await writeFile(path.join(functionsOut, "api", name), code, "utf8");
  }

  // Middleware: www.zeronomy.tech → zeronomy.tech (301). Alle anderen Hosts
  // (Apex, *.pages.dev) werden unverändert durchgereicht.
  const middleware = `/**
 * Cloudflare Pages Function — www auf Apex umleiten
 *
 * www.zeronomy.tech leitet mit einem permanenten 301 auf dieselbe URL unter
 * zeronomy.tech um (Pfad und Query-String bleiben erhalten). Alle anderen
 * Hosts (Apex, *.pages.dev) werden unverändert durchgereicht, damit /api/*
 * und Vorschau-Deployments weiter funktionieren.
 */

const APEX_HOST = "zeronomy.tech";
const WWW_HOST = \`www.\${APEX_HOST}\`;

interface MiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

export const onRequest = async (context: MiddlewareContext): Promise<Response> => {
  const url = new URL(context.request.url);
  const headerHost = (context.request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const requestHost = (url.hostname || headerHost).toLowerCase();

  if (requestHost === WWW_HOST || headerHost === WWW_HOST) {
    const target = new URL(\`\${url.pathname}\${url.search}\`, \`https://\${APEX_HOST}\`);
    return Response.redirect(target.toString(), 301);
  }

  return context.next();
};
`;
  await writeFile(path.join(functionsOut, "_middleware.ts"), middleware, "utf8");

  // -------------------------------------------------------------------------
  // 7. Prüfungen
  // -------------------------------------------------------------------------
  const problems = [];
  const placeholderRe = /\{(agents|departments|levels|securityAgents)\}/;
  const allHtml = [...pages, { route: "/404.html", html: notFoundHtml }];
  const titles = new Map();
  for (const page of allHtml) {
    if (placeholderRe.test(page.html)) {
      problems.push(`${page.route}: unersetzter Platzhalter`);
    }
    if (/>undefined<|"undefined"|undefined (Agenten|agents|Abteilungen|departments)/.test(page.html)) {
      problems.push(`${page.route}: "undefined" im HTML`);
    }
    const titleMatch = page.html.match(/<title>([^<]+)<\/title>/);
    if (!titleMatch) problems.push(`${page.route}: <title> fehlt`);
    else if (titles.has(titleMatch[1])) {
      problems.push(`${page.route}: doppelter Titel mit ${titles.get(titleMatch[1])}`);
    } else titles.set(titleMatch[1], page.route);
    if (page.route !== "/404.html" && !page.html.includes('rel="canonical"')) {
      problems.push(`${page.route}: Canonical fehlt`);
    }
    if (!page.html.includes('lang="' + (page.route.startsWith("/en/") ? "en" : "de") + '"')) {
      problems.push(`${page.route}: html-lang stimmt nicht`);
    }
    if (!page.html.includes(assetPaths.css) || !page.html.includes(assetPaths.js)) {
      problems.push(`${page.route}: Asset-Verweis fehlt`);
    }
  }
  if (pages.length !== routeKeys.length * LANGS.length) {
    problems.push(`Seitenzahl unerwartet: ${pages.length}`);
  }
  if (data.counts.departments < 1 || data.counts.securityAgents < 1) {
    problems.push("Abteilungen oder IT-Sicherheit konnten nicht ermittelt werden");
  }
  if (problems.length > 0) {
    console.error("Build-Prüfung fehlgeschlagen:");
    for (const problem of problems) console.error(" - " + problem);
    process.exitCode = 1;
    return;
  }

  console.log("Zeronomy.tech gebaut:");
  console.log(
    `  Agenten: ${data.counts.agents} · Abteilungen: ${data.counts.departments} · Ebenen: ${data.counts.levels} · IT-Sicherheit: ${data.counts.securityAgents}`
  );
  console.log(`  Seiten: ${pages.length} + 404 · Ausgabe: ${path.relative(ROOT, OUT)}/`);
  console.log(`  Stand: ${LAST_MODIFIED}`);
}

main().catch((error) => {
  console.error("Build abgebrochen:", error);
  process.exitCode = 1;
});
