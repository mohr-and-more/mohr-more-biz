/**
 * Content of the Zeronomy website (English).
 *
 * Same structure as content.de.mjs. Wording follows the English pages of
 * MOHR & MORE (stage-home-page.tsx, stage-zero-humans-page.tsx) so both sites
 * tell the same story. Placeholders such as {agents} are filled by
 * `scripts/build-zeronomy.mjs` from the shared data sources.
 */
const en = {
  lang: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  ogLocaleAlt: "de_DE",

  meta: {
    title: "Zeronomy.tech — Zero Human Company",
    description:
      "Zeronomy.tech is the company behind the Zero Human Company: AI agents carry the operational work, people decide. {agents} agents in {departments} departments.",
    siteName: "Zeronomy.tech",
    themeColor: "#0b0e0f",
  },

  header: {
    brandTitle: "Zeronomy.tech — Zero Human Company",
    brandName: "ZERONOMY",
    brandTagline: "ZERO HUMAN COMPANY",
    skip: "Skip to main content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    navLabel: "Sections",
    cta: "Intro call",
    langLabel: "Language",
  },

  nav: [
    { href: "#prinzip", label: "Principle" },
    { href: "#system", label: "System" },
    { href: "#einsatzgebiete", label: "Use cases" },
    { href: "#ablauf", label: "Process" },
    { href: "#beleg", label: "Proof" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    label: "Zero Human Company // framework by Zeronomy.tech",
    titleHtml:
      'Agents do the work.<br>People <span class="stage-page-title__accent">decide.</span>',
    intro:
      "Zeronomy.tech is the company behind the Zero Human Company: a framework for businesses where AI agents carry the operational work. People set the goals, review the results and approve critical steps.",
    primary: { href: "#kontakt", label: "Book an intro call" },
    secondary: { href: "#prinzip", label: "See the principle" },
    stats: [
      { value: "{agents}", label: "AI agents" },
      { value: "{departments}", label: "Departments" },
      { value: "{levels}", label: "Levels" },
      { value: "{firms}", label: "Own companies" },
    ],
    note: "For a single process, a small agent team starts. It grows with the task and with measurement — the rest of the system stays in the background.",
  },

  demo: {
    aria: "Example flow in the agent system",
    bar: "zero human company · flow",
    barEnd: "Example",
    prompt: "request --flow",
    tabsLabel: "Example requests from the use cases",
    tabs: [
      {
        label: "Sales",
        request:
          "Research suitable companies, write a first outreach message and propose an appointment.",
      },
      {
        label: "Customer support",
        request:
          "Check the order status, process a return and hand an edge case over to a person with context.",
      },
      {
        label: "Telephony",
        request: "Answer the call, capture the request, book and confirm the appointment.",
      },
    ],
    requestLabel: "Request",
    stepsLabel: "Steps in the flow",
    steps: [
      { label: "Request", text: "A request arrives: task, rules and limits are defined." },
      { label: "Understand", text: "The agent classifies the request, checks the rules and picks the matching flow." },
      { label: "Execute", text: "The agent does the steps it has permissions for. Every step is logged." },
      { label: "Verify", text: "The result is checked against rules and the metric. Departments check one another." },
      { label: "Approval", text: "Critical steps wait for a person. The action becomes binding only after approval." },
    ],
    replay: "Play the flow",
    replayAgain: "Play again",
    idleStatus: "Five steps. The last one belongs to a person.",
    foot: 'control: <span class="stage-term__ok">human in the loop</span>',
  },

  principle: {
    kicker: "The principle",
    title: "Three roles. One operation.",
    intro:
      "The Zero Human Company separates three things that usually sit in the same org chart: the work, the decision and the rules in between.",
    columns: [
      {
        label: "The human",
        word: "Human.",
        text: "Sets the goals, reviews the results and carries the responsibility. Critical steps run only after human confirmation — the owners set the limits.",
      },
      {
        label: "The agents",
        word: "Agents.",
        text: "Take over the operational work: research, reporting, proposal preparation, customer communication, monitoring. They work around the clock — without a closing time.",
      },
      {
        label: "The framework",
        word: "Framework.",
        text: "Zeronomy.tech gives the collaboration structure: roles, departments, permissions, log and escalation. That is how agents become an operation.",
      },
    ],
    band: {
      kicker: "Zero Economy",
      title: "No headcount, no salary cost for operational work.",
      text: "Zero Economy means: AI agents do the work, people keep responsibility. The system scales with tasks and measurement — not with new hires.",
      points: [
        { title: "Always on", text: "The system takes requests, books appointments and confirms them — without anyone sitting next to it." },
        { title: "Knowledge stays in the system", text: "Roles, tasks and departments are documented in the agent directory." },
        { title: "Grows with the task", text: "A small agent team starts for one process. It grows with measurement, not with a catalogue." },
      ],
    },
  },

  system: {
    kicker: "The system",
    title: "What defines the framework.",
    intro:
      "Not a single bot, but an operation: {agents} AI agents in {departments} departments for sales, marketing, support and back office. Every department has tasks, responsibilities and an escalation path.",
    pillars: [
      { icon: "🛡", title: "Redundancy built in", text: "{agents} agents in {departments} departments. If one agent fails, another from the directory takes over." },
      { icon: "🧬", title: "Knowledge in the system", text: "Roles, tasks and departments are documented in the agent directory." },
      { icon: "🎯", title: "Human in the loop", text: "Critical steps run only after human confirmation. The owners set the limits." },
      { icon: "🔐", title: "Self-securing", text: "{securityAgents} agents in the IT Security department — with penetration testing, threat intelligence, forensics and SOC." },
      { icon: "🕐", title: "Always reachable", text: "The system takes requests, books appointments and confirms them — without anyone sitting next to it." },
      { icon: "📈", title: "Grows with the task", text: "A small agent team starts for one process. It grows with measurement, not with a catalogue." },
      { icon: "🔄", title: "Self-improving", text: "Departments supply, check and correct one another — as in a grown company." },
      { icon: "🏢", title: "Own companies as proof", text: "{firms} own companies of the group work with the framework — including TerminTelefon.de, VOcura.me™ and Trabusco." },
    ],
    deptsTitle: "Departments in the directory",
    deptsNote:
      "Excerpt from the MOHR & MORE agent directory — the same source as the team page. Levels: {levelsList}.",
  },

  useCases: {
    kicker: "Use cases",
    title: "What the system takes over.",
    intro:
      "Six tasks the system can take over for a company — with what the system does and what stays with the human.",
    systemLabel: "The system",
    humanLabel: "The human",
    items: [
      {
        no: "01",
        title: "Lead generation & sales",
        tag: "From lead to appointment",
        system: "Researches suitable companies and contacts, reaches out to them personally, qualifies responses and proposes appointments. Every step is logged.",
        human: "Proposal, price and closing stay with you. What the system may commit to is defined in advance.",
        gain: "Inquiries become qualified appointments — documented and traceable.",
      },
      {
        no: "02",
        title: "Social media & marketing",
        tag: "Editorial & campaigns",
        system: "Plans posts, writes copy, creates graphics and prepares campaigns and topics from trends and search queries.",
        human: "Publication follows your approval. Your team sets the voice, the brand and the limits.",
        gain: "The editorial calendar keeps running without every task being kicked off by hand.",
      },
      {
        no: "03",
        title: "Customer support",
        tag: "Phone, chat, email",
        system: "Answers recurring questions about orders, delivery, returns and invoices, checks the status in the system and hands edge cases over with context.",
        human: "Refunds above a threshold and unusual cases are decided by a person.",
        gain: "Shorter wait times and fewer follow-up questions in daily business.",
      },
      {
        no: "04",
        title: "Accounting & controlling",
        tag: "Receipts & metrics",
        system: "Reads receipts and invoices, assigns them, reconciles payments, reminds about open items and prepares metrics and variances as a report.",
        human: "Bookings and approvals are checked by a person. Tax advice stays with your accountant.",
        gain: "Receipts and figures are up to date before the month-end close begins.",
      },
      {
        no: "05",
        title: "Telephony & appointments",
        tag: "Calls & booking",
        system: "Takes calls, answers questions, assigns, reschedules and confirms appointments — in several languages if needed.",
        human: "You set the limits and approvals; critical concerns go to a person with context.",
        gain: "Reachable outside business hours, without someone sitting next to it.",
      },
      {
        no: "06",
        title: "Recruiting & administration",
        tag: "Applications & back office",
        system: "Reads applications, matches them against the role, requests missing documents, coordinates interviews and takes over recurring admin tasks.",
        human: "Invitations, offers and rejections come from you. Hiring decisions are made by a person.",
        gain: "Less admin work, without giving up the decision.",
      },
    ],
    proofHtml:
      '<strong>Proven in our own operations:</strong> <a class="stage-inline-link" href="https://termintelefon.de" target="_blank" rel="noopener noreferrer">TerminTelefon.de</a> takes inquiries and books appointments. Alles10Euro answers order-status and returns questions. MOHR &amp; MORE runs social media, online marketing and SEO.',
  },

  process: {
    kicker: "Process",
    title: "Understand. Pilot. Operate.",
    intro:
      "We do not start with a large transformation program. We start with a process that can be measured.",
    steps: [
      {
        num: "01",
        title: "Understand the process",
        text: "We look at the workflow, the systems behind it, the rules and the exceptions. Result: a bounded process with a clear metric.",
      },
      {
        num: "02",
        title: "Define the pilot",
        text: "We scope the workflow, set the metric and determine which steps the system takes over and where approvals are needed.",
      },
      {
        num: "03",
        title: "Integrate & operate",
        text: "Connection to your systems, permissions, logging and handover. Then the measurement decides whether we expand.",
      },
    ],
    queue: {
      aria: "Schematic: from input through the agent system to approval",
      bar: "schematic · process",
      barEnd: "Example",
      prompt: "pilot --flow",
      inputsLabel: "Input",
      inputs: ["Systems", "Rules", "Roles", "Tasks"],
      hub: "ZERONOMY",
      hubSub: "agent system",
      queueLabel: "Output · approval",
      jobs: [
        { title: "Inquiry qualified", state: "done", stateLabel: "done" },
        { title: "Proposal draft", state: "wait", stateLabel: "waiting for approval" },
        { title: "Ticket answered", state: "done", stateLabel: "approved" },
        { title: "Report created", state: "done", stateLabel: "done" },
      ],
      note: "Schematic, not live operation. Every step is logged; critical steps wait for approval.",
    },
    rulesKicker: "Control",
    rulesTitle: "Four rules for every process.",
    rules: [
      { no: "01", title: "Approvals", text: "Critical steps run only after human confirmation. You set the limits." },
      { no: "02", title: "Permissions", text: "Agents see and change only what is released for their process." },
      { no: "03", title: "Log", text: "Every action remains traceable: who, what, when, with which result." },
      { no: "04", title: "Escalation", text: "Edge cases and conflicts go to a person with context, not into a dead end." },
    ],
  },

  proof: {
    kicker: "Proof",
    title: "It already runs at our own company.",
    intro:
      "The framework is not theory. MOHR & MORE works with it — with {agents} AI agents in the daily operation of its own companies.",
    copy: {
      kicker: "The group",
      title: "Two entrepreneurs. {firms} companies. One framework.",
      p1: "MOHR & MORE is the umbrella under which our own companies are run. The <strong>Zero Human Company</strong> makes this possible: a framework in which AI agents take over the ongoing work. <strong>Zero Economy</strong> is the principle — no employees and no salary cost for daily operations. Decisions stay with people.",
      p2: "Behind the framework stands <strong>Zeronomy.tech</strong> — the company behind the Zero Human Company. MOHR & MORE works with this framework: {agents} AI agents in {departments} departments run the daily operation of its own companies. Critical steps run only after approval.",
      primary: { href: "https://mohr-more.biz/zero-humans", label: "See Zero Humans ↗" },
      secondary: { href: "https://mohr-more.biz/zero-humans/team", label: "See the AI team ↗" },
    },
    term: {
      aria: "System status of the MOHR & MORE agent system",
      bar: "system · proof",
      barEnd: "{agents}",
      prompt: "root@mohr-more:~$ system --status",
      rows: [
        ["agents", "{agents} [ in the directory ]"],
        ["departments", "{departments}"],
        ["levels", "{levels} — executive to execution"],
        ["companies", "{firms} — own companies of the group"],
        ["entrepreneurs", "2 — management"],
        ["approval", "human in the loop [ human ]"],
      ],
      foot: 'control: <span class="stage-term__ok">human in the loop</span>',
    },
    firmsTitle: "Own companies of the group",
    firmsNote:
      "Every company is its own business — not a brand, not a department. What connects them is the collaboration under the umbrella of MOHR & MORE and the framework by Zeronomy.tech.",
    moreAbout: { href: "https://mohr-more.biz/en/about", label: "More about MOHR & MORE ↗" },
  },

  faq: {
    kicker: "FAQ",
    title: "Frequent questions.",
    intro: "Short answers to the questions that come up most often in a first call.",
    items: [
      {
        q: "What is the Zero Human Company?",
        a: "A framework for businesses where AI agents take over the operational work and decisions stay with people. Zeronomy.tech is the company behind this framework.",
      },
      {
        q: "Is Zeronomy the same as MOHR & MORE?",
        a: 'No. Zeronomy.tech is the company behind the Zero Human Company. MOHR & MORE is a group of its own companies that works with this framework — and is therefore the proof from live operation. More on <a href="https://mohr-more.biz/zero-humans" target="_blank" rel="noopener noreferrer">mohr-more.biz/zero-humans</a>.',
      },
      {
        q: "Does nobody work there anymore?",
        a: "AI agents carry the operational work. People set the goals, review results and approve critical steps. Every department has responsibilities and an escalation path to people.",
      },
      {
        q: "What happens with errors or edge cases?",
        a: "Critical steps run only after human confirmation. Every action is logged; edge cases and conflicts go to a person with context. The owners set the limits.",
      },
      {
        q: "How do you start with the framework?",
        a: "With one bounded process: understand the process, define the pilot, integrate it into your systems and operate it. Then the measurement decides whether to expand.",
      },
      {
        q: "Does the framework replace employees?",
        a: "For SMEs this does not mean fewer people. It means less friction between the people who make decisions. Zero Economy means: no positions and no salary cost for operational work.",
      },
      {
        q: "Where do the numbers {agents} agents and {departments} departments come from?",
        a: "From the MOHR & MORE agent directory. The same source feeds the team page at mohr-more.biz/zero-humans/team.",
      },
    ],
  },

  contact: {
    kicker: "Contact",
    title: "Talk to us.",
    text: "Tell us about a process that is worth it: we look at what the system takes over, which systems are connected and where the decision stays with you.",
    facts: [
      { key: "Email", html: '<a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>' },
      { key: "Response", html: "within 24 hours" },
      { key: "Hours", html: "Mon–Fri, 8 am–5 pm" },
      { key: "Location", html: "Cologne, Germany" },
    ],
    form: {
      subject: "Intro call Zero Human Company",
      nameLabel: "Name *",
      companyLabel: "Company",
      optional: "(optional)",
      emailLabel: "Email *",
      messageLabel: "Message *",
      placeholder: "What is it about? Which process should be taken over and where do you need approvals?",
      consentHtml:
        'I agree that my details will be stored and processed to handle my request. Details in the <a href="/en/privacy">privacy policy</a>. *',
      hpLabel: "Website",
      submit: "Send request",
      submitting: "Sending …",
      successTitle: "Thank you for your message.",
      success: "Your request has reached us. We reply within 24 hours.",
      again: "Write another message",
      i18n: {
        errorRequired: "Please fill in the required fields.",
        errorName: "Please enter your name (at least 2 characters).",
        errorEmail: "Please enter a valid email address.",
        errorMinLen: "Please write a message with at least 20 characters.",
        errorConsent: "Please confirm the privacy notice.",
        errorRateLimit: "Too many requests in a short time. Please wait {seconds} seconds and try again.",
        errorDelivery: "Sending did not work. Please send us your request directly by email.",
        errorNetwork: "Connection failed. Please check your internet connection or send us an email.",
        errorGeneric: "Something went wrong. Please try again or send us an email.",
        fallbackCta: "Send request by email",
        mailSubject: "Request via zeronomy.tech",
      },
    },
  },

  footer: {
    copyright: "© 2026 Zeronomy.tech",
    note: "Zero Human Company · a framework by Zeronomy.tech",
    navLabel: "Sections",
    legalLabel: "Legal",
    legal: [
      { href: "/en/legal", label: "Legal notice" },
      { href: "/en/privacy", label: "Privacy" },
    ],
    groupLink: { href: "https://mohr-more.biz", label: "MOHR & MORE ↗" },
  },

  legal: {
    impressum: {
      metaTitle: "Legal notice — Zeronomy.tech",
      metaDescription: "Legal notice and provider information for the website zeronomy.tech.",
      kicker: "Legal",
      title: "Legal notice",
      note: "Information pursuant to § 5 DDG (German Digital Services Act)",
      crumbsHome: "Home",
      sections: [
        {
          id: "provider",
          title: "Provider",
          html: '<div class="stage-glass stage-card zn-legal-card"><p class="stage-subpage__fact">MOHR &amp; MORE Business</p><p>Gunnar Mohr &amp; Gregor Mohr<br>Managing Directors</p><p>Cologne, Germany</p></div>',
        },
        {
          id: "contact",
          title: "Contact",
          html: '<div class="stage-glass stage-card zn-legal-card"><p><strong>Email:</strong> <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a></p><p><strong>Website:</strong> <a href="https://zeronomy.tech">https://zeronomy.tech</a></p></div>',
        },
        {
          id: "content",
          title: "Responsible for the content pursuant to § 18 (2) MStV",
          html: "<p>Gunnar Mohr &amp; Gregor Mohr, Cologne, Germany.</p>",
        },
        {
          id: "liability-content",
          title: "Liability for content",
          html: "<p>The content of our pages was created with the greatest care. However, we cannot guarantee that the content is accurate, complete or up to date. As a service provider, we are responsible for our own content on these pages under the general laws pursuant to § 7 (1) DDG. Under §§ 8 to 10 DDG, however, we as a service provider are not obliged to monitor transmitted or stored third-party information or to investigate circumstances that indicate unlawful activity. Obligations to remove or block the use of information under the general laws remain unaffected. Liability in this regard is only possible from the point in time at which we become aware of a specific legal violation. If we become aware of corresponding legal violations, we will remove this content immediately.</p>",
        },
        {
          id: "liability-links",
          title: "Liability for links",
          html: "<p>Our website contains links to external third-party websites over whose content we have no influence. Therefore, we cannot assume any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for their content. The linked pages were checked for possible legal violations at the time of linking. Unlawful content was not recognizable at the time of linking. Permanent monitoring of the linked pages is not reasonable without specific evidence of a legal violation. If we become aware of legal violations, we will remove such links immediately.</p>",
        },
        {
          id: "copyright",
          title: "Copyright",
          html: "<p>The content and works on these pages created by the site operators are subject to German copyright law. Duplication, processing, distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator. Insofar as the content on this page was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such. Should you nevertheless become aware of a copyright infringement, please inform us. If we become aware of legal violations, we will remove such content immediately.</p>",
        },
        {
          id: "dispute",
          title: "Dispute resolution",
          html: "<p>We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.</p>",
        },
      ],
      back: "← Home",
      counterpart: "Privacy policy →",
    },

    datenschutz: {
      metaTitle: "Privacy policy — Zeronomy.tech",
      metaDescription:
        "Information pursuant to the GDPR on the processing of personal data on zeronomy.tech.",
      kicker: "Legal",
      title: "Privacy policy",
      note: "Information pursuant to the GDPR on the processing of personal data · Status: December 2026",
      crumbsHome: "Home",
      tocTitle: "Contents",
      sections: [
        {
          id: "controller",
          title: "1. Controller",
          html: '<p>MOHR &amp; MORE Business, Gunnar Mohr &amp; Gregor Mohr, Managing Directors, Cologne, Germany. Email: <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>.</p><p>As we are not obliged under Art. 37 GDPR to appoint a data protection officer, we handle data protection enquiries directly via these contact details.</p>',
        },
        {
          id: "hosting",
          title: "2. Hosting and server log files",
          html: "<p>This website is hosted on Cloudflare Pages (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA). When you visit the website, the provider processes technically necessary access data, in particular IP address, date and time, the requested file, the previously visited page (referrer), browser type and operating system.</p><p>The processing serves to provide the website securely and reliably. The legal basis is our legitimate interest under Art. 6 (1) (f) GDPR. Cloudflare may also process data outside the EU. The transfer is based on the EU Commission's Standard Contractual Clauses and, where applicable, the EU-US Data Privacy Framework.</p>",
        },
        {
          id: "contact-form",
          title: "3. Contact form and email",
          html: '<p>If you write to us via the contact form or by email, we process your name, your company if provided, your email address, your message and the time of the request. We use this information solely to handle your request.</p><p>The form is processed by a Cloudflare Pages function and delivered by email to info@mohr-more.biz; Cloudflare Email Sending is used for this. If delivery fails, the form offers a pre-filled email link. Your details remain with us until the request has been fully processed; statutory retention obligations remain unaffected.</p><p>The legal basis is your consent under Art. 6 (1) (a) GDPR. Insofar as your request relates to a contract or the preparation of a contract, Art. 6 (1) (b) GDPR is the legal basis. You can withdraw your consent at any time with effect for the future.</p>',
        },
        {
          id: "fonts",
          title: "4. Fonts",
          html: "<p>This website loads fonts from Fontshare (Indian Type Foundry, India) and Google Fonts (Google Ireland Limited, Ireland; Google LLC, USA). Your IP address is transmitted to the respective provider. This use is based on our legitimate interest in a consistent and readable presentation of the website under Art. 6 (1) (f) GDPR.</p>",
        },
        {
          id: "cookies",
          title: "5. Cookies, tracking and analytics",
          html: "<p>This website does not set cookies and does not use analytics or tracking services. No user profiles are created.</p>",
        },
        {
          id: "links",
          title: "6. External links",
          html: "<p>On this website we link to the pages of our group (mohr-more.biz) and to websites of other companies. When you click a link, the privacy policy of the respective provider applies. Data is transferred only when you click.</p>",
        },
        {
          id: "rights",
          title: "7. Your rights",
          html: '<p>You have the following rights regarding your personal data:</p><ul><li>Right of access (Art. 15 GDPR)</li><li>Right to rectification (Art. 16 GDPR)</li><li>Right to erasure (Art. 17 GDPR)</li><li>Right to restriction of processing (Art. 18 GDPR)</li><li>Right to data portability (Art. 20 GDPR)</li><li>Right to object to processing (Art. 21 GDPR)</li><li>Right to withdraw a given consent (Art. 7 (3) GDPR)</li><li>Right to lodge a complaint with a supervisory authority (Art. 77 GDPR)</li></ul><p>Competent supervisory authority: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102 Düsseldorf, Germany, phone: +49 211 38424-0, email: info@ldi.nrw.de.</p>',
        },
        {
          id: "changes",
          title: "8. Changes to this privacy policy",
          html: "<p>We update this privacy policy when the website or the legal situation changes. The version published here with the stated status applies.</p>",
        },
      ],
      back: "← Home",
      counterpart: "Legal notice →",
    },
  },

  notFound: {
    metaTitle: "Page not found — Zeronomy.tech",
    kicker: "404",
    title: "Page not found.",
    text: "This address does not exist. Go back to the home page or straight to the intro call.",
    home: { href: "/en/", label: "Go to home" },
    contact: { href: "/en/#kontakt", label: "Book an intro call" },
  },
};

export default en;
