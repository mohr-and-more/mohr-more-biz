/**
 * MOHR & MORE — English service content.
 *
 * Mirrors the German `SERVICES` in `src/data/services.ts` field by field so the
 * EN routes render English titles, intros, problem/solution/outcome blocks,
 * bullets and FAQs instead of German copy. Slugs, icons and the number of
 * bullets/FAQs stay identical; the facts and figures are translations of the
 * German source, not new claims.
 */

import type { Service } from "./services";

export const SERVICES_EN: Service[] = [
  {
    slug: "beratung",
    title: "Strategy Consulting",
    shortLabel: "Consulting",
    icon: "compass",
    intro:
      "We analyze your current market position, identify the biggest levers and deliver a data-based strategy your team can execute from day one.",
    problem:
      "An unclear market position, fragmented data and missing decision foundations cause budgets to evaporate without impact.",
    solution:
      "We combine market analysis, competitor research and a data audit into a clearly prioritized action plan with quick wins and long-term initiatives.",
    outcome:
      "A clear growth strategy, a prioritized roadmap and a binding business case you can use to justify investments.",
    bullets: [
      "Market and competitor analysis incl. SWOT",
      "Customer journey audit across all touchpoints",
      "Data audit: what data do you have, what is missing?",
      "Quick-win identification within 2 weeks",
      "Action roadmap with clear responsibilities",
      "Investment planning and business case",
    ],
    faqs: [
      {
        question: "How long does a consulting engagement at MOHR & MORE take?",
        answer:
          "A classic strategy consulting engagement takes 4 to 8 weeks. We deliver quick wins in the first two weeks, then the full roadmap. If needed, we can also work in shorter intervals (2-week sprints).",
      },
      {
        question: "What does strategy consulting cost?",
        answer:
          "The investment depends on scope and depth. We work with fixed-price packages that scale with the number of analysis modules. An initial call and a non-binding quote are free of charge.",
      },
      {
        question: "Which industries does MOHR & MORE work with?",
        answer:
          "Our focus is on mid-sized B2B companies in retail, logistics, crafts and manufacturing. We bring experience from more than 50 projects in these segments.",
      },
      {
        question: "Do I receive a written strategy document at the end?",
        answer:
          "Yes. You receive a complete strategy report (PDF + editable Markdown), the roadmap as a prioritized backlog list and, on request, a presentation for your management board or advisory council.",
      },
    ],
  },
  {
    slug: "umsetzung",
    title: "Digitalization & Implementation",
    shortLabel: "Implementation",
    icon: "wrench",
    intro:
      "We translate strategy into working solutions — from workflow automation to custom software. Fast, measurable and without friction.",
    problem:
      "Manual processes, isolated solutions and missing integration cost time, money and nerves every day — and brake your growth.",
    solution:
      "We build pragmatic workflow automations, integrate your tools and implement tailor-made software that makes your teams more productive immediately.",
    outcome:
      "Up to 50% less administrative effort, measurably faster lead times and relieved teams that focus on value-adding work.",
    bullets: [
      "Workflow automation (RPA, API integrations, low-code)",
      "ERP and CRM integration with your existing systems",
      "Custom software development (web, mobile, backend)",
      "Data pipelines and reporting dashboards",
      "Training and enablement for your team",
      "Ongoing quality assurance and success measurement",
    ],
    faqs: [
      {
        question: "Which technologies does MOHR & MORE use for implementation?",
        answer:
          "We are technology-neutral and choose the stack by requirement: TypeScript/React on the web, Python for data pipelines, Node.js for APIs, n8n or dedicated RPA tools for automation. For standard software we recommend proven SaaS solutions instead of custom builds where that makes sense.",
      },
      {
        question: "How does an implementation project actually run?",
        answer:
          "After the strategy phase we start with a 2-week sprint to validate the architecture. We then work in 4-week increments with regular reviews. You see a working result every sprint, not only at the end of the project.",
      },
      {
        question: "Can we also work with our own IT team?",
        answer:
          "Yes, that is often the case. We take on the architecture, the critical integration points and the enablement, while your team handles routine tasks itself. That builds sustainable in-house capability.",
      },
      {
        question: "What happens after the project ends?",
        answer:
          "You receive full documentation, training materials and, on request, a maintenance contract. Many clients choose ongoing optimization (see Maintenance) to keep the solution current.",
      },
    ],
  },
  {
    slug: "wartung",
    title: "Ongoing Maintenance & Optimization",
    shortLabel: "Maintenance",
    icon: "shield",
    intro:
      "Software is alive. We keep your solutions current, secure and performant — and evolve them with your business instead of letting them age.",
    problem:
      "Solutions that are not actively maintained become slow, insecure and eventually unmaintainable. Missing updates end up costing more than maintenance ever would have.",
    solution:
      "We offer plannable maintenance packages with defined response times, regular security updates and continuous optimization of your tools.",
    outcome:
      "Plannable costs, high availability and continuous improvement instead of unpleasant surprises — your solution stays an investment, not a risk.",
    bullets: [
      "Security updates and dependency management",
      "Performance monitoring and bottleneck analysis",
      "Backup and recovery strategy",
      "Incremental feature extensions",
      "Quarterly health reports with recommendations",
      "Defined SLA response times (4h / 24h / 72h)",
    ],
    faqs: [
      {
        question: "Which SLA tiers does MOHR & MORE offer?",
        answer:
          "Three tiers: Bronze (response within 72h, business hours), Silver (response within 24h, business hours) and Gold (response within 4h, 24/7). Every tier includes a monthly allowance of development hours for small extensions.",
      },
      {
        question: "Can we cancel at any time or adjust the scope?",
        answer:
          "Yes. Maintenance contracts have a minimum term of three months and can be canceled monthly afterwards. We adjust the scope (hours, SLA, service components) together every quarter.",
      },
      {
        question: "What if our existing solution was not built by MOHR & MORE?",
        answer:
          "No problem. We also maintain and extend solutions from other providers. The prerequisite is an initial health check (2–5 days), which we offer at a fixed price.",
      },
      {
        question: "Do we receive regular reports?",
        answer:
          "Yes. You get a short monthly status report and a detailed quarterly health report with performance data, security audit, recommendations and an outlook on the next steps.",
      },
    ],
  },
  // ===== Three additional overview cards (same as the German data) =====
  {
    slug: "automatisierung",
    title: "Workflow Automation",
    shortLabel: "Automation",
    icon: "zap",
    intro:
      "We identify and automate repetitive processes so your teams can focus on value-adding work.",
    problem:
      "Manual data transfer, copy-paste between tools and time-consuming routine tasks tie up qualified employees who are needed for strategic work.",
    solution:
      "We analyze your recurring processes, identify the biggest levers and implement automations — from simple email workflows to complex API integrations.",
    outcome:
      "Hours of routine work per week disappear, error rates drop, and your employees gain capacity for what really counts.",
    bullets: [
      "Process mining and effort analysis",
      "Tool stack audit (which tools, which interfaces?)",
      "Low-code and RPA implementation",
      "API integrations between existing systems",
      "Monitoring and error handling",
    ],
    faqs: [
      {
        question: "How quickly do we see first results?",
        answer:
          "For classic workflow automations we deliver a first working solution within 2 weeks. We measure the impact together after 30 and 90 days.",
      },
      {
        question: "Does this also work with our legacy systems?",
        answer:
          "Yes. We have experience connecting older ERP, CRM and industry software — even without official APIs. Where necessary, we use proven RPA tools as a bridge.",
      },
    ],
  },
  {
    slug: "schulung",
    title: "Team Training & Enablement",
    shortLabel: "Training",
    icon: "graduation",
    intro:
      "We enable your teams to use new tools and processes confidently — with tailored training instead of generic online courses.",
    problem:
      "New software is introduced, but nobody uses it properly. Training materials gather dust, and after six months everyone is back to Excel and email.",
    solution:
      "We develop training that is tailored to your tools, processes and roles — as a workshop series, video tutorial library or hands-on coaching.",
    outcome:
      "Faster adoption, fewer support requests and teams that can develop new solutions independently.",
    bullets: [
      "Needs analysis and role-based curriculum",
      "On-site and remote workshops",
      "Video tutorials and micro-learning content",
      "Hands-on coaching on the job",
      "Knowledge base for lasting knowledge transfer",
    ],
    faqs: [
      {
        question: "How large should training groups be?",
        answer:
          "4–8 participants per workshop is ideal. For larger groups we recommend several parallel sessions with different role focuses.",
      },
      {
        question: "Do you also create training material we can reuse internally?",
        answer:
          "Yes. All training is documented, and you receive editable materials (Markdown, Keynote/PowerPoint, video recordings) that you can keep using internally.",
      },
    ],
  },
  {
    slug: "strategie",
    title: "Go-to-Market & Growth",
    shortLabel: "Strategy",
    icon: "chess",
    intro:
      "We develop a go-to-market strategy with you that genuinely fits your product, your customers and your capacity — and we help execute the first steps.",
    problem:
      "Many companies do not know how to place their product or service efficiently in the market. Marketing and sales do not work together, and the market is not reached.",
    solution:
      "We analyze your target segments, develop positioning and pricing, and design a go-to-market plan that brings sales, marketing and product together.",
    outcome:
      "Clear market positioning, validated target segments and a concrete plan to fill your pipeline over the next 6 months.",
    bullets: [
      "Target group and segment analysis (TAM / SAM / SOM)",
      "Positioning and value proposition design",
      "Pricing strategy and packaging",
      "Channel and partner selection",
      "Launch plan with milestones and KPIs",
    ],
    faqs: [
      {
        question: "Is this only for B2B or also for B2C?",
        answer:
          "Our focus is B2B. For B2C we refer suitable partners from our network on request. We say openly when we are not the right fit.",
      },
      {
        question: "How long does a go-to-market development take?",
        answer:
          "A complete GTM development takes 6 to 10 weeks. If needed, we deliver a validated positioning after 3 weeks as a first milestone you can already work with.",
      },
    ],
  },
];

export function getServiceEn(slug: string): Service | undefined {
  return SERVICES_EN.find((s) => s.slug === slug);
}
