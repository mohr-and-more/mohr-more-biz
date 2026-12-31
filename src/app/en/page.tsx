import type { Metadata } from "next";
import { StageHomePage } from "@/components/stage-home-page";
import { SITE } from "@/data/services";

const PAGE_URL = `${SITE.url}/en`;

/**
 * /en — English home page in the stage design.
 *
 * Same component as the German start page, switched to English via `lang`.
 * The German page is the x-default of this pair.
 */
export const metadata: Metadata = {
  title: { absolute: "MOHR & MORE — Commerce. Technology. Execution." },
  description:
    "MOHR & MORE is a group of its own companies, run on the Zero Human Company framework by Zeronomy.tech: 272 AI agents in 15 departments for sales, marketing, support and back office.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      de: `${SITE.url}/`,
      en: PAGE_URL,
      "x-default": `${SITE.url}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE.name,
    title: "MOHR & MORE — Commerce. Technology. Execution.",
    description:
      "A group of its own companies, run on the Zero Human Company framework by Zeronomy.tech: 272 AI agents in 15 departments.",
    images: [
      {
        url: `${SITE.url}/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "MOHR & MORE — Commerce. Technology. Execution.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MOHR & MORE — Commerce. Technology. Execution.",
    description:
      "A group of its own companies, run on the Zero Human Company framework by Zeronomy.tech.",
    images: [`${SITE.url}/og-image.webp`],
  },
  robots: { index: true, follow: true },
};

/**
 * Organization + WebSite JSON-LD for the EN home.
 * Reuses the @id of the German page so search engines merge the DE/EN entities.
 */
function OrganizationJsonLdEn() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}#organization`,
        name: "MOHR & MORE",
        url: SITE.url,
        logo: `${SITE.url}/og-image.webp`,
        description:
          "A group of its own companies, run on the Zero Human Company framework by Zeronomy.tech.",
        founder: [
          { "@type": "Person", name: "Gregor Mohr" },
          { "@type": "Person", name: "Gunnar Mohr" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "info@mohr-more.biz",
            availableLanguage: ["English", "German"],
          },
        ],
        sameAs: ["https://linkedin.com/in/gregormohr", "https://linkedin.com/in/gunmo"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}#website`,
        url: SITE.url,
        name: SITE.name,
        inLanguage: ["de-DE", "en-US"],
        publisher: { "@id": `${SITE.url}#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** BreadcrumbList JSON-LD (EN home — single-item root breadcrumb). */
function BreadcrumbJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: PAGE_URL }],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function EnHome() {
  return (
    <>
      <OrganizationJsonLdEn />
      <BreadcrumbJsonLd />
      <StageHomePage lang="en" />
    </>
  );
}
