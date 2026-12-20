"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Sprungmarken der Startseite; auf Unterseiten führen sie zurück auf /.
const SECTIONS = [
  { anchor: "einsatzgebiete", label: "Einsatzgebiete" },
  { anchor: "gruppe", label: "Gruppe" },
  { anchor: "system", label: "System" },
  { anchor: "kontrolle", label: "Kontrolle" },
];

/**
 * Kopfzeile für die Startseite und alle Unterseiten.
 *
 * Ab 960 px stehen die Sprungmarken und der Erstgespräch-Button in einer Zeile.
 * Darunter öffnet der Menü-Knopf ein Panel mit denselben Sprungmarken und dem
 * Erstgespräch-Button.
 */
export function StageHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const sectionHref = (anchor: string) => (isHome ? `#${anchor}` : `/#${anchor}`);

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
        <a href="/" className="stage-brand" title="MOHR &amp; MORE BUSINESS — Startseite">
          <strong>MOHR &amp; MORE</strong>
          <span>EIGENE FIRMEN · EIN SYSTEM</span>
        </a>

        <nav className="stage-nav" aria-label="Seitenabschnitte">
          <a href="/">Startseite</a>
          {SECTIONS.map((item) => (
            <a key={item.anchor} href={sectionHref(item.anchor)}>
              {item.label}
            </a>
          ))}
          <a href="/ueber-uns">Über uns</a>
        </nav>

        <a href="/kontakt" className="stage-cta">
          Erstgespräch
        </a>

        <button
          type="button"
          className="stage-menu-toggle"
          aria-expanded={open}
          aria-controls="stage-mobile-nav"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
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
        <nav aria-label="Seitenabschnitte">
          <a href="/" onClick={close}>
            Startseite
          </a>
          {SECTIONS.map((item) => (
            <a key={item.anchor} href={sectionHref(item.anchor)} onClick={close}>
              {item.label}
            </a>
          ))}
          <a href="/ueber-uns" onClick={close}>
            Über uns
          </a>
        </nav>

        <a href="/kontakt" className="mm-btn mm-btn-primary stage-mobile-nav__cta" onClick={close}>
          Erstgespräch vereinbaren
        </a>
      </div>
    </header>
  );
}
