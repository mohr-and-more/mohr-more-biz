import type { Metadata } from "next";
import { StageAboutPage } from "@/components/stage-about-page";
import { SITE } from "@/data/services";

const PAGE_URL = `${SITE.url}/en/about`;

/** /en/about — people and own companies, same component as /ueber-uns with `lang="en"`. */
export const metadata: Metadata = {
  title: "About us",
  description:
    "Gregor Mohr and Gunnar Mohr lead MOHR & MORE. What already runs without humans here: our own companies such as TerminTelefon.de, VOcura.me™, Trabusco and Alles10Euro.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      de: `${SITE.url}/ueber-uns`,
      en: PAGE_URL,
      "x-default": `${SITE.url}/ueber-uns`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE.name,
    title: "About us | MOHR & MORE",
    description:
      "Gregor Mohr and Gunnar Mohr lead MOHR & MORE — and what already runs without humans in our own companies.",
    images: [
      {
        url: `${SITE.url}/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "MOHR & MORE — About us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About us | MOHR & MORE",
    description:
      "Gregor Mohr and Gunnar Mohr lead MOHR & MORE — and what already runs without humans in our own companies.",
    images: [`${SITE.url}/og-image.webp`],
  },
  robots: { index: true, follow: true },
};

/** BreadcrumbList JSON-LD (EN) — Home > About us. */
function BreadcrumbJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/en` },
      { "@type": "ListItem", position: 2, name: "About us", item: PAGE_URL },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function EnAbout() {
  return (
    <>
      <BreadcrumbJsonLd />
      <StageAboutPage lang="en" />
    </>
  );
}
