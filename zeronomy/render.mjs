/**
 * Zeronomy.tech — HTML-Renderer für die statische Website.
 *
 * Reine Zeichenketten-Funktionen, keine Abhängigkeiten. Alle Texte kommen
 * bereits lokalisiert aus `scripts/build-zeronomy.mjs`; die Daten (Agenten,
 * Abteilungen, Zahlen) werden als Parameter übergeben.
 */
export const SITE = "https://zeronomy.tech";

export const PAGE_ROUTES = {
  home: { de: "/", en: "/en/" },
  paperclip: { de: "/paperclip/", en: "/en/paperclip/" },
  useCases: { de: "/einsatzgebiete/", en: "/en/use-cases/" },
  agents: { de: "/agenten/", en: "/en/agents/" },
  pricing: { de: "/preise/", en: "/en/pricing/" },
  security: { de: "/sicherheit/", en: "/en/security/" },
  integrations: { de: "/integrationen/", en: "/en/integrations/" },
  about: { de: "/ueber-uns/", en: "/en/about/" },
  contact: { de: "/kontakt/", en: "/en/contact/" },
  faq: { de: "/faq/", en: "/en/faq/" },
  impressum: { de: "/impressum/", en: "/en/legal/" },
  datenschutz: { de: "/datenschutz/", en: "/en/privacy/" },
};

export const PAGE_KEYS = Object.keys(PAGE_ROUTES);

export const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const absoluteUrl = (route) => `${SITE}${route}`;
export const stripTags = (value) =>
  String(value).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function linkHref(link, lang) {
  if (link.href) return link.href;
  const base = PAGE_ROUTES[link.key][lang];
  return `${base}${link.query ? `?${link.query}` : ""}${link.hash ? `#${link.hash}` : ""}`;
}

function linkHtml(link, lang, cls = "z-link") {
  const external = link.href ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="${cls}" href="${esc(linkHref(link, lang))}"${external}>${esc(link.label)}</a>`;
}

// ---------------------------------------------------------------------------
// Icons (inline, currentColor)
// ---------------------------------------------------------------------------
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  key:
    '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 8.3-8.3M16 7l3 3M19 4l2 2"/>',
  doc:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  plug: '<path d="M12 22v-5M9 8V2M15 8V2M6 8h12v4a6 6 0 0 1-12 0z"/>',
  target:
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h5a4 4 0 0 0 4-4V8M6 16V8a3 3 0 0 1 3-3h6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  database:
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>',
  clip: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
};

function icon(name, cls = "z-icon") {
  return `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] ?? ICONS.doc}</svg></span>`;
}

// ---------------------------------------------------------------------------
// Kopf, Kopfzeile, Fußzeile, Rahmen
// ---------------------------------------------------------------------------
const FONT_LINKS = [
  '    <link rel="preconnect" href="https://fonts.googleapis.com" />',
  '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
  '    <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />',
].join("\n");

export function renderHead(site, lang, pageKey, meta) {
  const other = lang === "de" ? "en" : "de";
  const ogLocale = lang === "de" ? "de_DE" : "en_US";
  const ogLocaleAlt = lang === "de" ? "en_US" : "de_DE";
  const assets = site.assets || { css: "/assets/site.css", js: "/assets/site.js" };
  const jsonLd = meta.jsonLd
    ? `    <script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`
    : "";
  return [
    "<head>",
    '    <meta charset="utf-8" />',
    '    <meta name="viewport" content="width=device-width, initial-scale=1" />',
    `    <title>${esc(meta.title)}</title>`,
    `    <meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex
      ? '    <meta name="robots" content="noindex, follow" />'
      : `    <link rel="canonical" href="${esc(meta.canonical)}" />`,
    meta.altDe ? `    <link rel="alternate" hreflang="de" href="${esc(meta.altDe)}" />` : "",
    meta.altEn ? `    <link rel="alternate" hreflang="en" href="${esc(meta.altEn)}" />` : "",
    meta.altDe ? `    <link rel="alternate" hreflang="x-default" href="${esc(meta.altDe)}" />` : "",
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="${esc(site.meta.siteName)}" />`,
    `    <meta property="og:title" content="${esc(meta.title)}" />`,
    `    <meta property="og:description" content="${esc(meta.description)}" />`,
    `    <meta property="og:url" content="${esc(meta.canonical)}" />`,
    `    <meta property="og:locale" content="${ogLocale}" />`,
    `    <meta property="og:locale:alternate" content="${ogLocaleAlt}" />`,
    `    <meta name="twitter:card" content="summary" />`,
    `    <meta name="twitter:title" content="${esc(meta.title)}" />`,
    `    <meta name="twitter:description" content="${esc(meta.description)}" />`,
    `    <meta name="theme-color" content="${esc(site.meta.themeColor)}" />`,
    '    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
    FONT_LINKS,
    `    <link rel="stylesheet" href="${esc(assets.css)}" />`,
    jsonLd,
    meta.extraHead || "",
    "  </head>",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

function langSwitch(site, lang, pageKey, mobile = false) {
  const other = lang === "de" ? "en" : "de";
  const otherHref = PAGE_ROUTES[pageKey] ? PAGE_ROUTES[pageKey][other] : PAGE_ROUTES.home[other];
  return [
    `<div class="z-lang${mobile ? " z-lang--mobile" : ""}" role="group" aria-label="${esc(site.header.langLabel)}">`,
    `  <span class="z-lang__item" aria-current="true">${esc(site.header.langCurrent)}</span>`,
    '  <span class="z-lang__sep" aria-hidden="true">/</span>',
    `  <a class="z-lang__item" href="${otherHref}" hreflang="${other}" lang="${other}" title="${esc(site.header.langOtherName)}">${esc(site.header.langOther)}</a>`,
    "</div>",
  ].join("\n");
}

function renderHeader(site, lang, pageKey) {
  const home = PAGE_ROUTES.home[lang];
  const contact = PAGE_ROUTES.contact[lang];
  const navLinks = site.nav
    .map((item) => {
      const active = item.key === pageKey;
      return `        <a href="${PAGE_ROUTES[item.key][lang]}" class="z-nav__link"${active ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
    })
    .join("\n");
  const mobileLinks = site.nav
    .map((item) => {
      const active = item.key === pageKey;
      return `          <a href="${PAGE_ROUTES[item.key][lang]}"${active ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
    })
    .join("\n");

  return [
    '    <header class="z-header" data-header>',
    '      <div class="z-wrap z-header__inner">',
    `        <a href="${home}" class="z-brand" aria-label="${esc(site.header.brandTitle)}">`,
    `          ${icon("clip", "z-brand__mark")}`,
    `          <span class="z-brand__name">${esc(site.brandName.toLowerCase())}</span>`,
    `          <span class="z-brand__tag">${esc(site.header.brandTag)}</span>`,
    "        </a>",
    `        <nav class="z-nav" aria-label="${esc(site.header.navLabel)}">`,
    navLinks,
    "        </nav>",
    '        <div class="z-header__actions">',
    langSwitch(site, lang, pageKey),
    `          <a href="${contact}" class="z-btn z-btn--ink z-btn--sm z-header__cta">${esc(site.header.cta)}</a>`,
    `          <button type="button" class="z-burger" aria-expanded="false" aria-controls="z-mobile-nav" aria-label="${esc(site.header.menuOpen)}" data-menu-toggle data-label-open="${esc(site.header.menuOpen)}" data-label-close="${esc(site.header.menuClose)}">`,
    '            <span aria-hidden="true"></span><span aria-hidden="true"></span>',
    "          </button>",
    "        </div>",
    "      </div>",
    '      <div class="z-mobile" id="z-mobile-nav" hidden>',
    '        <div class="z-wrap z-mobile__inner">',
    `          <nav aria-label="${esc(site.header.navLabel)}">`,
    mobileLinks,
    "          </nav>",
    `          <a href="${contact}" class="z-btn z-btn--primary z-mobile__cta">${esc(site.header.cta)}</a>`,
    langSwitch(site, lang, pageKey, true),
    "        </div>",
    "      </div>",
    "    </header>",
  ].join("\n");
}

function renderFooter(site, lang) {
  const home = PAGE_ROUTES.home[lang];
  const cols = site.footer.columns
    .map(
      (col) => [
        '        <div class="z-footer__col">',
        `          <h2 class="z-footer__title">${esc(col.title)}</h2>`,
        "          <ul>",
        ...col.links.map(
          (link) =>
            `            <li><a href="${PAGE_ROUTES[link.key][lang]}">${esc(link.label)}</a></li>`,
        ),
        "          </ul>",
        "        </div>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <footer class="z-footer">',
    '      <div class="z-wrap">',
    '        <div class="z-footer__grid">',
    '          <div class="z-footer__brand">',
    `            <a href="${home}" class="z-brand z-brand--light" aria-label="${esc(site.header.brandTitle)}">`,
    `              ${icon("clip", "z-brand__mark")}`,
    `              <span class="z-brand__name">${esc(site.brandName.toLowerCase())}</span>`,
    "            </a>",
    `            <p>${esc(site.footer.blurb)}</p>`,
    "          </div>",
    cols,
    "        </div>",
    '        <div class="z-footer__bottom">',
    `          <span>${esc(site.footer.copyright)}</span>`,
    `          <span>${esc(site.footer.note)}</span>`,
    "        </div>",
    "      </div>",
    "    </footer>",
  ].join("\n");
}

export function renderShell(site, lang, pageKey, meta, main) {
  const assets = site.assets || { css: "/assets/site.css", js: "/assets/site.js" };
  return [
    "<!doctype html>",
    `<html lang="${lang}">`,
    renderHead(site, lang, pageKey, meta),
    `  <body class="z-body">`,
    `    <a class="z-skip" href="#main">${esc(site.header.skip)}</a>`,
    renderHeader(site, lang, pageKey),
    main,
    renderFooter(site, lang),
    `    <script src="${esc(assets.js)}" defer></script>`,
    "  </body>",
    "</html>",
    "",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Bausteine
// ---------------------------------------------------------------------------
function sectionHead(block, id, cls = "") {
  return [
    `        <header class="z-section-head${cls ? ` ${cls}` : ""}">`,
    `          ${block.kicker ? `<span class="z-kicker">${esc(block.kicker)}</span>` : ""}`,
    `          <h2${id ? ` id="${id}"` : ""} class="z-h2">${esc(block.title)}</h2>`,
    `          ${block.intro ? `<p class="z-lead">${esc(block.intro)}</p>` : ""}`,
    "        </header>",
  ]
    .filter((line) => line.trim() !== "")
    .join("\n");
}

function renderFaqList(items) {
  return [
    '        <div class="z-faq">',
    ...items.map(
      (item) => [
        '          <details class="z-faq__item">',
        `            <summary>${esc(item.q)}</summary>`,
        `            <div class="z-faq__a"><p>${item.a}</p></div>`,
        "          </details>",
      ].join("\n"),
    ),
    "        </div>",
  ].join("\n");
}

function renderCta(site, lang, cta) {
  const cb = site.common.ctaBand;
  const c = cta || {};
  const primary = c.primary || { key: "contact", label: site.common.toContact };
  const secondary = c.secondary || { key: "pricing", label: site.common.toPricing };
  return [
    '      <section class="z-section z-section--cta">',
    '        <div class="z-wrap">',
    '          <div class="z-cta">',
    `            <span class="z-kicker z-kicker--light">${esc(cb.kicker)}</span>`,
    `            <h2 class="z-h2 z-cta__title">${esc(c.title || cb.title)}</h2>`,
    `            <p class="z-cta__text">${esc(c.text || cb.text)}</p>`,
    '            <div class="z-actions">',
    `              ${linkHtml(primary, lang, "z-btn z-btn--accent")}`,
    `              ${linkHtml(secondary, lang, "z-btn z-btn--outline-light")}`,
    "            </div>",
    `            <p class="z-cta__note">${esc(cb.note)}</p>`,
    "          </div>",
    "        </div>",
    "      </section>",
  ].join("\n");
}

function pageHero(page, lang, opts = {}) {
  const h = page.hero;
  const primary = h.primary ? linkHtml(h.primary, lang, "z-btn z-btn--primary") : "";
  const secondary = h.secondary ? linkHtml(h.secondary, lang, "z-btn z-btn--ghost") : "";
  const chips = h.chips
    ? `<ul class="z-chips">${h.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
    : "";
  return [
    `      <section class="z-hero${opts.compact ? " z-hero--compact" : ""}" aria-labelledby="page-title">`,
    '        <div class="z-wrap">',
    '          <div class="z-hero__copy">',
    `            <span class="z-kicker">${esc(h.kicker)}</span>`,
    `            <h1 id="page-title" class="z-display">${h.titleHtml}</h1>`,
    `            <p class="z-hero__intro">${esc(h.intro)}</p>`,
    primary || secondary
      ? `            <div class="z-actions">${primary}${secondary}</div>`
      : "",
    chips,
    "          </div>",
    "        </div>",
    "      </section>",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

function renderConsole(site, lang, data) {
  const c = site.console;
  const top = data.departments.slice(0, 5);
  const max = Math.max(...top.map((d) => d.count), 1);
  const more = data.departments.length - top.length;

  const tabs = c.tabs
    .map(
      (tab, i) =>
        `              <button type="button" role="tab" id="z-s-tab-${tab.id}" class="z-console__tab" aria-controls="z-s-panel-${tab.id}" aria-selected="${i === 0 ? "true" : "false"}" tabindex="${i === 0 ? "0" : "-1"}" data-console-tab="${tab.id}">${esc(tab.label)}</button>`,
    )
    .join("\n");

  const tasks = c.tasks
    .map(
      (task) => [
        '                <li class="z-task">',
        `                  <div class="z-task__main"><strong>${esc(task.title)}</strong><span>${esc(task.meta)}</span></div>`,
        `                  <span class="z-chip" data-state="${esc(task.state)}">${esc(task.stateLabel)}</span>`,
        "                </li>",
      ].join("\n"),
    )
    .join("\n");

  const deptRows = top
    .map(
      (dept) => [
        '                <li class="z-bar">',
        `                  <span class="z-bar__name">${esc(lang === "de" ? dept.de : dept.en)}</span>`,
        `                  <span class="z-bar__track" aria-hidden="true"><span style="width:${Math.round((dept.count / max) * 100)}%"></span></span>`,
        `                  <strong>${dept.count}</strong>`,
        "                </li>",
      ].join("\n"),
    )
    .join("\n");

  return [
    `          <aside class="z-console" aria-label="${esc(c.aria)}" data-console>`,
    '            <div class="z-console__bar">',
    '              <span class="z-console__dot" aria-hidden="true"></span>',
    `              <span class="z-console__name">${esc(c.bar)}</span>`,
    `              <span class="z-badge">${esc(c.badge)}</span>`,
    "            </div>",
    `            <div class="z-console__tabs" role="tablist" aria-label="${esc(c.tabsLabel)}" data-console-tabs hidden>`,
    tabs,
    "            </div>",
    '            <div class="z-console__body">',
    `              <section class="z-console__panel" id="z-s-panel-tasks" role="tabpanel" aria-labelledby="z-s-tab-tasks" data-console-panel="tasks">`,
    `                <div class="z-console__head"><h2>${esc(c.tasksTitle)}</h2><span>${esc(c.tasksNote)}</span></div>`,
    '                <ul class="z-tasks">',
    tasks,
    "                </ul>",
    `                <p class="z-console__line">${esc(c.tasksFoot)}</p>`,
    "              </section>",
    `              <section class="z-console__panel" id="z-s-panel-agents" role="tabpanel" aria-labelledby="z-s-tab-agents" data-console-panel="agents">`,
    `                <div class="z-console__head"><h2>${esc(c.agentsTitle)}</h2><span>${esc(c.agentsNote)}</span></div>`,
    '                <ul class="z-bars">',
    deptRows,
    "                </ul>",
    `                <p class="z-console__line">${esc(c.agentsMore)}</p>`,
    "              </section>",
    `              <section class="z-console__panel" id="z-s-panel-approval" role="tabpanel" aria-labelledby="z-s-tab-approval" data-console-panel="approval">`,
    `                <div class="z-approval" data-approval data-state="open" data-chip-open="${esc(c.approvalTitle)}" data-chip-approved="${esc(c.approvedChip)}" data-chip-rejected="${esc(c.rejectedChip)}" data-msg-approved="${esc(c.approvedMsg)}" data-msg-rejected="${esc(c.rejectedMsg)}">`,
    `                  <span class="z-chip" data-state="review" data-approval-chip>${esc(c.approvalTitle)}</span>`,
    `                  <h2>${esc(c.approvalTask)}</h2>`,
    `                  <p class="z-approval__by">${esc(c.approvalBy)}</p>`,
    `                  <p>${esc(c.approvalBody)}</p>`,
    `                  <p class="z-approval__msg" data-approval-msg role="status" aria-live="polite" hidden></p>`,
    '                  <div class="z-approval__actions" data-approval-actions hidden>',
    `                    <button type="button" class="z-btn z-btn--accent z-btn--sm" data-approval-approve>${esc(c.approve)}</button>`,
    `                    <button type="button" class="z-btn z-btn--ghost-dark z-btn--sm" data-approval-reject>${esc(c.reject)}</button>`,
    `                    <button type="button" class="z-linkbtn" data-approval-reset hidden>${esc(c.reset)}</button>`,
    "                  </div>",
    `                  <p class="z-approval__note">${esc(c.demoNote)}</p>`,
    "                </div>",
    "              </section>",
    "            </div>",
    '            <div class="z-console__foot">',
    `              <span class="z-live"><i aria-hidden="true"></i>${esc(c.foot)}</span>`,
    `              <span>${esc(c.footRight)}</span>`,
    "            </div>",
    "          </aside>",
  ].join("\n");
}

function renderForm(site, lang) {
  const f = site.form;
  const i18n = { submitting: f.submitting, ...f.i18n };
  const i18nAttr = esc(JSON.stringify(i18n));
  const paketAttr = esc(JSON.stringify(site.console.packages));
  return [
    '        <div class="z-form-card">',
    `          <span class="z-kicker">${esc(site.contactPage.formKicker)}</span>`,
    `          <h2 class="z-h3">${esc(site.contactPage.formTitle)}</h2>`,
    `          <form class="z-form" id="formular" action="/api/kontakt" method="post" data-contact-form data-lang="${lang}" data-contact-i18n="${i18nAttr}" data-paket-subjects="${paketAttr}">`,
    `            <input type="hidden" name="betreff" value="${esc(f.subject)}" />`,
    '            <input type="hidden" name="quelle" value="zeronomy.tech" />',
    `            <input type="hidden" name="lang" value="${lang}" />`,
    '            <input type="hidden" name="page" value="" data-page-field />',
    '            <div class="z-field">',
    `              <label for="z-name">${esc(f.nameLabel)}</label>`,
    '              <input id="z-name" name="name" type="text" required minlength="2" maxlength="120" autocomplete="name" />',
    "            </div>",
    '            <div class="z-field">',
    `              <label for="z-company">${esc(f.companyLabel)} <span class="z-optional">${esc(f.optional)}</span></label>`,
    '              <input id="z-company" name="company" type="text" maxlength="180" autocomplete="organization" />',
    "            </div>",
    '            <div class="z-field">',
    `              <label for="z-email">${esc(f.emailLabel)}</label>`,
    '              <input id="z-email" name="email" type="email" required autocomplete="email" inputmode="email" />',
    "            </div>",
    '            <div class="z-field">',
    `              <label for="z-message">${esc(f.messageLabel)}</label>`,
    `              <textarea id="z-message" name="message" rows="6" required minlength="20" maxlength="4000" placeholder="${esc(f.placeholder)}"></textarea>`,
    "            </div>",
    '            <div class="z-check">',
    '              <input id="z-consent" name="consent" type="checkbox" value="1" required />',
    `              <label for="z-consent">${f.consentHtml}</label>`,
    "            </div>",
    '            <div class="z-hp" aria-hidden="true">',
    `              <label for="z-website">${esc(f.hpLabel)}</label>`,
    '              <input id="z-website" name="website" type="text" tabindex="-1" autocomplete="off" />',
    "            </div>",
    `            <button type="submit" class="z-btn z-btn--primary z-form__submit" data-submit>${esc(f.submit)}</button>`,
    `            <p class="z-form__note">${esc(f.note)}</p>`,
    '            <p class="z-form__status" data-contact-status role="status" aria-live="polite" hidden></p>',
    '            <p class="z-form__fallback" data-contact-fallback hidden></p>',
    "          </form>",
    '          <div class="z-success" data-contact-success role="status" aria-live="polite" hidden>',
    `            <p class="z-success__title">${esc(f.successTitle)}</p>`,
    `            <p>${esc(f.success)}</p>`,
    `            <button type="button" class="z-btn z-btn--ghost" data-contact-again>${esc(f.again)}</button>`,
    "          </div>",
    "        </div>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Startseite
// ---------------------------------------------------------------------------
export function renderHome(site, lang, page, data) {
  const h = page.hero;
  const o = page.overview;
  const u = page.useCases;
  const z = page.zero;
  const st = page.steps;
  const ag = page.agents;
  const se = page.security;
  const fq = page.faq;
  const c = site.console;

  const stats = h.stats
    .map(
      (s) =>
        `                <div class="z-stat"><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`,
    )
    .join("\n");

  const overview = o.cards
    .map(
      (card) => [
        '          <article class="z-card z-card--feature">',
        `            ${icon(card.icon, "z-icon z-icon--tile")}`,
        `            <h3 class="z-h3">${esc(card.title)}</h3>`,
        `            <p>${esc(card.text)}</p>`,
        `            ${linkHtml(card.link, lang, "z-link z-link--arrow")}`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  const useCases = u.items
    .map(
      (item) => [
        '          <article class="z-card z-usecase">',
        '            <div class="z-usecase__top">',
        `              <span class="z-mono">${esc(item.no)}</span>`,
        `              <span class="z-mono z-mono--muted">${esc(item.tag)}</span>`,
        "            </div>",
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <dl class="z-usecase__dl">`,
        `              <div><dt>${lang === "de" ? "System" : "System"}</dt><dd>${esc(item.system)}</dd></div>`,
        `              <div><dt>${lang === "de" ? "Mensch" : "Human"}</dt><dd>${esc(item.human)}</dd></div>`,
        "            </dl>",
        `            <p class="z-usecase__gain">${esc(item.gain)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  const zeroPoints = z.points
    .map(
      (p) =>
        `            <li><strong>${esc(p.title)}</strong><span>${esc(p.text)}</span></li>`,
    )
    .join("\n");

  const steps = st.items
    .map(
      (step) => [
        '          <li class="z-step">',
        `            <span class="z-mono z-step__no">${esc(step.no)}</span>`,
        `            <h3 class="z-h3">${esc(step.title)}</h3>`,
        `            <p>${esc(step.text)}</p>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  const topDepts = data.departments.slice(0, 5);
  const max = Math.max(...topDepts.map((d) => d.count), 1);
  const deptBars = topDepts
    .map(
      (dept) => [
        '            <li class="z-bar z-bar--paper">',
        `              <span class="z-bar__name">${esc(lang === "de" ? dept.de : dept.en)}</span>`,
        `              <span class="z-bar__track" aria-hidden="true"><span style="width:${Math.round((dept.count / max) * 100)}%"></span></span>`,
        `              <strong>${dept.count}</strong>`,
        "            </li>",
      ].join("\n"),
    )
    .join("\n");

  const rules = se.rules
    .map(
      (rule) => [
        '          <article class="z-card z-rule">',
        `            <span class="z-mono z-mono--accent">${esc(rule.no)}</span>`,
        `            <h3 class="z-h3">${esc(rule.title)}</h3>`,
        `            <p>${esc(rule.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    "",
    '      <section class="z-hero z-hero--home" aria-labelledby="page-title">',
    '        <div class="z-wrap z-hero__grid">',
    '          <div class="z-hero__copy">',
    `            <span class="z-kicker">${esc(h.kicker)}</span>`,
    `            <h1 id="page-title" class="z-display">${h.titleHtml}</h1>`,
    `            <p class="z-hero__intro">${esc(h.intro)}</p>`,
    '            <div class="z-actions">',
    `              ${linkHtml(h.primary, lang, "z-btn z-btn--primary")}`,
    `              ${linkHtml(h.secondary, lang, "z-btn z-btn--ghost")}`,
    "            </div>",
    '            <dl class="z-stats">',
    stats,
    "            </dl>",
    "          </div>",
    '          <div class="z-hero__visual">',
    renderConsole(site, lang, data),
    `            <p class="z-hero__caption">${esc(c.demoNote)}</p>`,
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--line" id="ueberblick" aria-labelledby="ueberblick-title">',
    '        <div class="z-wrap">',
    sectionHead(o, "ueberblick-title"),
    '        <div class="z-grid z-grid--4">',
    overview,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--surface" id="einsatzgebiete" aria-labelledby="einsatzgebiete-title">',
    '        <div class="z-wrap">',
    sectionHead(u, "einsatzgebiete-title"),
    '        <div class="z-grid z-grid--3">',
    useCases,
    "        </div>",
    `        <p class="z-proofline">${u.proof}</p>`,
    '        <div class="z-section__foot">',
    `          ${linkHtml(u.link, lang, "z-btn z-btn--ghost")}`,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--band" aria-labelledby="zero-title">',
    '        <div class="z-wrap">',
    '          <div class="z-band">',
    `            <span class="z-kicker z-kicker--light">${esc(z.kicker)}</span>`,
    `            <h2 id="zero-title" class="z-h2 z-band__title">${esc(z.title)}</h2>`,
    `            <p class="z-band__text">${esc(z.text)}</p>`,
    '            <ul class="z-band__points">',
    zeroPoints,
    "            </ul>",
    `            <div class="z-actions">${linkHtml(z.link, lang, "z-btn z-btn--outline-light")}</div>`,
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section" id="ablauf" aria-labelledby="ablauf-title">',
    '        <div class="z-wrap">',
    sectionHead(st, "ablauf-title"),
    '        <ol class="z-steps">',
    steps,
    "        </ol>",
    '        <div class="z-section__foot">',
    `          ${linkHtml(st.link, lang, "z-btn z-btn--primary")}`,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--surface" id="agenten" aria-labelledby="agenten-title">',
    '        <div class="z-wrap z-split">',
    '          <div class="z-split__copy">',
    `            <span class="z-kicker">${esc(ag.kicker)}</span>`,
    `            <h2 id="agenten-title" class="z-h2">${esc(ag.title)}</h2>`,
    `            <p class="z-lead">${esc(ag.text)}</p>`,
    `            <div class="z-actions">${linkHtml(ag.link, lang, "z-btn z-btn--primary")}</div>`,
    "          </div>",
    '          <div class="z-split__panel">',
    '            <ul class="z-bars z-bars--paper">',
    deptBars,
    "            </ul>",
    `            <p class="z-small">${esc(ag.moreLabel)}</p>`,
    "          </div>",
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section" id="sicherheit" aria-labelledby="sicherheit-title">',
    '        <div class="z-wrap">',
    sectionHead(se, "sicherheit-title"),
    '        <div class="z-grid z-grid--4">',
    rules,
    "        </div>",
    '        <div class="z-section__foot">',
    `          ${linkHtml(se.link, lang, "z-link z-link--arrow")}`,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--surface z-section--faq" id="faq" aria-labelledby="faq-title">',
    '        <div class="z-wrap">',
    sectionHead({ kicker: site.common.faqKicker, title: site.common.faqTitle, intro: "" }, "faq-title"),
    renderFaqList(fq.items),
    '        <div class="z-section__foot">',
    `          ${linkHtml(fq.link, lang, "z-link z-link--arrow")}`,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    renderCta(site, lang),
    "",
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Paperclip (Produktseite)
// ---------------------------------------------------------------------------
export function renderPaperclip(site, lang, page, data) {
  const f = page.features;
  const l = page.lifecycle;
  const cmp = page.compare;
  const aud = page.audience;
  const fq = page.faq;
  const c = site.console;

  const features = f.items
    .map(
      (item) => [
        '          <article class="z-card z-card--feature">',
        `            ${icon(item.icon, "z-icon z-icon--tile")}`,
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  const steps = l.steps
    .map(
      (step, i) => [
        `          <li class="z-flow__item${i === l.steps.length - 1 ? " is-human" : ""}" data-flow-step data-text="${esc(step.desc)}">`,
        `            <span class="z-flow__dot" aria-hidden="true"></span>`,
        `            <span class="z-flow__status">${esc(step.status)}</span>`,
        `            <span class="z-flow__desc">${esc(step.desc)}</span>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  const aside = l.aside
    .map(
      (item, i) => [
        '            <li class="z-hier">',
        `              <span class="z-mono z-mono--accent">${String(i + 1).padStart(2, "0")}</span>`,
        `              <div><strong>${esc(item.label)}</strong><span>${esc(item.text)}</span></div>`,
        "            </li>",
      ].join("\n"),
    )
    .join("\n");

  const rows = cmp.rows
    .map(
      (row) => [
        "            <tr>",
        `              <th scope="row">${esc(row.topic)}</th>`,
        `              <td>${esc(row.chatbot)}</td>`,
        `              <td class="is-paperclip">${esc(row.paperclip)}</td>`,
        "            </tr>",
      ].join("\n"),
    )
    .join("\n");

  const audience = aud.items
    .map(
      (item) => [
        '          <article class="z-card">',
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    "",
    '      <section class="z-hero z-hero--product" aria-labelledby="page-title">',
    '        <div class="z-wrap z-hero__grid">',
    '          <div class="z-hero__copy">',
    `            <span class="z-kicker">${esc(page.hero.kicker)}</span>`,
    `            <h1 id="page-title" class="z-display">${page.hero.titleHtml}</h1>`,
    `            <p class="z-hero__intro">${esc(page.hero.intro)}</p>`,
    '            <div class="z-actions">',
    `              ${linkHtml(page.hero.primary, lang, "z-btn z-btn--primary")}`,
    `              ${linkHtml(page.hero.secondary, lang, "z-btn z-btn--ghost")}`,
    "            </div>",
    `            <ul class="z-chips">${page.hero.chips.map((chip) => `<li>${esc(chip)}</li>`).join("")}</ul>`,
    "          </div>",
    '          <div class="z-hero__visual">',
    renderConsole(site, lang, data),
    `            <p class="z-hero__caption">${esc(c.demoNote)}</p>`,
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--line" id="funktionen" aria-labelledby="funktionen-title">',
    '        <div class="z-wrap">',
    sectionHead(f, "funktionen-title"),
    '        <div class="z-grid z-grid--4">',
    features,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--surface" id="ablauf" aria-labelledby="ablauf-title">',
    '        <div class="z-wrap">',
    sectionHead(l, "ablauf-title"),
    '        <div class="z-split z-split--wide">',
    '          <div class="z-flow" data-flow>',
    `            <ol class="z-flow__list">`,
    steps,
    "            </ol>",
    '            <div class="z-flow__controls">',
    `              <button type="button" class="z-btn z-btn--primary z-btn--sm" data-flow-play data-label-again="${esc(l.again)}" hidden>${esc(l.play)}</button>`,
    `              <p class="z-flow__live" data-flow-status role="status" aria-live="polite">${esc(l.idle)}</p>`,
    "            </div>",
    '            <p class="z-flow__blocked"><span class="z-chip" data-state="blocked">${esc(l.blocked.status)}</span><span>${esc(l.blocked.desc)}</span></p>',
    "          </div>",
    '          <aside class="z-hier-card">',
    `            <h3 class="z-h3">${esc(l.asideTitle)}</h3>`,
    '            <ol class="z-hier-list">',
    aside,
    "            </ol>",
    "          </aside>",
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section" id="unterschied" aria-labelledby="unterschied-title">',
    '        <div class="z-wrap">',
    sectionHead(cmp, "unterschied-title"),
    '        <div class="z-table-wrap">',
    '          <table class="z-table z-table--compare">',
    "            <thead>",
    "              <tr>",
    `                <th scope="col">${esc(cmp.columns.topic)}</th>`,
    `                <th scope="col">${esc(cmp.columns.chatbot)}</th>`,
    `                <th scope="col" class="is-paperclip">${esc(cmp.columns.paperclip)}</th>`,
    "              </tr>",
    "            </thead>",
    "            <tbody>",
    rows,
    "            </tbody>",
    "          </table>",
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--surface" id="fuer-wen" aria-labelledby="fuer-wen-title">',
    '        <div class="z-wrap">',
    sectionHead(aud, "fuer-wen-title"),
    '        <div class="z-grid z-grid--3">',
    audience,
    "        </div>",
    '        <div class="z-section__foot">',
    `          ${linkHtml(aud.link, lang, "z-link z-link--arrow")}`,
    "        </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section class="z-section z-section--faq" id="faq" aria-labelledby="faq-title">',
    '        <div class="z-wrap">',
    sectionHead({ kicker: site.common.faqKicker, title: site.common.faqTitle, intro: "" }, "faq-title"),
    renderFaqList(fq.items),
    "        </div>",
    "      </section>",
    "",
    renderCta(site, lang),
    "",
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Einsatzgebiete
// ---------------------------------------------------------------------------
export function renderUseCases(site, lang, page) {
  const cards = page.items
    .map(
      (item) => [
        `        <article class="z-detail-card" id="fall-${esc(item.no)}">`,
        '          <div class="z-detail-card__intro">',
        '            <div class="z-usecase__top">',
        `              <span class="z-mono">${esc(item.no)}</span>`,
        `              <span class="z-mono z-mono--muted">${esc(item.tag)}</span>`,
        "            </div>",
        `            <h2 class="z-h2 z-h2--sm">${esc(item.title)}</h2>`,
        `            <p class="z-lead">${esc(item.lead)}</p>`,
        '            <ul class="z-ticks">',
        ...item.examples.map((ex) => `              <li>${esc(ex)}</li>`),
        "            </ul>",
        "          </div>",
        '          <div class="z-detail-card__body">',
        '            <div class="z-detail-row">',
        `              <span class="z-mono z-mono--accent">${lang === "de" ? "Das System" : "The system"}</span>`,
        `              <p>${esc(item.system)}</p>`,
        "            </div>",
        '            <div class="z-detail-row">',
        `              <span class="z-mono">${lang === "de" ? "Der Mensch" : "The human"}</span>`,
        `              <p>${esc(item.human)}</p>`,
        "            </div>",
        '            <div class="z-detail-row z-detail-row--result">',
        `              <span class="z-mono">${lang === "de" ? "Ergebnis" : "Outcome"}</span>`,
        `              <p>${esc(item.result)}</p>`,
        "            </div>",
        "          </div>",
        "        </article>",
      ].join("\n"),
    )
    .join("\n");

  const proof = page.proof.items
    .map(
      (item) => [
        '          <article class="z-card z-proof-card">',
        `            <span class="z-mono z-mono--accent">${esc(item.field)}</span>`,
        `            <h3 class="z-h3">${esc(item.name)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(page, lang),
    '      <section class="z-section z-section--line" aria-label="' + (lang === "de" ? "Einsatzgebiete im Detail" : "Use cases in detail") + '">',
    '        <div class="z-wrap z-stack">',
    cards,
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="proof-title">',
    '        <div class="z-wrap">',
    `        <header class="z-section-head"><span class="z-kicker">${esc(page.proof.kicker)}</span><h2 id="proof-title" class="z-h2">${esc(page.proof.title)}</h2><p class="z-lead">${esc(page.proof.text)}</p></header>`,
    '        <div class="z-grid z-grid--3">',
    proof,
    "        </div>",
    "        </div>",
    "      </section>",
    renderCta(site, lang),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Preise
// ---------------------------------------------------------------------------
export function renderPricing(site, lang, page) {
  const tiers = page.tiers
    .map(
      (tier) => [
        `          <article class="z-tier${tier.featured ? " z-tier--featured" : ""}">`,
        '            <div class="z-tier__head">',
        `              <span class="z-kicker${tier.featured ? " z-kicker--light" : ""}">${esc(tier.tag)}</span>`,
        tier.badge ? `              <span class="z-badge z-badge--accent">${esc(tier.badge)}</span>` : "",
        "            </div>",
        `            <h3 class="z-tier__name">${esc(tier.name)}</h3>`,
        `            <p class="z-tier__price">${esc(tier.price)}</p>`,
        `            <p class="z-tier__note">${esc(tier.priceNote)}</p>`,
        `            <p class="z-tier__desc">${esc(tier.desc)}</p>`,
        '            <ul class="z-ticks">',
        ...tier.features.map((f) => `              <li>${esc(f)}</li>`),
        "            </ul>",
        `            <a class="z-btn ${tier.featured ? "z-btn--accent" : "z-btn--primary"} z-tier__cta" href="${esc(linkHref(tier.cta, lang))}">${esc(tier.cta.label)}</a>`,
        "          </article>",
      ]
        .filter((line) => line !== "")
        .join("\n"),
    )
    .join("\n");

  const included = page.included.items
    .map(
      (item) => [
        '          <article class="z-card z-card--feature">',
        `            ${icon(item.icon, "z-icon z-icon--tile")}`,
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  const tableRows = page.table.rows
    .map(
      (row) => [
        "            <tr>",
        `              <th scope="row">${esc(row.feature)}</th>`,
        ...row.values.map((v) => `              <td>${esc(v)}</td>`),
        "            </tr>",
      ].join("\n"),
    )
    .join("\n");

  const guidance = page.guidance.steps
    .map(
      (step) => [
        '          <li class="z-step">',
        `            <span class="z-mono z-step__no">${esc(step.no)}</span>`,
        `            <h3 class="z-h3">${esc(step.title)}</h3>`,
        `            <p>${esc(step.text)}</p>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(page, lang),
    '      <section class="z-section z-section--line" aria-label="' + (lang === "de" ? "Pakete" : "Packages") + '">',
    '        <div class="z-wrap">',
    '        <div class="z-grid z-grid--3 z-tiers">',
    tiers,
    "        </div>",
    `        <p class="z-small z-tier-note">${esc(page.tierNote)}</p>`,
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="included-title">',
    '        <div class="z-wrap">',
    sectionHead(page.included, "included-title"),
    '        <div class="z-grid z-grid--4">',
    included,
    "        </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section" aria-labelledby="table-title">',
    '        <div class="z-wrap">',
    sectionHead(page.table, "table-title"),
    '        <div class="z-table-wrap">',
    '          <table class="z-table z-table--pricing">',
    "            <thead>",
    "              <tr>",
    `                <th scope="col">${esc(page.table.head.feature)}</th>`,
    `                <th scope="col">${esc(page.table.head.pilot)}</th>`,
    `                <th scope="col" class="is-paperclip">${esc(page.table.head.abteilung)}</th>`,
    `                <th scope="col">${esc(page.table.head.unternehmen)}</th>`,
    "              </tr>",
    "            </thead>",
    "            <tbody>",
    tableRows,
    "            </tbody>",
    "          </table>",
    "        </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="guidance-title">',
    '        <div class="z-wrap">',
    sectionHead(page.guidance, "guidance-title"),
    '        <ol class="z-steps z-steps--3">',
    guidance,
    "        </ol>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--faq" aria-labelledby="faq-title">',
    '        <div class="z-wrap">',
    sectionHead(page.faq, "faq-title"),
    renderFaqList(page.faq.items),
    "        </div>",
    "      </section>",
    renderCta(site, lang, page.cta),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Sicherheit
// ---------------------------------------------------------------------------
export function renderSecurity(site, lang, page) {
  const rules = page.rules.items
    .map(
      (item) => [
        '          <article class="z-card z-card--feature">',
        `            ${icon(item.icon, "z-icon z-icon--tile")}`,
        `            <span class="z-mono z-mono--accent">${esc(item.no)}</span>`,
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  const flow = page.flow.steps
    .map(
      (step) => [
        '          <li class="z-step z-step--flow">',
        `            <span class="z-mono z-step__no">${esc(step.no)}</span>`,
        `            <h3 class="z-h3">${esc(step.title)}</h3>`,
        `            <p>${esc(step.text)}</p>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  const ops = page.ops.items
    .map(
      (item) =>
        `            <li><strong>${esc(item.title)}</strong><span>${esc(item.text)}</span></li>`,
    )
    .join("\n");

  const scope = page.scope.items
    .map(
      (item) => [
        '          <article class="z-card">',
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(page, lang),
    '      <section class="z-section z-section--line" aria-labelledby="rules-title">',
    '        <div class="z-wrap">',
    sectionHead(page.rules, "rules-title"),
    '        <div class="z-grid z-grid--4">',
    rules,
    "        </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="flow-title">',
    '        <div class="z-wrap">',
    sectionHead(page.flow, "flow-title"),
    '        <ol class="z-steps z-steps--3">',
    flow,
    "        </ol>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--band" aria-labelledby="ops-title">',
    '        <div class="z-wrap">',
    '          <div class="z-band z-band--split">',
    '            <div>',
    `              <span class="z-kicker z-kicker--light">${esc(page.ops.kicker)}</span>`,
    `              <h2 id="ops-title" class="z-h2 z-band__title">${esc(page.ops.title)}</h2>`,
    `              <p class="z-band__text">${esc(page.ops.intro)}</p>`,
    "            </div>",
    '            <div>',
    '              <ul class="z-band__points z-band__points--2">',
    ops,
    "              </ul>",
    "            </div>",
    "          </div>",
    '          <div class="z-note-dark">',
    `            <strong>${esc(page.ops.redundancyTitle)}</strong><span>${esc(page.ops.redundancyText)}</span>`,
    "          </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section" aria-labelledby="scope-title">',
    '        <div class="z-wrap">',
    sectionHead(page.scope, "scope-title"),
    '        <div class="z-grid z-grid--4">',
    scope,
    "        </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface z-section--faq" aria-labelledby="faq-title">',
    '        <div class="z-wrap">',
    sectionHead(page.faq, "faq-title"),
    renderFaqList(page.faq.items),
    "        </div>",
    "      </section>",
    renderCta(site, lang),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Integrationen
// ---------------------------------------------------------------------------
export function renderIntegrations(site, lang, page) {
  const cards = page.cards.items
    .map(
      (item) => [
        '          <article class="z-card z-card--feature">',
        `            ${icon(item.icon, "z-icon z-icon--tile")}`,
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  const flow = page.flow.steps
    .map(
      (step, i) => [
        `            <li class="z-node"><span class="z-mono">${String(i + 1).padStart(2, "0")}</span><strong>${esc(step.label)}</strong><span>${esc(step.text)}</span></li>`,
      ].join("\n"),
    )
    .join("\n");

  const steps = page.steps.items
    .map(
      (step) => [
        '          <li class="z-step">',
        `            <span class="z-mono z-step__no">${esc(step.no)}</span>`,
        `            <h3 class="z-h3">${esc(step.title)}</h3>`,
        `            <p>${esc(step.text)}</p>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(page, lang),
    '      <section class="z-section z-section--line" aria-labelledby="cards-title">',
    '        <div class="z-wrap">',
    sectionHead(page.cards, "cards-title"),
    '        <div class="z-grid z-grid--4">',
    cards,
    "        </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="flow-title">',
    '        <div class="z-wrap">',
    sectionHead(page.flow, "flow-title"),
    '        <ol class="z-nodes">',
    flow,
    "        </ol>",
    `        <p class="z-small z-flow-note">${esc(page.flow.note)}</p>`,
    "        </div>",
    "      </section>",
    '      <section class="z-section" aria-labelledby="steps-title">',
    '        <div class="z-wrap">',
    sectionHead(page.steps, "steps-title"),
    '        <ol class="z-steps z-steps--3">',
    steps,
    "        </ol>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface z-section--faq" aria-labelledby="faq-title">',
    '        <div class="z-wrap">',
    sectionHead(page.faq, "faq-title"),
    renderFaqList(page.faq.items),
    "        </div>",
    "      </section>",
    renderCta(site, lang),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Über uns
// ---------------------------------------------------------------------------
export function renderAbout(site, lang, page) {
  const story = page.story;
  const facts = story.facts
    .map(
      (fact) =>
        `            <div class="z-fact"><span class="z-mono">${esc(fact.label)}</span><strong>${esc(fact.value)}</strong></div>`,
    )
    .join("\n");
  const paragraphs = story.paragraphs.map((p) => `            <p>${esc(p)}</p>`).join("\n");
  const principles = page.principles.items
    .map(
      (item) => [
        '          <article class="z-card">',
        `            <span class="z-mono z-mono--accent">${esc(item.no)}</span>`,
        `            <h3 class="z-h3">${esc(item.title)}</h3>`,
        `            <p>${esc(item.text)}</p>`,
        "          </article>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(page, lang),
    '      <section class="z-section z-section--line" aria-labelledby="story-title">',
    '        <div class="z-wrap">',
    '          <div class="z-split z-split--wide">',
    '            <div>',
    `              <span class="z-kicker">${esc(story.kicker)}</span>`,
    `              <h2 id="story-title" class="z-h2">${esc(story.title)}</h2>`,
    "            </div>",
    `            <div class="z-prose z-prose--lead">${paragraphs}</div>`,
    "          </div>",
    '          <div class="z-facts">',
    facts,
    "          </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="principles-title">',
    '        <div class="z-wrap">',
    sectionHead(page.principles, "principles-title"),
    '        <div class="z-grid z-grid--4">',
    principles,
    "        </div>",
    "        </div>",
    "      </section>",
    '      <section class="z-section" aria-label="' + (lang === "de" ? "Rechtlicher Hinweis" : "Legal note") + '">',
    '        <div class="z-wrap">',
    '          <div class="z-note-card">',
    `            <span class="z-kicker">${esc(page.company.kicker)}</span>`,
    `            <p>${esc(page.company.text)}</p>`,
    `            ${linkHtml(page.company.link, lang, "z-link z-link--arrow")}`,
    "          </div>",
    "        </div>",
    "      </section>",
    renderCta(site, lang),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Agentenverzeichnis
// ---------------------------------------------------------------------------
export function renderAgents(site, lang, page, data) {
  const depts = data.departments;
  const max = Math.max(...depts.map((d) => d.count), 1);
  const deptCards = depts
    .map(
      (dept, i) => [
        '          <li class="z-dept">',
        '            <div class="z-dept__top">',
        `              <span class="z-mono z-mono--accent">${String(i + 1).padStart(2, "0")}</span>`,
        `              <strong>${dept.count}</strong>`,
        "            </div>",
        `            <h3>${esc(lang === "de" ? dept.de : dept.en)}</h3>`,
        `            <span class="z-bar__track" aria-hidden="true"><span style="width:${Math.round((dept.count / max) * 100)}%"></span></span>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  const deptOptions = depts
    .map(
      (dept) =>
        `                <option value="${esc(dept.key)}">${esc(lang === "de" ? dept.de : dept.en)} (${dept.count})</option>`,
    )
    .join("\n");

  const levelOptions = data.levels
    .map((level) => {
      const label = lang === "de" ? level.de : level.en;
      return `                <option value="${level.level}">${esc(label)}</option>`;
    })
    .join("\n");

  const cards = data.agents
    .map((agent) => {
      const deptName = lang === "de" ? agent.deptDe : agent.deptEn;
      const title = lang === "de" ? agent.title : agent.titleEn || agent.title;
      const desc = lang === "de" ? agent.descDe : agent.descEn;
      const norm = (value) => String(value).trim().replace(/\.$/, "").toLowerCase();
      const showDesc = desc && norm(desc) !== norm(title);
      const statusLabel = page.status[agent.status] || agent.status;
      const search = `${agent.name} ${title} ${deptName} ${agent.descDe} ${agent.descEn}`.toLowerCase();
      return [
        `          <article class="z-agent" data-agent data-dept="${esc(agent.deptKey)}" data-level="${agent.level}" data-search="${esc(search)}">`,
        '            <div class="z-agent__top">',
        `              <span class="z-agent__mono" aria-hidden="true">${esc(agent.monogram)}</span>`,
        `              <span class="z-mono z-mono--muted">${esc(lang === "de" ? agent.levelLabelDe : agent.levelLabelEn)}</span>`,
        "            </div>",
        `            <h3 class="z-agent__name">${esc(agent.name)}</h3>`,
        `            <p class="z-agent__title">${esc(title)}</p>`,
        showDesc ? `            <p class="z-agent__desc">${esc(desc)}</p>` : "",,
        '            <div class="z-agent__foot">',
        `              <span class="z-agent__dept">${esc(deptName)}</span>`,
        `              <span class="z-status" data-status="${esc(agent.status)}" title="${esc(page.directory.statusLabel)}: ${esc(statusLabel)}"><i aria-hidden="true"></i>${esc(statusLabel)}</span>`,
        "            </div>",
        "          </article>",
      ].join("\n");
    })
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(page, lang, { compact: true }),
    '      <section class="z-section z-section--line" aria-labelledby="summary-title">',
    '        <div class="z-wrap">',
    sectionHead(page.summary, "summary-title"),
    '        <ul class="z-depts">',
    deptCards,
    "        </ul>",
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" id="verzeichnis" aria-labelledby="directory-title">',
    '        <div class="z-wrap">',
    sectionHead(page.directory, "directory-title"),
    '        <form class="z-filters" data-agent-filters hidden role="search">',
    '          <div class="z-field z-field--search">',
    `            <label for="z-agent-search">${esc(page.directory.searchLabel)}</label>`,
    `            <input id="z-agent-search" type="search" autocomplete="off" placeholder="${esc(page.directory.searchPlaceholder)}" data-agent-search />`,
    "          </div>",
    '          <div class="z-field">',
    `            <label for="z-agent-dept">${esc(page.directory.deptLabel)}</label>`,
    `            <select id="z-agent-dept" data-agent-dept>`,
    `                <option value="">${esc(page.directory.allDepts)}</option>`,
    deptOptions,
    "            </select>",
    "          </div>",
    '          <div class="z-field">',
    `            <label for="z-agent-level">${esc(page.directory.levelLabel)}</label>`,
    `            <select id="z-agent-level" data-agent-level>`,
    `                <option value="">${esc(page.directory.allLevels)}</option>`,
    levelOptions,
    "            </select>",
    "          </div>",
    `          <button type="button" class="z-btn z-btn--ghost z-btn--sm z-filters__reset" data-agent-reset>${esc(page.directory.reset)}</button>`,
    "        </form>",
    `        <p class="z-small z-agent-count" data-agent-count data-count-template="${esc(page.directory.count)}" role="status" aria-live="polite">${esc(page.directory.count.replace("{shown}", String(data.agents.length)).replace("{total}", String(data.agents.length)))}</p>`,
    '        <div class="z-agents" data-agents>',
    cards,
    "        </div>",
    '        <div class="z-empty" data-agents-empty hidden>',
    `          <p class="z-empty__title">${esc(page.directory.empty)}</p>`,
    `          <p>${esc(page.directory.emptyHint)}</p>`,
    `          <button type="button" class="z-btn z-btn--ghost z-btn--sm" data-agent-reset>${esc(page.directory.reset)}</button>`,
    "        </div>",
    `        <p class="z-small z-agent-note">${esc(page.note)}</p>`,
    "        </div>",
    "      </section>",
    renderCta(site, lang),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Kontakt
// ---------------------------------------------------------------------------
export function renderContact(site, lang, page) {
  const facts = page.facts
    .map((fact) => `              <div><dt>${esc(fact.key)}</dt><dd>${fact.html}</dd></div>`)
    .join("\n");
  const steps = page.steps
    .map(
      (step) => [
        '          <li class="z-step">',
        `            <span class="z-mono z-step__no">${esc(step.no)}</span>`,
        `            <h3 class="z-h3">${esc(step.title)}</h3>`,
        `            <p>${esc(step.text)}</p>`,
        "          </li>",
      ].join("\n"),
    )
    .join("\n");

  return [
    '    <main id="main">',
    pageHero(
      { hero: { kicker: page.kicker, titleHtml: page.title, intro: page.intro } },
      lang,
      { compact: true }
    ),
    '      <section class="z-section z-section--line" aria-label="' + (lang === "de" ? "Kontakt und Anfrage" : "Contact and inquiry") + '">',
    '        <div class="z-wrap z-contact">',
    '          <div class="z-contact__intro">',
    `            <dl class="z-facts z-facts--col">`,
    facts,
    "            </dl>",
    `            <p class="z-small">${esc(site.form.note)}</p>`,
    "          </div>",
    renderForm(site, lang),
    "        </div>",
    "      </section>",
    '      <section class="z-section z-section--surface" aria-labelledby="steps-title">',
    '        <div class="z-wrap">',
    `        <header class="z-section-head"><span class="z-kicker">${esc(page.stepsKicker)}</span><h2 id="steps-title" class="z-h2">${esc(page.stepsTitle)}</h2></header>`,
    '        <ol class="z-steps z-steps--3">',
    steps,
    "        </ol>",
    "        </div>",
    "      </section>",
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// FAQ-Seite
// ---------------------------------------------------------------------------
export function renderFaqPage(site, lang, page) {
  const groups = page.groups
    .map(
      (group) => [
        `          <section class="z-faq-group" id="${esc(group.id)}" aria-labelledby="faq-${esc(group.id)}">`,
        `            <h2 id="faq-${esc(group.id)}" class="z-h2 z-h2--sm">${esc(group.title)}</h2>`,
        renderFaqList(group.items),
        "          </section>",
      ].join("\n"),
    )
    .join("\n");
  return [
    '    <main id="main">',
    pageHero(
      { hero: { kicker: page.kicker, titleHtml: page.title, intro: page.intro } },
      lang,
      { compact: true }
    ),
    '      <section class="z-section z-section--line">',
    '        <div class="z-wrap z-faq-groups">',
    groups,
    "        </div>",
    "      </section>",
    renderCta(site, lang),
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Rechtstexte & 404
// ---------------------------------------------------------------------------
export function renderLegal(site, lang, key, legalPage) {
  const l = legalPage;
  const otherKey = key === "impressum" ? "datenschutz" : "impressum";
  const home = PAGE_ROUTES.home[lang];
  const otherHref = PAGE_ROUTES[otherKey][lang];
  const otherLabel = l.counterpart.replace(/^.*?→\s*/, "→ ");

  const toc =
    key === "datenschutz"
      ? [
          '          <nav class="z-legal-toc" aria-label="' + esc(l.tocTitle) + '">',
          `            <span class="z-mono">${esc(l.tocTitle)}</span>`,
          "            <ol>",
          ...l.sections.map((sec) => `              <li><a href="#${sec.id}">${esc(sec.title)}</a></li>`),
          "            </ol>",
          "          </nav>",
        ].join("\n")
      : "";
  const sections = l.sections
    .map(
      (sec) =>
        `          <section id="${sec.id}"><h2>${esc(sec.title)}</h2>${sec.html}</section>`,
    )
    .join("\n");

  return [
    '    <main id="main" class="z-legal">',
    '      <div class="z-wrap">',
    `        <nav class="z-crumbs" aria-label="${lang === "de" ? "Brotkrümelnavigation" : "Breadcrumb navigation"}">`,
    `          <a href="${home}">${esc(l.crumbsHome)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(l.title)}</span>`,
    "        </nav>",
    '        <header class="z-legal__head">',
    `          <span class="z-kicker">${esc(l.kicker)}</span>`,
    `          <h1 class="z-display z-display--sm">${esc(l.title)}</h1>`,
    `          <p class="z-lead">${esc(l.note)}</p>`,
    "        </header>",
    '        <div class="z-legal__body">',
    toc,
    '          <div class="z-prose">',
    sections,
    "          </div>",
    "        </div>",
    '        <div class="z-legal__foot">',
    `          <a class="z-link z-link--arrow" href="${home}">${esc(l.back)}</a>`,
    `          <a class="z-link z-link--arrow" href="${otherHref}">${esc(l.counterpart)}</a>`,
    "        </div>",
    "      </div>",
    "    </main>",
  ].join("\n");
}

export function renderNotFound(site, lang, nf) {
  return [
    '    <main id="main" class="z-legal z-notfound">',
    '      <div class="z-wrap">',
    '        <header class="z-legal__head">',
    `          <span class="z-kicker">${esc(nf.kicker)}</span>`,
    `          <h1 class="z-display z-display--sm">${esc(nf.title)}</h1>`,
    `          <p class="z-lead">${esc(nf.text)}</p>`,
    "        </header>",
    '        <div class="z-actions">',
    `          <a class="z-btn z-btn--primary" href="${PAGE_ROUTES.home[lang]}">${esc(nf.home)}</a>`,
    `          <a class="z-btn z-btn--ghost" href="${PAGE_ROUTES.contact[lang]}">${esc(nf.contact)}</a>`,
    "        </div>",
    "      </div>",
    "    </main>",
  ].join("\n");
}
