import type { Metadata } from "next";
import { FontStylesheets } from "@/components/font-stylesheets";
import { I18nProvider } from "@/components/i18n-provider";
import { StageFooter } from "@/components/stage-footer";
import { StageHeader } from "@/components/stage-header";
import { SITE } from "@/data/services";
import "../globals.css";
import "../design-system.css";
import "../(stage)/stage.css";

/**
 * /en/* — English root layout in the stage design.
 *
 * This is a root layout: no layout sits above it, so it alone defines
 * `<html lang="en">` and `<body>` for the English tree. The German tree has its
 * own root layouts in `src/app/(stage)/layout.tsx` and `src/app/(de)/layout.tsx`;
 * navigating between the two triggers a full page load, which is expected and
 * keeps the document language correct in the static export.
 *
 * The header, footer and the core pages (home, about, contact) are bilingual
 * components that receive `lang="en"`. The intermediate pages (services,
 * references, blog, legal, privacy) read the language from the I18nProvider,
 * which is pinned to English here — the URL decides, no detection.
 *
 * `alternates` live on the pages, not here: canonical and hreflang differ per route.
 */
export const metadata: Metadata = {
  title: {
    default: "MOHR & MORE — Commerce. Technology. Execution.",
    template: "%s | MOHR & MORE",
  },
  description:
    "Commerce. Technology. Execution. We build companies that scale like software — Gregor Mohr brings trade reality, Gunnar Mohr brings AI-driven execution. Cologne, Germany.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
  },
  robots: { index: true, follow: true },
};

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <FontStylesheets />
      </head>
      <body className="stage-root">
        <I18nProvider initial="en">
          <a className="mm-skip-link" href="#main">
            Skip to main content
          </a>

          <StageHeader lang="en" />

          {children}

          <StageFooter lang="en" />
        </I18nProvider>
      </body>
    </html>
  );
}
