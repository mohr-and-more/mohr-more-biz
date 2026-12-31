/**
 * MOHR & MORE — English case-study content.
 *
 * Mirrors `CASE_STUDIES` in `src/data/cases.ts` field by field (slug, branch,
 * stats, narrative, details, tags, quote). Figures, client descriptions and
 * testimonials are translations of the German source — no new claims.
 */

import type { CaseStudy } from "./cases";

export const CASE_STUDIES_EN: CaseStudy[] = [
  {
    slug: "mittelstand",
    title: "Strategy consulting for a mid-sized component manufacturer",
    branch: "mittelstand",
    branchLabel: "SME",
    client: "Mid-sized component manufacturer, 240 employees, NRW",
    duration: "6 months",
    stats: [
      { label: "Website conversion", value: "+38", suffix: "%" },
      { label: "Project duration", value: "6", suffix: " mo." },
      { label: "Pipeline value generated", value: "2.1", suffix: "M €" },
    ],
    problem:
      "The client had a solid product portfolio but no clear market positioning. Marketing and sales activities ran side by side without clarity on which channels actually produced qualified inquiries. Revenue had stagnated for two years, and management was urgently looking for a lever to restart growth.",
    solution:
      "In a 6-week sprint we ran market analysis, competitor research and customer interviews. The result was a clearly prioritized go-to-market strategy with defined target segments, a new positioning and an aligned sales process. We then supported the first three quarters operationally — from the pitch deck to the CRM pipeline.",
    details: [
      "Market and competitor analysis with SWOT profile",
      "Customer journey audit across all touchpoints",
      "New positioning against three main competitors",
      "Revised pitch deck for the management board",
      "Introduction of a structured CRM workflow",
      "Sales enablement: 4 workshops with inside and field sales",
      "Quarterly steering board meetings for 6 months",
    ],
    tags: ["B2B", "SME", "Sales", "Reporting", "Workflow"],
    quote:
      "MOHR & MORE helped us finally address our market clearly. The new strategy feeds directly into our revenue.",
  },
  {
    slug: "handwerk",
    title: "Digitalization in the trades — from order to invoice",
    branch: "handwerk",
    branchLabel: "Crafts",
    client: "SHK trade network, 5 locations, southern Germany",
    duration: "9 months",
    stats: [
      { label: "Administrative effort", value: "-52", suffix: "%" },
      { label: "Project duration", value: "9", suffix: " mo." },
      { label: "Quote error rate", value: "-71", suffix: "%" },
    ],
    problem:
      "A trades business with five locations worked entirely on paper. Quotes were written by hand, material orders were placed by phone, and invoicing regularly took 4 to 6 weeks. The owning family spent more time on administration than with customers — and the business grew faster than the processes could handle.",
    solution:
      "We introduced a lean, mobile-first workflow solution: digital order capture in the service van, automatic material ordering through an API interface to the wholesaler, and an end-to-end workflow from first conversation to invoice. In parallel we connected all five locations to a single CRM.",
    details: [
      "Mobile order capture directly in the service van (tablet)",
      "API integration with the wholesaler for automatic material ordering",
      "End-to-end workflow: quote → order → material → invoice",
      "Unified CRM for all 5 locations with role-based access",
      "Training for 28 technicians in 3 waves",
      "Quarterly bottleneck optimization based on real data",
    ],
    tags: ["Crafts", "Mobile", "Workflow", "API", "Training"],
    quote:
      "In the first three months we saved 30 hours of administration per week. That changed everything for us.",
  },
  {
    slug: "logistik",
    title: "Process optimization in logistics — 98% on-time delivery",
    branch: "logistik",
    branchLabel: "Logistics",
    client: "Mid-sized logistics provider, 80 vehicles, DACH region",
    duration: "12 months",
    stats: [
      { label: "On-time delivery", value: "+18", suffix: " pp" },
      { label: "Project duration", value: "12", suffix: " mo." },
      { label: "Fuel costs", value: "-12", suffix: "%" },
    ],
    problem:
      "On-time delivery at a logistics provider with 80 vehicles stood at 82%, well below the industry average. Dispatch worked with three parallel tools and Excel lists, which led to double bookings, wrong routes and overloaded drivers. Customers were threatening contractual penalties.",
    solution:
      "We consolidated dispatch onto a central platform and connected the three existing systems through middleware. Real-time routing, automatic route planning and a live dashboard for dispatchers reduced response time from minutes to seconds. We accompanied the roll-out in 4 phases over 12 months.",
    details: [
      "Middleware between 3 existing systems (TMS, fleet, CRM)",
      "Real-time routing with traffic data and time-window optimization",
      "Automated route planning based on historical data",
      "Live dispatch dashboard for 8 dispatchers",
      "Training program for 35 employees over 3 months",
      "Quarterly KPI reviews and incremental optimization",
    ],
    tags: ["Logistics", "API", "Workflow", "Reporting", "Training"],
  },
];

export function getCaseEn(slug: string): CaseStudy | undefined {
  return CASE_STUDIES_EN.find((c) => c.slug === slug);
}
