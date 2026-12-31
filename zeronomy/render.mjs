/**
 * Zeronomy — HTML-Renderer für die statische Website.
 *
 * Reine Zeichenketten-Funktionen ohne Abhängigkeiten. Die Daten (Zahlen,
 * Abteilungen, Firmen) kommen als Parameter aus `scripts/build-zeronomy.mjs`;
 * die Inhalte (DE/EN) aus `content.de.mjs` und `content.en.mjs`.
 */
export const SITE = "https://zeronomy.tech";

// Alle Seitenrouten mit abschließendem Slash, damit interne Links direkt auf
// die Canonical-URL zeigen (Cloudflare Pages leitet sonst mit 308 um).
export const ROUTES = {
  home: { de: "/", en: "/en/" },
  impressum: { de: "/impressum/", en: "/en/legal/" },
  datenschutz: { de: "/datenschutz/", en: "/en/privacy/" },
};

const FONT_LINKS = [
  '    <link rel="preconnect" href="https://api.fontshare.com" />',
  '    <link rel="preconnect" href="https://fonts.googleapis.com" />',
  '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
  '    <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />',
  '    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />',
].join("\n");

export const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const absoluteUrl = (route) => `${SITE}${route === "/" ? "/" : `${route.replace(/\/$/, "")}/`}`;
export const stripTags = (value) => value.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

// ---------------------------------------------------------------------------
// Kopf, Kopfzeile, Fußzeile, Rahmen
// ---------------------------------------------------------------------------
export function renderHead(c, lang, meta) {
  const other = lang === "de" ? "en" : "de";
  const og = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(c.meta.siteName)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:locale" content="${c.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${c[other === "de" ? "ogLocale" : "ogLocaleAlt"]}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
  ];
  if (meta.noindex) og.push(`<meta name="robots" content="noindex, follow" />`);

  return [
    "<head>",
    '    <meta charset="utf-8" />',
    '    <meta name="viewport" content="width=device-width, initial-scale=1" />',
    `    <title>${esc(meta.title)}</title>`,
    `    <meta name="description" content="${esc(meta.description)}" />`,
    `    <link rel="canonical" href="${meta.canonical}" />`,
    meta.altDe ? `    <link rel="alternate" hreflang="de" href="${meta.altDe}" />` : "",
    meta.altEn ? `    <link rel="alternate" hreflang="en" href="${meta.altEn}" />` : "",
    meta.altDe ? `    <link rel="alternate" hreflang="x-default" href="${meta.altDe}" />` : "",
    `    ${og.join("\n    ")}`,
    `    <meta name="theme-color" content="${esc(c.meta.themeColor)}" />`,
    '    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
    FONT_LINKS,
    '    <link rel="stylesheet" href="/assets/base.css" />',
    '    <link rel="stylesheet" href="/assets/design-system.css" />',
    '    <link rel="stylesheet" href="/assets/stage.css" />',
    '    <link rel="stylesheet" href="/assets/zeronomy.css" />',
    meta.extraHead || "",
    "  </head>",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

function renderHeader(c, lang, page) {
  const home = lang === "de" ? "/" : "/en/";
  const onHome = page === "home";
  const other = lang === "de" ? "en" : "de";
  const otherRoute = ROUTES[page] ? ROUTES[page][other] : "/en/";
  const anchor = (hash) => (onHome ? hash : `${home}${hash}`);
  const langCurrent = lang === "de" ? "DE" : "EN";
  const langOther = other === "de" ? "DE" : "EN";

  const navLinks = c.nav
    .map((item) => `        <a href="${anchor(item.href)}">${esc(item.label)}</a>`)
    .join("\n");
  const mobileLinks = c.nav
    .map((item) => `        <a href="${anchor(item.href)}">${esc(item.label)}</a>`)
    .join("\n");

  const langSwitch = [
    '      <div class="stage-lang" role="group" aria-label="' + esc(c.header.langLabel) + '">',
    `        <span class="stage-lang__item" lang="${lang}" aria-current="true">${langCurrent}</span>`,
    '        <span class="stage-lang__sep" aria-hidden="true"></span>',
    `        <a class="stage-lang__item" lang="${other}" hreflang="${other}" href="${otherRoute}">${langOther}</a>`,
    "      </div>",
  ].join("\n");

  const mobileLangSwitch = [
    '      <div class="stage-lang stage-lang--mobile" role="group" aria-label="' + esc(c.header.langLabel) + '">',
    `        <span class="stage-lang__item" lang="${lang}" aria-current="true">${langCurrent}</span>`,
    '        <span class="stage-lang__sep" aria-hidden="true"></span>',
    `        <a class="stage-lang__item" lang="${other}" hreflang="${other}" href="${otherRoute}">${langOther}</a>`,
    "      </div>",
  ].join("\n");

  return [
    '    <header class="stage-header">',
    '      <div class="stage-header__inner">',
    `        <a href="${home}" class="stage-brand" title="${esc(c.header.brandTitle)}">`,
    `          <strong>${esc(c.header.brandName)}</strong>`,
    `          <span>${esc(c.header.brandTagline)}</span>`,
    "        </a>",
    `        <nav class="stage-nav" aria-label="${esc(c.header.navLabel)}">`,
    navLinks,
    "        </nav>",
    langSwitch,
    `        <a href="${anchor("#kontakt")}" class="stage-cta">${esc(c.header.cta)}</a>`,
    `        <button type="button" class="stage-menu-toggle" aria-expanded="false" aria-controls="zn-mobile-nav" aria-label="${esc(c.header.menuOpen)}" data-menu-toggle data-label-open="${esc(c.header.menuOpen)}" data-label-close="${esc(c.header.menuClose)}">`,
    '          <span class="stage-menu-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>',
    "        </button>",
    "      </div>",
    '      <div id="zn-mobile-nav" class="stage-mobile-nav" hidden>',
    `        <nav aria-label="${esc(c.header.navLabel)}">`,
    mobileLinks,
    "        </nav>",
    `        <a href="${anchor("#kontakt")}" class="mm-btn mm-btn-primary stage-mobile-nav__cta">${esc(c.header.cta)}</a>`,
    mobileLangSwitch,
    "      </div>",
    "    </header>",
  ].join("\n");
}

function renderFooter(c, lang, page) {
  const home = lang === "de" ? "/" : "/en/";
  const onHome = page === "home";
  const anchor = (hash) => (onHome ? hash : `${home}${hash}`);
  const navLinks = c.nav
    .map((item) => `        <a href="${anchor(item.href)}">${esc(item.label)}</a>`)
    .join("\n");
  const legalLinks = c.footer.legal
    .map((item) => `<a href="${item.href}">${esc(item.label)}</a>`)
    .join("");

  return [
    '    <footer class="stage-footer">',
    '      <div class="stage-footer__inner">',
    '        <div class="stage-footer__meta">',
    `          <span>${esc(c.footer.copyright)}</span>`,
    `          <span class="stage-footer__note">${esc(c.footer.note)}</span>`,
    "        </div>",
    `        <nav class="stage-footer__nav" aria-label="${esc(c.footer.navLabel)}">`,
    `          <a href="${home}">${lang === "de" ? "Startseite" : "Home"}</a>`,
    navLinks,
    `          <a href="${c.footer.groupLink.href}" target="_blank" rel="noopener noreferrer">${esc(c.footer.groupLink.label)}</a>`,
    "        </nav>",
    `        <div class="stage-footer__legal">${legalLinks}</div>`,
    "      </div>",
    "    </footer>",
  ].join("\n");
}

// Interne Seitenlinks aus den Inhalten (Fußzeile, Einwilligungstext) auf die
// Canonical-URL mit abschließendem Slash bringen, damit Cloudflare Pages nicht
// erst mit 308 umleitet.
const normalizeInternalLinks = (html) =>
  html.replace(/href="\/(en|impressum|datenschutz|en\/legal|en\/privacy)"/g, 'href="/$1/"');

export function renderShell(c, lang, page, meta, main) {
  return normalizeInternalLinks(
    [
      "<!doctype html>",
      `<html lang="${c.htmlLang}">`,
      renderHead(c, lang, meta),
      '  <body class="stage-root">',
      `    <a class="mm-skip-link" href="#main">${esc(c.header.skip)}</a>`,
      "",
      renderHeader(c, lang, page),
      "",
      main,
      "",
      renderFooter(c, lang, page),
      '    <script src="/assets/zeronomy.js" defer></script>',
      "  </body>",
      "</html>",
      "",
    ].join("\n"),
  );
}

// ---------------------------------------------------------------------------
// Startseite
// ---------------------------------------------------------------------------
function renderDemo(c) {
  const d = c.demo;
  const tabs = d.tabs
    .map(
      (tab, i) =>
        `            <button type="button" role="tab" id="zn-tab-${i}" class="zn-tab" aria-controls="zn-panel-${i}" aria-selected="${i === 0 ? "true" : "false"}" tabindex="${i === 0 ? "0" : "-1"}">${esc(tab.label)}</button>`,
    )
    .join("\n");
  const panels = d.tabs
    .map(
      (tab, i) =>
        `            <div class="zn-panel" id="zn-panel-${i}" role="tabpanel" aria-labelledby="zn-tab-${i}" tabindex="0"><p class="zn-request"><span class="zn-request__label">${esc(d.requestLabel)}</span><span class="zn-request__text">${esc(tab.request)}</span></p></div>`,
    )
    .join("\n");
  const steps = d.steps
    .map(
      (step, i) =>
        `            <li class="zn-step${i === d.steps.length - 1 ? " is-human" : ""}" data-text="${esc(step.text)}"><span class="zn-step__dot" aria-hidden="true"></span><span>${esc(step.label)}</span></li>`,
    )
    .join("\n");

  return [
    `        <aside class="stage-term zn-demo" aria-label="${esc(d.aria)}" data-demo>`,
    '          <div class="stage-term__bar">',
    '            <span class="stage-term__dots" aria-hidden="true"><span></span><span></span><span class="stage-term__dot-live"></span></span>',
    `            <span>${esc(d.bar)}</span>`,
    `            <span class="stage-term__bar-end stage-term__bar-end--mint">${esc(d.barEnd)}</span>`,
    "          </div>",
    '          <div class="stage-term__body">',
    `            <span class="stage-term__prompt">root@zeronomy:~$ ${esc(d.prompt)}</span>`,
    `            <div class="zn-tabs" role="tablist" aria-label="${esc(d.tabsLabel)}">`,
    tabs,
    "            </div>",
    panels,
    `            <ol class="zn-steps" aria-label="${esc(d.stepsLabel)}">`,
    steps,
    "            </ol>",
    '            <div class="zn-demo__controls">',
    `              <button type="button" class="zn-replay" data-replay data-label-again="${esc(d.replayAgain)}" hidden>${esc(d.replay)}</button>`,
    `              <span class="zn-demo__status" data-status aria-live="polite">${esc(d.idleStatus)}</span>`,
    "            </div>",
    "          </div>",
    `          <div class="stage-term__foot">${d.foot}</div>`,
    "        </aside>",
  ].join("\n");
}

function renderForm(c, lang) {
  const f = c.contact.form;
  const i18n = { submitting: f.submitting, ...f.i18n };
  // Der Server liefert `retry_after` in Sekunden (z. B. 600). Angezeigt wird in
  // Minuten: Platzhalter und Einheit der Rate-Limit-Meldung hier umstellen.
  i18n.errorRateLimit = String(i18n.errorRateLimit || "")
    .replace("{seconds} Sekunden", "{minutes} Minuten")
    .replace("{seconds} seconds", "{minutes} minutes");
  const i18nAttr = esc(JSON.stringify(i18n));

  return [
    `          <form class="mm-form zn-form" action="/api/kontakt" method="post" data-contact-form data-lang="${lang}" data-contact-i18n="${i18nAttr}">`,
    `            <input type="hidden" name="betreff" value="${esc(f.subject)}" />`,
    '            <input type="hidden" name="quelle" value="zeronomy.tech" />',
    '            <div class="mm-form-row">',
    `              <label for="zn-name">${esc(f.nameLabel)}</label>`,
    '              <input class="mm-form-input" id="zn-name" name="name" type="text" required minlength="2" maxlength="120" autocomplete="name" />',
    "            </div>",
    '            <div class="mm-form-row">',
    `              <label for="zn-company">${esc(f.companyLabel)} <span class="zn-optional">${esc(f.optional)}</span></label>`,
    '              <input class="mm-form-input" id="zn-company" name="company" type="text" maxlength="180" autocomplete="organization" />',
    "            </div>",
    '            <div class="mm-form-row">',
    `              <label for="zn-email">${esc(f.emailLabel)}</label>`,
    '              <input class="mm-form-input" id="zn-email" name="email" type="email" required autocomplete="email" inputmode="email" />',
    "            </div>",
    '            <div class="mm-form-row">',
    `              <label for="zn-message">${esc(f.messageLabel)}</label>`,
    `              <textarea class="mm-form-input zn-textarea" id="zn-message" name="message" rows="6" required minlength="20" maxlength="4000" placeholder="${esc(f.placeholder)}"></textarea>`,
    "            </div>",
    '            <div class="mm-form-checkbox">',
    '              <input id="zn-consent" name="consent" type="checkbox" value="1" required />',
    `              <label for="zn-consent">${f.consentHtml}</label>`,
    "            </div>",
    '            <div class="zn-hp" aria-hidden="true">',
    `              <label for="zn-website">${esc(f.hpLabel)}</label>`,
    '              <input id="zn-website" name="website" type="text" tabindex="-1" autocomplete="off" />',
    "            </div>",
    `            <button type="submit" class="mm-btn mm-btn-primary zn-submit" data-submit>${esc(f.submit)}</button>`,
    '            <p class="zn-form-status" data-contact-status role="status" aria-live="polite" hidden></p>',
    '            <p class="zn-form-fallback" data-contact-fallback hidden></p>',
    "          </form>",
    '          <div class="mm-card zn-form-success" data-contact-success role="status" aria-live="polite" hidden>',
    `            <p class="zn-form-success__title">${esc(f.successTitle)}</p>`,
    `            <p>${esc(f.success)}</p>`,
    `            <button type="button" class="mm-btn mm-btn-ghost" data-contact-again>${esc(f.again)}</button>`,
    "          </div>",
  ].join("\n");
}

export function renderHome(c, lang, departments, firms) {
  const h = c.hero;
  const p = c.principle;
  const s = c.system;
  const u = c.useCases;
  const pr = c.process;
  const q = pr.queue;
  const pf = c.proof;
  const fq = c.faq;
  const ct = c.contact;

  const heroStats = h.stats
    .map((stat) => `            <div class="stage-hero__stat"><strong>${esc(stat.value)}</strong><span>${esc(stat.label)}</span></div>`)
    .join("\n");
  const tri = p.columns
    .map(
      (col) =>
        `          <article class="stage-glass stage-card zn-tri__card">\n            <span class="stage-mono-label">${esc(col.label)}</span>\n            <h3 class="zn-bigword">${esc(col.word)}</h3>\n            <p>${esc(col.text)}</p>\n          </article>`,
    )
    .join("\n");
  const bandPoints = p.band.points
    .map((pt) => `            <li><strong>${esc(pt.title)}</strong>${esc(pt.text)}</li>`)
    .join("\n");
  const pillars = s.pillars
    .map(
      (item) =>
        `          <article class="stage-glass stage-card">\n            <span class="stage-feature__icon" aria-hidden="true">${esc(item.icon)}</span>\n            <h3>${esc(item.title)}</h3>\n            <p>${esc(item.text)}</p>\n          </article>`,
    )
    .join("\n");
  const depts = departments
    .map(
      (dept) =>
        `          <li class="stage-dept"><span><span aria-hidden="true">${esc(dept.emoji)}</span> ${esc(lang === "en" ? dept.en : dept.de)}</span><strong>${dept.count}</strong></li>`,
    )
    .join("\n");
  const useCases = u.items
    .map(
      (item) =>
        [
          '          <article class="stage-glass stage-card zn-usecase">',
          `            <div class="stage-card__top"><span class="stage-mono-label">${esc(item.no)}</span><span class="stage-mono-label">${esc(item.tag)}</span></div>`,
          `            <h3>${esc(item.title)}</h3>`,
          `            <p class="stage-card__text"><strong>${esc(u.systemLabel)}:</strong> ${esc(item.system)}</p>`,
          `            <p class="stage-card__text"><strong>${esc(u.humanLabel)}:</strong> ${esc(item.human)}</p>`,
          `            <p class="zn-usecase__gain">→ ${esc(item.gain)}</p>`,
          "          </article>",
        ].join("\n"),
    )
    .join("\n");
  const steps = pr.steps
    .map(
      (step) =>
        `          <li class="zn-life"><span class="zn-life__no">${esc(step.num)}</span><div><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></div></li>`,
    )
    .join("\n");
  const inputs = q.inputs.map((item) => `<li>${esc(item)}</li>`).join("");
  const jobs = q.jobs
    .map(
      (job) =>
        `<li><span>${esc(job.title)}</span><em data-state="${esc(job.state)}">${esc(job.stateLabel)}</em></li>`,
    )
    .join("");
  const rules = pr.rules
    .map(
      (rule) =>
        `          <article class="stage-glass stage-card zn-rule">\n            <span class="zn-rule__no">${esc(rule.no)}</span>\n            <h3>${esc(rule.title)}</h3>\n            <p>${esc(rule.text)}</p>\n          </article>`,
    )
    .join("\n");
  const termRows = pf.term.rows
    .map(
      ([key, value]) =>
        `            <div class="stage-term__row"><span class="stage-term__caret" aria-hidden="true">&gt;</span><span class="stage-term__key">${esc(key)}</span><span class="stage-term__value">${esc(value)}</span></div>`,
    )
    .join("\n");
  const firmItems = firms
    .map((firm) => {
      const name = firm.url
        ? `<a href="${esc(firm.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(firm.name)} ↗</strong></a>`
        : `<strong>${esc(firm.name)}</strong>`;
      return `          <li>${name}<span>${esc(lang === "en" ? firm.fieldEn : firm.field)}</span></li>`;
    })
    .join("\n");
  const faqItems = fq.items
    .map(
      (item) =>
        `          <details class="zn-faq__item">\n            <summary>${esc(item.q)}</summary>\n            <div class="zn-faq__answer"><p>${item.a}</p></div>\n          </details>`,
    )
    .join("\n");
  const facts = ct.facts
    .map((fact) => `            <div><dt>${esc(fact.key)}</dt><dd>${fact.html}</dd></div>`)
    .join("\n");

  return [
    '    <main id="main">',
    "",
    '      <section class="stage-hero zn-hero" aria-labelledby="hero-title">',
    '        <div class="mm-container">',
    '          <div class="stage-hero__grid">',
    "            <div>",
    `              <span class="stage-hero__label">${esc(h.label)}</span>`,
    `              <h1 id="hero-title" class="stage-page-title zn-hero-title">${h.titleHtml}</h1>`,
    `              <p class="stage-hero__intro">${esc(h.intro)}</p>`,
    '              <div class="stage-hero__actions">',
    `                <a class="mm-btn mm-btn-primary" href="${h.primary.href}">${esc(h.primary.label)}</a>`,
    `                <a class="mm-btn mm-btn-secondary" href="${h.secondary.href}">${esc(h.secondary.label)}</a>`,
    "              </div>",
    '              <dl class="stage-hero__stats">',
    heroStats,
    "              </dl>",
    `              <p class="zn-hero__note">${esc(h.note)}</p>`,
    "            </div>",
    renderDemo(c),
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section id="prinzip" class="stage-section" aria-labelledby="prinzip-title">',
    '        <div class="mm-container">',
    '          <header class="stage-section-head">',
    `            <span class="stage-kicker">${esc(p.kicker)}</span>`,
    `            <h2 id="prinzip-title" class="stage-section-title">${esc(p.title)}</h2>`,
    `            <p class="stage-lead">${esc(p.intro)}</p>`,
    "          </header>",
    '          <div class="stage-grid stage-grid--3 zn-tri">',
    tri,
    "          </div>",
    '          <div class="zn-band">',
    `            <span class="stage-kicker stage-kicker--mint">${esc(p.band.kicker)}</span>`,
    `            <h3 class="zn-band__title">${esc(p.band.title)}</h3>`,
    `            <p class="zn-band__text">${esc(p.band.text)}</p>`,
    '            <ul class="zn-band__points">',
    bandPoints,
    "            </ul>",
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section id="system" class="stage-section stage-section--tight" aria-labelledby="system-title">',
    '        <div class="mm-container">',
    '          <header class="stage-section-head">',
    `            <span class="stage-kicker">${esc(s.kicker)}</span>`,
    `            <h2 id="system-title" class="stage-section-title">${esc(s.title)}</h2>`,
    `            <p class="stage-lead">${esc(s.intro)}</p>`,
    "          </header>",
    '          <div class="stage-grid zn-pillars">',
    pillars,
    "          </div>",
    `          <h3 class="zn-subhead">${esc(s.deptsTitle)}</h3>`,
    `          <p class="zn-note">${esc(s.deptsNote)}</p>`,
    '          <ul class="stage-depts zn-depts">',
    depts,
    "          </ul>",
    "        </div>",
    "      </section>",
    "",
    '      <section id="einsatzgebiete" class="stage-section stage-section--tight" aria-labelledby="usecases-title">',
    '        <div class="mm-container">',
    '          <header class="stage-section-head">',
    `            <span class="stage-kicker">${esc(u.kicker)}</span>`,
    `            <h2 id="usecases-title" class="stage-section-title">${esc(u.title)}</h2>`,
    `            <p class="stage-lead">${esc(u.intro)}</p>`,
    "          </header>",
    '          <div class="stage-grid zn-usecases">',
    useCases,
    "          </div>",
    `          <p class="zn-proof-line">${u.proofHtml}</p>`,
    "        </div>",
    "      </section>",
    "",
    '      <section id="ablauf" class="stage-section" aria-labelledby="ablauf-title">',
    '        <div class="mm-container">',
    '          <header class="stage-section-head">',
    `            <span class="stage-kicker">${esc(pr.kicker)}</span>`,
    `            <h2 id="ablauf-title" class="stage-section-title">${esc(pr.title)}</h2>`,
    `            <p class="stage-lead">${esc(pr.intro)}</p>`,
    "          </header>",
    '          <div class="zn-flow">',
    '            <ol class="zn-lifecycle">',
    steps,
    "            </ol>",
    `            <aside class="stage-term zn-queue" aria-label="${esc(q.aria)}">`,
    '              <div class="stage-term__bar">',
    '                <span class="stage-term__dots" aria-hidden="true"><span></span><span></span><span class="stage-term__dot-live"></span></span>',
    `                <span>${esc(q.bar)}</span>`,
    `                <span class="stage-term__bar-end stage-term__bar-end--mint">${esc(q.barEnd)}</span>`,
    "              </div>",
    '              <div class="stage-term__body">',
    `                <span class="stage-term__prompt">root@zeronomy:~$ ${esc(q.prompt)}</span>`,
    '                <div class="zn-queue__flow">',
    '                  <div class="zn-node">',
    `                    <span class="stage-mono-label">${esc(q.inputsLabel)}</span>`,
    `                    <ul>${inputs}</ul>`,
    "                  </div>",
    `                  <div class="zn-node zn-node--hub"><span>${esc(q.hub)}</span><small>${esc(q.hubSub)}</small></div>`,
    '                  <div class="zn-node zn-node--queue">',
    `                    <span class="stage-mono-label">${esc(q.queueLabel)}</span>`,
    `                    <ul class="zn-jobs">${jobs}</ul>`,
    "                  </div>",
    "                </div>",
    "              </div>",
    `              <div class="stage-term__foot">${esc(q.note)}</div>`,
    "            </aside>",
    "          </div>",
    `          <h3 class="zn-subhead">${esc(pr.rulesTitle)}</h3>`,
    '          <div class="zn-rules">',
    rules,
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section id="beleg" class="stage-section" aria-labelledby="beleg-title">',
    '        <div class="mm-container">',
    '          <header class="stage-section-head">',
    `            <span class="stage-kicker">${esc(pf.kicker)}</span>`,
    `            <h2 id="beleg-title" class="stage-section-title">${esc(pf.title)}</h2>`,
    `            <p class="stage-lead">${esc(pf.intro)}</p>`,
    "          </header>",
    '          <div class="stage-glass stage-origin zn-proof">',
    '            <div class="stage-origin__copy">',
    `              <span class="stage-kicker">${esc(pf.copy.kicker)}</span>`,
    `              <h3 class="stage-origin__title">${esc(pf.copy.title)}</h3>`,
    `              <p>${pf.copy.p1}</p>`,
    `              <p>${pf.copy.p2}</p>`,
    '              <div class="stage-hero__actions">',
    `                <a class="mm-btn mm-btn-primary" href="${pf.copy.primary.href}" target="_blank" rel="noopener noreferrer">${esc(pf.copy.primary.label)}</a>`,
    `                <a class="mm-btn mm-btn-secondary" href="${pf.copy.secondary.href}" target="_blank" rel="noopener noreferrer">${esc(pf.copy.secondary.label)}</a>`,
    "              </div>",
    "            </div>",
    `            <aside class="stage-term zn-proof__term" aria-label="${esc(pf.term.aria)}">`,
    '              <div class="stage-term__bar">',
    '                <span class="stage-term__dots" aria-hidden="true"><span></span><span></span><span class="stage-term__dot-live"></span></span>',
    `                <span>${esc(pf.term.bar)}</span>`,
    `                <span class="stage-term__bar-end stage-term__bar-end--accent">${esc(pf.term.barEnd)}</span>`,
    "              </div>",
    '              <div class="stage-term__body">',
    `                <span class="stage-term__prompt">${esc(pf.term.prompt)}</span>`,
    termRows,
    "              </div>",
    `              <div class="stage-term__foot">${pf.term.foot}</div>`,
    "            </aside>",
    "          </div>",
    `          <h3 class="zn-firms-title">${esc(pf.firmsTitle)}</h3>`,
    '          <ul class="stage-projects zn-firms">',
    firmItems,
    "          </ul>",
    `          <p class="zn-note">${esc(pf.firmsNote)}</p>`,
    `          <p class="zn-note"><a class="stage-inline-link" href="${pf.moreAbout.href}" target="_blank" rel="noopener noreferrer">${esc(pf.moreAbout.label)}</a></p>`,
    "        </div>",
    "      </section>",
    "",
    '      <section id="faq" class="stage-section stage-section--tight" aria-labelledby="faq-title">',
    '        <div class="mm-container">',
    '          <header class="stage-section-head">',
    `            <span class="stage-kicker">${esc(fq.kicker)}</span>`,
    `            <h2 id="faq-title" class="stage-section-title">${esc(fq.title)}</h2>`,
    `            <p class="stage-lead">${esc(fq.intro)}</p>`,
    "          </header>",
    '          <div class="zn-faq">',
    faqItems,
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    '      <section id="kontakt" class="stage-section" aria-labelledby="kontakt-title">',
    '        <div class="mm-container">',
    '          <div class="stage-glass stage-contact zn-contact">',
    '            <div class="stage-contact__intro">',
    `              <span class="stage-kicker">${esc(ct.kicker)}</span>`,
    `              <h2 id="kontakt-title" class="stage-section-title">${esc(ct.title)}</h2>`,
    `              <p>${esc(ct.text)}</p>`,
    '              <dl class="stage-contact__facts">',
    facts,
    "              </dl>",
    "            </div>",
    "            <div>",
    renderForm(c, lang),
    "            </div>",
    "          </div>",
    "        </div>",
    "      </section>",
    "",
    "    </main>",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Rechtstexte & 404
// ---------------------------------------------------------------------------
export function renderLegal(c, lang, key) {
  const l = c.legal[key];
  const otherKey = key === "impressum" ? "datenschutz" : "impressum";
  const home = lang === "de" ? "/" : "/en/";
  const otherHref = ROUTES[otherKey][lang];
  const crumbsLabel = lang === "de" ? "Brotkrümelnavigation" : "Breadcrumb navigation";

  const toc =
    key === "datenschutz"
      ? [
          '          <nav class="stage-glass zn-legal-toc" aria-label="' + esc(l.tocTitle) + '">',
          `            <span class="stage-mono-label">${esc(l.tocTitle)}</span>`,
          "            <ol>",
          ...l.sections.map((sec) => `              <li><a href="#${sec.id}">${esc(sec.title)}</a></li>`),
          "            </ol>",
          "          </nav>",
        ].join("\n")
      : "";
  const sections = l.sections
    .map((sec) => `          <section id="${sec.id}">\n            <h2>${esc(sec.title)}</h2>\n            ${sec.html}\n          </section>`)
    .join("\n");

  return [
    '    <main id="main" class="stage-subpage zn-legal">',
    '      <div class="mm-container">',
    `        <nav class="stage-crumbs" aria-label="${crumbsLabel}">`,
    `          <a href="${home}">${esc(l.crumbsHome)}</a>`,
    '          <span class="stage-crumbs__sep" aria-hidden="true">/</span>',
    `          <span aria-current="page">${esc(l.title)}</span>`,
    "        </nav>",
    '        <header class="stage-subpage__head">',
    `          <span class="stage-kicker">${esc(l.kicker)}</span>`,
    `          <h1 class="stage-subpage__title">${esc(l.title)}</h1>`,
    `          <p class="stage-subpage__note">${esc(l.note)}</p>`,
    "        </header>",
    '        <div class="stage-subpage__body">',
    toc,
    sections,
    "        </div>",
    '        <div class="stage-subpage__footer">',
    `          <a href="${home}">${esc(l.back)}</a>`,
    `          <a href="${otherHref}">${esc(l.counterpart)}</a>`,
    "        </div>",
    "      </div>",
    "    </main>",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export function renderNotFound(c) {
  const nf = c.notFound;
  return [
    '    <main id="main" class="stage-subpage zn-legal zn-notfound">',
    '      <div class="mm-container">',
    '        <header class="stage-subpage__head">',
    `          <span class="stage-kicker">${esc(nf.kicker)}</span>`,
    `          <h1 class="stage-subpage__title">${esc(nf.title)}</h1>`,
    `          <p class="stage-subpage__note">${esc(nf.text)}</p>`,
    "        </header>",
    '        <div class="stage-subpage__body">',
    '          <div class="stage-hero__actions">',
    `            <a class="mm-btn mm-btn-primary" href="${nf.home.href}">${esc(nf.home.label)}</a>`,
    `            <a class="mm-btn mm-btn-secondary" href="${nf.contact.href}">${esc(nf.contact.label)}</a>`,
    "          </div>",
    "        </div>",
    "      </div>",
    "    </main>",
  ].join("\n");
}
