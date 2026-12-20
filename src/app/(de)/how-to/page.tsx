import type { Metadata } from "next";
import { HowToPage } from "@/components/how-to-page";

export const metadata: Metadata = {
  title: "How-To — Paperclip Gebrauchsanleitung | MOHR & MORE",
  description:
    "Schritt-für-Schritt-Anleitung: Wie man mit Paperclip arbeitet. Aufgaben erstellen, Agenten steuern, Projekte verwalten.",
  alternates: {
    canonical: "https://mohr-more.biz/how-to",
  },
  openGraph: {
    title: "How-To — Paperclip | MOHR & MORE",
    description: "Gebrauchsanleitung für Paperclip — die KI-Agenten-Orchestrierungsplattform",
    images: [
      {
        url: "https://mohr-more.biz/og-image.webp",
        width: 1200,
        height: 630,
        alt: "MOHR & MORE How-To",
      },
    ],
  },
};

export default function Page() {
  return <HowToPage />;
}
