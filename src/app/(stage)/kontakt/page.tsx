import type { Metadata } from "next";
import { StageContactPage } from "@/components/stage-contact-page";

/**
 * Kontakt /kontakt — Erstgespräch, Pilot und Formular im Designsystem der
 * Startseite. Ersetzt die alte Kontaktseite.
 */
export const metadata: Metadata = {
  title: "Kontakt — Erstgespräch & Pilot | MOHR & MORE",
  description:
    "Erstgespräch vereinbaren, Pilot anfragen oder Nachricht schreiben: info@mohr-more.biz, Formular, Antwort binnen 24 Stunden. MOHR & MORE, Köln.",
  alternates: {
    canonical: "https://mohr-more.biz/kontakt",
    languages: {
      de: "https://mohr-more.biz/kontakt",
      en: "https://mohr-more.biz/en/contact",
      "x-default": "https://mohr-more.biz/kontakt",
    },
  },
};

export default function Page() {
  return <StageContactPage />;
}
