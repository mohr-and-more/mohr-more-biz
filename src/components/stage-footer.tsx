import { STAGE_PAGES, STAGE_PAGES_EN, ZERONOMY_URL, type StagePageLink } from "@/components/stage-data";
import type { StageLang } from "@/components/stage-lang";

const COPY = {
  de: {
    copyright: "© 2026 MOHR & MORE BUSINESS",
    note: "Zero Human Company · Rahmen von",
    navLabel: "Weitere Seiten",
    homeLabel: "Startseite",
    homeHref: "/",
    pages: STAGE_PAGES,
    legal: [
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ] satisfies StagePageLink[],
  },
  en: {
    copyright: "© 2026 MOHR & MORE BUSINESS",
    note: "Zero Human Company · Framework by",
    navLabel: "More pages",
    homeLabel: "Home",
    homeHref: "/en",
    pages: STAGE_PAGES_EN,
    legal: [
      { href: "/en/legal", label: "Legal notice" },
      { href: "/en/privacy", label: "Privacy" },
    ] satisfies StagePageLink[],
  },
} as const;

/**
 * Fußzeile der Bühne (DE und EN): Copyright, Hinweis auf den Rahmen,
 * Seitenliste und Rechtliches. Aus dem Root-Layout ausgelagert, damit auch
 * das EN-Layout dieselbe Fußzeile nutzen kann.
 */
export function StageFooter({ lang = "de" }: { lang?: StageLang }) {
  const copy = COPY[lang];

  return (
    <footer className="stage-footer">
      <div className="stage-footer__inner">
        <div className="stage-footer__meta">
          <span>{copy.copyright}</span>
          <span className="stage-footer__note">
            {copy.note}{" "}
            <a href={ZERONOMY_URL} target="_blank" rel="noopener noreferrer">
              Zeronomy.tech
            </a>
          </span>
        </div>
        <nav className="stage-footer__nav" aria-label={copy.navLabel}>
          <a href={copy.homeHref}>{copy.homeLabel}</a>
          {copy.pages.map((page) => (
            <a key={page.href} href={page.href}>
              {page.label}
            </a>
          ))}
        </nav>
        <div className="stage-footer__legal">
          {copy.legal.map((page) => (
            <a key={page.href} href={page.href}>
              {page.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
