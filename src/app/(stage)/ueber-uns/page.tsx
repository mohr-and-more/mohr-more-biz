import type { Metadata } from "next";
import { StageAboutPage } from "@/components/stage-about-page";

/**
 * Über uns /ueber-uns — Personen und eigene Firmen.
 * Ersetzt die alte Seite /de/ueber-uns; /de/ueber-uns leitet hierher um.
 */
export const metadata: Metadata = {
  title: "Über uns — Menschen und Firmen | MOHR & MORE",
  description:
    "Gregor Mohr und Gunnar Mohr führen MOHR & MORE. Was bei uns schon ohne Menschen läuft: eigene Firmen wie TerminTelefon.de, VOcura.me™, Trabusco und Alles10Euro.",
  alternates: {
    canonical: "https://mohr-more.biz/ueber-uns",
    languages: {
      de: "https://mohr-more.biz/ueber-uns",
      en: "https://mohr-more.biz/en/about",
      "x-default": "https://mohr-more.biz/ueber-uns",
    },
  },
};

export default function Page() {
  return <StageAboutPage />;
}
