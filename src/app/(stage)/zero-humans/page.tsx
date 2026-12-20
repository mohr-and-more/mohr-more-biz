import type { Metadata } from "next";
import { StageZeroHumansPage } from "@/components/stage-zero-humans-page";

/**
 * Zero Humans /zero-humans — der Zero-Human-Company-Rahmen im Designsystem der
 * Startseite. Ersetzt die alte Seite; führt zu Zeronomy.tech.
 */
export const metadata: Metadata = {
  title: "Zero Humans — Zero Human Company | MOHR & MORE",
  description:
    "Zero Human Company: Zero Economy — keine Stellen, keine Gehaltskosten für operative Arbeit, KI-Agenten statt Mitarbeiter. Rahmen von Zeronomy.tech. MOHR & MORE arbeitet damit.",
  alternates: { canonical: "https://mohr-more.biz/zero-humans" },
};

export default function Page() {
  return <StageZeroHumansPage />;
}
