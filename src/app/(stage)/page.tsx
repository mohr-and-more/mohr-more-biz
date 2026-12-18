import type { Metadata } from "next";
import { StageHomePage } from "@/components/stage-home-page";

/**
 * Startseite / — Positionierung "Zero Human Company".
 * Ersetzt die alte Startseite; die Vorschau /stage leitet hierher um.
 */
export const metadata: Metadata = {
  description:
    "MOHR & MORE ist die Zero Human Company: eigene Firmen, betrieben von 272 KI-Agenten in 15 Abteilungen. Einsatzgebiete für Ihr Unternehmen: Leadgenerierung, Social Media, Kundensupport, Buchhaltung und mehr.",
  alternates: { canonical: "https://mohr-more.biz/" },
};

export default function Page() {
  return <StageHomePage />;
}
