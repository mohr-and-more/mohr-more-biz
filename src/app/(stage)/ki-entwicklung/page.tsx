import type { Metadata } from "next";
import { StageKiPage } from "@/components/stage-ki-page";

/**
 * KI Entwicklung /ki-entwicklung — Engineering-Sparte im Designsystem der
 * Startseite. Ersetzt die alte Seite.
 */
export const metadata: Metadata = {
  title: "KI Entwicklung — Sparten & Engineering | MOHR & MORE",
  description:
    "AI Agents, Full-Stack-Entwicklung, Cloud-Architektur und Automation bei MOHR & MORE. LazyCode⋮Cologne ist die Software-Sparte.",
  alternates: { canonical: "https://mohr-more.biz/ki-entwicklung" },
};

export default function Page() {
  return <StageKiPage />;
}
