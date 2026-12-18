import type { Metadata } from "next";
import { StageTeamPage } from "@/components/stage-team-page";
import { STAGE_DATA } from "@/components/stage-data";

/**
 * Das KI-Team /zero-humans/team — alle Agenten als Pixelporträts.
 * Ersetzt die alte Teamseite.
 */
export const metadata: Metadata = {
  title: `Das KI-Team — ${STAGE_DATA.agentCount} Agenten | MOHR & MORE`,
  description: `Alle ${STAGE_DATA.agentCount} KI-Agenten von MOHR & MORE als Pixelporträts. Jeder Kopf wählbar — mit Rolle, Abteilung und Hierarchie-Ebene.`,
  alternates: { canonical: "https://mohr-more.biz/zero-humans/team" },
};

export default function Page() {
  return <StageTeamPage />;
}
