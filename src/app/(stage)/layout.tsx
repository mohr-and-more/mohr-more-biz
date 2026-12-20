import type { Metadata } from "next";
import { FontStylesheets } from "@/components/font-stylesheets";
import { StageHeader } from "@/components/stage-header";
import { STAGE_PAGES, ZERONOMY_URL } from "@/components/stage-data";
import "../globals.css";
import "../design-system.css";
import "./stage.css";

/**
 * Root-Layout für die neue Startseite und ihre Unterseiten.
 *
 * Die Seiten liegen auf den kanonischen Pfaden (/, /kontakt, /ueber-uns,
 * /zero-humans, /zero-humans/team, /ki-entwicklung). Die alten Seiten unter
 * /stage leiten per `public/_redirects` dorthin um.
 */
export const metadata: Metadata = {
  title: "MOHR & MORE — Eigene Firmen, ein System",
  description:
    "MOHR & MORE ist eine Gruppe eigener Firmen, betrieben mit dem Zero-Human-Company-Rahmen von Zeronomy.tech: 272 KI-Agenten in 15 Abteilungen für Vertrieb, Marketing, Support und Backoffice.",
  openGraph: {
    title: "MOHR & MORE — Eigene Firmen, ein System",
    description:
      "Eigene Firmen, betrieben mit dem Zero-Human-Company-Rahmen von Zeronomy.tech: 272 KI-Agenten in 15 Abteilungen.",
    url: "https://mohr-more.biz/",
    siteName: "MOHR & MORE",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "https://mohr-more.biz/og-image.webp",
        width: 1200,
        height: 630,
        alt: "MOHR & MORE — Eigene Firmen, ein System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MOHR & MORE — Eigene Firmen, ein System",
    description:
      "Eigene Firmen, betrieben mit dem Zero-Human-Company-Rahmen von Zeronomy.tech: 272 KI-Agenten in 15 Abteilungen.",
    images: ["https://mohr-more.biz/og-image.webp"],
  },
  robots: { index: true, follow: true },
};

export default function StageLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <FontStylesheets />
      </head>
      <body className="stage-root">
        <a className="mm-skip-link" href="#main">
          Zum Hauptinhalt springen
        </a>

        <StageHeader />

        {children}

        <footer className="stage-footer">
          <div className="stage-footer__inner">
            <div className="stage-footer__meta">
              <span>© 2026 MOHR &amp; MORE BUSINESS</span>
              <span className="stage-footer__note">
                Zero Human Company · Rahmen von{" "}
                <a href={ZERONOMY_URL} target="_blank" rel="noopener noreferrer">
                  Zeronomy.tech
                </a>
              </span>
            </div>
            <nav className="stage-footer__nav" aria-label="Weitere Seiten">
              <a href="/">Startseite</a>
              {STAGE_PAGES.map((page) => (
                <a key={page.href} href={page.href}>
                  {page.label}
                </a>
              ))}
            </nav>
            <div className="stage-footer__legal">
              <a href="/impressum">Impressum</a>
              <a href="/datenschutz">Datenschutz</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
