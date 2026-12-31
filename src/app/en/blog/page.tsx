import type { Metadata } from "next";
import { BlogPage } from "@/components/blog-page";
import { SITE } from "@/data/services";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on AI, automation and entrepreneurship. Practical, well-researched, independent.",
  alternates: {
    canonical: `${SITE.url}/en/blog`,
    languages: {
      de: `${SITE.url}/blog`,
      en: `${SITE.url}/en/blog`,
      "x-default": `${SITE.url}/blog`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE.url}/en/blog`,
    siteName: SITE.name,
    title: "Blog — MOHR & MORE",
    description: "Insights on AI, automation and entrepreneurship. Practical, well-researched, independent.",
    images: [{ url: `${SITE.url}/og-image.webp`, width: 1200, height: 630, alt: "MOHR & MORE Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — MOHR & MORE",
    description: "Insights on AI, automation and entrepreneurship.",
    images: [`${SITE.url}/og-image.webp`],
  },
};

export default function Page() {
  return (
    <main id="main">
      <BlogPage />
    </main>
  );
}
