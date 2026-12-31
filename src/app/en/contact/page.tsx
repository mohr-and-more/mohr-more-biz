import type { Metadata } from "next";
import { StageContactPage } from "@/components/stage-contact-page";
import { SITE } from "@/data/services";

const PAGE_URL = `${SITE.url}/en/contact`;

/**
 * /en/contact — English contact page in the stage design.
 * Same component as /kontakt with `lang="en"`; the shared ContactForm posts to
 * the same endpoint as the German page.
 */
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book an intro call, request a pilot or send a message: info@mohr-more.biz, contact form, reply within 24 hours. MOHR & MORE, Cologne.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      de: `${SITE.url}/kontakt`,
      en: PAGE_URL,
      "x-default": `${SITE.url}/kontakt`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE.name,
    title: "Contact | MOHR & MORE",
    description:
      "Book an intro call, request a pilot or send a message. We reply within 24 hours.",
    images: [
      {
        url: `${SITE.url}/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "MOHR & MORE — Contact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | MOHR & MORE",
    description: "Book an intro call, request a pilot or send a message. We reply within 24 hours.",
    images: [`${SITE.url}/og-image.webp`],
  },
  robots: { index: true, follow: true },
};

/**
 * LocalBusiness JSON-LD with email and opening hours only — no address or
 * phone: the project has no verified values for them.
 */
function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.url}#business`,
    name: SITE.name,
    url: SITE.url,
    description:
      "A group of its own companies, run on the Zero Human Company framework by Zeronomy.tech.",
    email: "info@mohr-more.biz",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: { "@type": "Country", name: "DE" },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "info@mohr-more.biz",
        availableLanguage: ["English", "German"],
      },
    ],
    inLanguage: "en",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** BreadcrumbList JSON-LD (EN) — Home > Contact. */
function BreadcrumbJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/en` },
      { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Page() {
  return (
    <>
      <LocalBusinessJsonLd />
      <BreadcrumbJsonLd />
      <StageContactPage lang="en" />
    </>
  );
}
