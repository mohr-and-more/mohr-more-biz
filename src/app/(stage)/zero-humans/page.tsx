import type { Metadata } from "next";
import { StageZeroHumansPage } from "@/components/stage-zero-humans-page";
import { GROUP_FIRMS, STAGE_DATA } from "@/components/stage-data";

/**
 * Zero Humans /zero-humans — die Zero Human Company im Designsystem der
 * Startseite. Ersetzt die alte Seite.
 */
export const metadata: Metadata = {
  title: "Zero Humans — Die Zero Human Company | MOHR & MORE",
  description: `${STAGE_DATA.agentCount} KI-Agenten in ${STAGE_DATA.departments.length} Abteilungen, ${GROUP_FIRMS.length} eigene Firmen, die Unternehmer und Human in the loop: die Zero Human Company von MOHR & MORE.`,
  alternates: { canonical: "https://mohr-more.biz/zero-humans" },
};

export default function Page() {
  return <StageZeroHumansPage />;
}
