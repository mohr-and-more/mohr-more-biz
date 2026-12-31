import type { Metadata } from "next";
import { StageHomePage } from "@/components/stage-home-page";

/**
 * Startseite / — MOHR & MORE als Gruppe eigener Firmen.
 * Ersetzt die alte Startseite; die Vorschau /stage leitet hierher um.
 */
export const metadata: Metadata = {
  description:
    "MOHR & MORE ist eine Gruppe eigener Firmen, betrieben mit dem Zero-Human-Company-Rahmen von Zeronomy.tech: 272 KI-Agenten in 15 Abteilungen für Vertrieb, Marketing, Support und Backoffice.",
  alternates: {
    canonical: "https://mohr-more.biz/",
    languages: {
      de: "https://mohr-more.biz/",
      en: "https://mohr-more.biz/en",
      "x-default": "https://mohr-more.biz/",
    },
  },
};

export default function Page() {
  return <StageHomePage />;
}
