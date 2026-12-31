"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { counterpartPath, type StageLang } from "@/components/stage-lang";

// Sprungmarken der Startseite; auf Unterseiten führen sie zurück auf / bzw. /en.
// Anchors und Labels sind zweisprachig, die Reihenfolge bleibt gleich.
const SECTIONS = [
  { anchor: "einsatzgebiete", anchorEn: "use-cases", label: "Einsatzgebiete", labelEn: "Use cases" },
  { anchor: "gruppe", anchorEn: "group", label: "Gruppe", labelEn: "Group" },
  { anchor: "system", anchorEn: "system", label: "System", labelEn: "System" },
  { anchor: "kontrolle", anchorEn: "control", label: "Kontrolle", labelEn: "Control" },
];

const COPY = {
  de: {
    homeLabel: "Startseite",
    aboutLabel: "Über uns",
    aboutHref: "/ueber-uns",
    contactHref: "/kontakt",
    cta: "Erstgespräch",
    ctaMobile: "Erstgespräch vereinbaren",
    navLabel: "Seitenabschnitte",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    brandTitle: "MOHR & MORE BUSINESS — Startseite",
    brandTagline: "EIGENE FIRMEN · EIN SYSTEM",
    langLabel: "Sprache",
  },
  en: {
    homeLabel: "Home",
    aboutLabel: "About us",
    aboutHref: "/en/about",
    contactHref: "/en/contact",
    cta: "Intro call",
    ctaMobile: "Book an intro call",
    navLabel: "Sections",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    brandTitle: "MOHR & MORE BUSINESS — Home",
    brandTagline: "OWN COMPANIES · ONE SYSTEM",
    langLabel: "Language",
  },
} as const;

const LANG_LABEL: Record<StageLang, string> = { de: "DE", en: "EN" };

/**
 * Sprachumschalter DE | EN: die aktuelle Sprache ist ein Text (kein Link),
 * die andere ein normaler <a> auf das Gegenstück der aktuellen Seite.
 */
function LangSwitch({ lang, className = "" }: { lang: StageLang; className?: string }) {
  const pathname = usePathname();
  const item = (code: StageLang) =>
    code === lang ? (
      <span className="stage-lang__item" lang={code} aria-current="true">
        {LANG_LABEL[code]}
      </span>
    ) : (
      <a className="stage-lang__item" lang={code} hrefLang={code} href={counterpartPath(pathname)}>
        {LANG_LABEL[code]}
      </a>
    );

  return (
    <div
      className={`stage-lang${className ? ` ${className}` : ""}`}
      role="group"
      aria-label={COPY[lang].langLabel}
    >
      {item("de")}
      <span className="stage-lang__sep" aria-hidden="true" />
      {item("en")}
    </div>
  );
}

/**
 * Kopfzeile für die Startseite und alle Unterseiten (DE und EN).
 *
 * Ab 960 px stehen die Sprungmarken, der Sprachumschalter und der
 * Erstgespräch-Button in einer Zeile. Darunter öffnet der Menü-Knopf ein
 * Panel mit denselben Sprungmarken, dem Button und dem Sprachumschalter.
 */
export function StageHeader({ lang = "de" }: { lang?: StageLang }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const copy = COPY[lang];
  const isHome = lang === "en" ? pathname === "/en" : pathname === "/";
  const homeHref = lang === "en" ? "/en" : "/";
  const sectionHref = (item: (typeof SECTIONS)[number]) => {
    const anchor = lang === "en" ? item.anchorEn : item.anchor;
    return isHome ? `#${anchor}` : `${homeHref}#${anchor}`;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const media = window.matchMedia("(min-width: 960px)");
    const onMedia = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);
    return () => {
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="stage-header">
      <div className="stage-header__inner">
        {/* Bewusst kein next/link: die Seiten navigieren mit normalen <a>, damit beim Laden keine
            RSC-Prefetches entstehen (die RSC-Dateien mit Sonderzeichen fehlen im Deploy). */}
        <a href={homeHref} className="stage-brand" title={copy.brandTitle}>
          <strong>MOHR &amp; MORE</strong>
          <span>{copy.brandTagline}</span>
        </a>

        <nav className="stage-nav" aria-label={copy.navLabel}>
          <a href={homeHref}>{copy.homeLabel}</a>
          {SECTIONS.map((item) => (
            <a key={item.anchor} href={sectionHref(item)}>
              {lang === "en" ? item.labelEn : item.label}
            </a>
          ))}
          <a href={copy.aboutHref}>{copy.aboutLabel}</a>
        </nav>

        <LangSwitch lang={lang} />

        <a href={copy.contactHref} className="stage-cta">
          {copy.cta}
        </a>

        <button
          type="button"
          className="stage-menu-toggle"
          aria-expanded={open}
          aria-controls="stage-mobile-nav"
          aria-label={open ? copy.menuClose : copy.menuOpen}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="stage-menu-toggle__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="stage-mobile-nav" className="stage-mobile-nav" hidden={!open}>
        <nav aria-label={copy.navLabel}>
          <a href={homeHref} onClick={close}>
            {copy.homeLabel}
          </a>
          {SECTIONS.map((item) => (
            <a key={item.anchor} href={sectionHref(item)} onClick={close}>
              {lang === "en" ? item.labelEn : item.label}
            </a>
          ))}
          <a href={copy.aboutHref} onClick={close}>
            {copy.aboutLabel}
          </a>
        </nav>

        <a href={copy.contactHref} className="mm-btn mm-btn-primary stage-mobile-nav__cta" onClick={close}>
          {copy.ctaMobile}
        </a>

        <LangSwitch lang={lang} className="stage-lang--mobile" />
      </div>
    </header>
  );
}
