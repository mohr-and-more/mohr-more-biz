import { GROUP_FIRMS, getStageData, ZERONOMY_URL } from "@/components/stage-data";
import type { StageLang } from "@/components/stage-lang";
import {
  StageBranchCard,
  StageCrumbs,
  StageCtaBlock,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Seite /ueber-uns (DE) und /en/about (EN) — Personen und eigene Firmen.
 *
 * Hier stehen die Namen der Unternehmer und die Details zu den eigenen Firmen
 * ("Was bei uns schon läuft"). Die Startseite nennt bewusst keine Personen und
 * zeigt nur kompakte Belege.
 *
 * Sprachen: DE-Texte sind inhaltlich unverändert; EN ist die US-englische
 * Fassung mit Links auf die EN-Gegenstücke (/en/contact, /en#use-cases).
 *
 * Regeln für die Texte: keine erfundenen Kunden, Referenzen oder Kennzahlen; nur
 * belegbare Angaben aus dem eigenen Haus (Quelle: src/data/team-agents.ts,
 * src/data/about.ts, GROUP_FIRMS). Zeitgewinne bleiben qualitativ.
 */

type Person = { name: string; role: string; text: string; focus: string[] };

type Area = {
  no: string;
  name: string;
  tag?: string;
  future?: boolean;
  pain: string;
  organ: string;
  control: string;
  gain: string;
};

type AboutCopy = {
  crumbs: { home: string; current: string };
  hero: {
    label: string;
    title: [string, string, string];
    termLabel: string;
    termTitle: string;
    prompt: string;
    intro: (n: number, d: number) => React.ReactNode;
    primary: { href: string; label: string };
    secondary: { href: string; label: string };
    metrics: (n: number, d: number, f: number) => { value: string; label: string }[];
  };
  people: {
    termOwner: string;
    termControl: string;
    kicker: string;
    title: string;
    intro: string;
    responsibility: string;
    items: Person[];
  };
  operations: {
    kicker: string;
    title: string;
    p1: React.ReactNode;
    p2: string;
    hil: string;
    termTitle: string;
    telephony: string;
    appointments: string;
    approval: string;
    human: string;
    foot: string;
  };
  companies: {
    kicker: string;
    title: string;
    intro: string;
    blockToday: string;
    blockSystem: string;
    blockControl: string;
    items: Area[];
  };
  cta: {
    kicker: string;
    title: string;
    text: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
};

const COPY: Record<StageLang, AboutCopy> = {
  de: {
    crumbs: { home: "Startseite", current: "Über uns" },
    hero: {
      label: "Über uns // MOHR & MORE",
      title: ["Menschen.", "Firmen.", "Ein System."],
      termLabel: "Inhaber und Rollen",
      termTitle: "team · inhaber",
      prompt: "root@mohr-more:~$ who --founders",
      intro: (n, d) => (
        <>
          MOHR & MORE ist eine Gruppe eigener Firmen. Gregor Mohr und Gunnar Mohr führen das
          Unternehmen; {n} KI-Agenten in {d} Abteilungen betreiben den laufenden Betrieb. Möglich
          macht das der Zero-Human-Company-Rahmen von{" "}
          <a href={ZERONOMY_URL} target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            Zeronomy.tech
          </a>
          . Kritische Entscheidungen bleiben bei den Menschen.
        </>
      ),
      primary: { href: "/kontakt", label: "Erstgespräch vereinbaren" },
      secondary: { href: "/#einsatzgebiete", label: "Einsatzgebiete ansehen" },
      metrics: (n, d, f) => [
        { value: String(n), label: "Agenten im System" },
        { value: String(d), label: "Abteilungen" },
        { value: String(f), label: "Eigene Firmen" },
      ],
    },
    people: {
      termOwner: "inhaber",
      termControl: "kontrolle",
      kicker: "Die Personen",
      title: "Wer führt.",
      intro:
        "Zwei Profile, ein gemeinsames System: Handel und Markt auf der einen, Technologie und Aufbau auf der anderen Seite.",
      responsibility: "Verantwortung",
      items: [
        {
          name: "Gregor Mohr",
          role: "Commerce & Markt",
          text: "Verantwortet Strategie und Kundenbeziehungen. Über 20 Jahre Erfahrung in Handel und E-Commerce — pragmatisch und direkt.",
          focus: ["Handel & E-Commerce", "Marktprojekte der Gruppe", "Kundenbeziehungen"],
        },
        {
          name: "Gunnar Mohr",
          role: "Technologie & System",
          text: "Verantwortet Architektur, KI-Agenten und Infrastruktur. Full-Stack mit Fokus auf Cloud, Automatisierung und messbare Resultate.",
          focus: ["Technologie & Architektur", "KI-Agenten & Infrastruktur", "Aufbau des Agentensystems"],
        },
      ],
    },
    operations: {
      kicker: "Im eigenen Betrieb",
      title: "Bei uns läuft es schon ohne Menschen.",
      p1: (
        <>
          <a href="https://termintelefon.de" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            TerminTelefon.de
          </a>{" "}
          ist eine eigene Firma der Gruppe. Das Tagesgeschäft läuft zu 99 bis 100 Prozent autonom:
          Anfragen annehmen, Termine vergeben, Bestätigungen schicken. Niemand sitzt daneben und
          tippt mit.{" "}
          <a href="https://vocura.me" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            VOcura.me™
          </a>{" "}
          ist ebenfalls eine eigene Firma der Gruppe — eine App für professionelle Sprachnachrichten
          in der eigenen Stimme.
        </>
      ),
      p2: "Verbindlich wird trotzdem nichts ohne Regel oder Freigabe. Genau das ist der Unterschied zwischen Autonomie und Kontrolle.",
      hil: "Bei Ihnen bleibt die Entscheidung.",
      termTitle: "betrieb · autonomie",
      telephony: "annahme, qualifizierung, termin",
      appointments: "buchen, verschieben, bestätigen",
      approval: "freigabe",
      human: "[ mensch ]",
      foot: "99 bis 100 % autonom im tagesgeschäft",
    },
    companies: {
      kicker: "Einsatzgebiete im eigenen Betrieb",
      title: "Was bei uns läuft — und was entsteht.",
      intro:
        "Was das System in unseren Firmen heute übernimmt — und welche Themen noch in Entwicklung sind. Die Kennzeichnung an jeder Karte zeigt den Stand.",
      blockToday: "Heute",
      blockSystem: "Das System",
      blockControl: "Kontrolle",
      items: [
        {
          no: "01",
          name: "Trabusco",
          tag: "Handel · Agent to Agent · in Entwicklung",
          future: true,
          pain: "Überproduktion und nicht abverkaufte Ware liegen im Lager. Heute gibt jemand sie von Hand in Portale ein, schreibt Aufkäufer an und verhandelt jeden Preis einzeln.",
          organ: "Der Agent kennt den Bestand: was da ist, was sich verkauft hat, wie viel noch zu lösen ist. Er stellt die Ware in das Agent-to-Agent-Portal der Gruppe. Dort sitzen Aufkäufer, deren Agenten genau wissen, was gesucht wird und zu welchem Preis. Die beiden handeln Preis und Menge aus — wie zwei Menschen, nur schneller und genauer.",
          control: "Preisgrenzen, Mindestmengen und Freigaben legen wir fest. Was darunter liegt oder aus dem Rahmen fällt, entscheidet ein Mensch.",
          gain: "Ware wird ohne Vertriebsteam vermarktet — schneller, genauer und mit minimalen Kosten gegenüber einer Person.",
        },
        {
          no: "02",
          name: "Alles10Euro",
          tag: "E-Commerce",
          pain: "Bestellstatus, Retouren, Produktfragen: immer dieselben Fragen, über Telefon, Chat und Mail. Wer gerade frei ist, antwortet. Oder niemand.",
          organ: "Nimmt Status- und Retourenfragen an, prüft die Bestellung, ordnet den Fall zu und stößt Erstattung oder Ersatz an. Bei Stammkunden liegt die Historie sofort vor.",
          control: "Erstattungen über einem Grenzwert und alles, was vom Standardschema abweicht, gehen mit Kontext an das Team zurück.",
          gain: "Weniger Rückfragen im Tagesgeschäft, kürzere Wartezeiten.",
        },
        {
          no: "03",
          name: "TerminTelefon.de",
          tag: "KI-Telefonie",
          pain: "Entwicklung, Betrieb und Kundenservice in einem: Anfragen, Termine, Änderungswünsche, Rechnungen. Jeder Vorgang landet zuerst bei einem Menschen.",
          organ: "Übernimmt Entwicklungsarbeit und Weiterentwicklung, den Kundenservice und die Kommunikation: Anfragen annehmen, Termine vergeben, Änderungen einspielen, die App administrieren. Programmierarbeit bleibt bei einem Menschen.",
          control: "Code, Releases und alles, was in die Produktion geht, prüft ein Mensch. Der Betrieb drumherum läuft autonom.",
          gain: "Die Firma läuft weiter, ohne dass jede Anfrage und jede Änderung von Hand aufgenommen wird.",
        },
        {
          no: "04",
          name: "NODᵉSIM",
          tag: "eSIM, IoT & Blockchain · in Entwicklung",
          future: true,
          pain: "eSIM, IoT und Tokenisierung: spezialisierte Technik, teure Entwicklung. Web3- und Blockchain-Infrastruktur kostet normalerweise ein Team, bevor etwas läuft.",
          organ: "Das System bildet die Entwicklung ab: eSIM- und IoT-Infrastruktur, Blockchain-Protokoll, Tokenisierung — auf dem eigenen Stack statt Lizenzabhängigkeit.",
          control: "Entwicklung läuft mit Human in the Loop: Architektur, Sicherheit und Releases entscheidet ein Mensch.",
          gain: "Spezialisierte Infrastruktur, die sonst ein teures Entwicklungsteam braucht.",
        },
        {
          no: "05",
          name: "Nachhall.life",
          tag: "Stimme & Wissen",
          pain: "Ein Mensch erzählt sein Leben — und irgendwann ist seine Stimme weg. Für die Familie bleiben Fotos und eine Lücke.",
          organ: "Ein Agent führt das Interview am Telefon und baut aus Stimme, Wissen und Humor einen Klon. Anrufen kann man ihn später jederzeit: Er antwortet in der eigenen Stimme, mit dem eigenen Wissen, mit den eigenen Ratschlägen.",
          control: "Wer Zugang bekommt, entscheidet die Familie. Die Inhalte gehören dem Menschen, der sie erzählt hat.",
          gain: "Für Angehörige bleibt die Person anrufbar — mit Rat, Trost und dem, was sie ausgemacht hat.",
        },
        {
          no: "06",
          name: "VOcura.me™",
          tag: "Sprachoptimierung",
          pain: "Sprachnachrichten werden schnell und unprofessionell eingesprochen. Neu aufnehmen, nochmal, nochmal — oder rausschicken und hoffen.",
          organ: "Nimmt die Nachricht in der eigenen Stimme auf, glättet sie zu einer professionellen Sprachnachricht und übersetzt sie in 44 Sprachen — gesprochen in der eigenen Stimme. Gesteuert wird die App per Sprache.",
          control: "Vor dem Senden hört der Mensch die Nachricht und gibt sie frei.",
          gain: "Professionelle Sprachnachrichten in der eigenen Stimme, ohne Studio und ohne Neuaufnahme.",
        },
        {
          no: "07",
          name: "MOHR & MORE",
          tag: "Die Gruppe selbst",
          pain: "Social Media, Online-Marketing, SEO, Web-Pflege und Administration: laufende Aufgaben, die jeden Tag anfallen und selten fertig werden.",
          organ: "Das System fährt Social Media, Online-Marketing und SEO, pflegt die Webseiten und übernimmt die Administration. In den anderen Firmen läuft auch die Kommunikation größtenteils über das System.",
          control: "Veröffentlicht wird nach Freigabe. Die Kommunikation mit Kunden und Partnern bei MOHR & MORE führen Menschen — der persönliche Draht gehört nicht an einen Agenten.",
          gain: "Das Tagesgeschäft läuft weiter, ohne dass für jede Routine jemand eingestellt wird.",
        },
        {
          no: "08",
          name: "myAI ℡",
          tag: "Sprach-Agenten",
          pain: "Telefonate, Nachrichten, Termine, Rückfragen: Die Kommunikation läuft über viele Werkzeuge, und jedes braucht seine eigene Bedienung.",
          organ: "Der Agent nimmt Anrufe an und tätigt sie, bedient die Kommunikationskette des Nutzers: Anrufe, Nachrichten, Termine, Rückfragen. Eingerichtet wird er im Sprachdialog in der App — jeder Agent entsteht im Gespräch mit dem in-app-Agenten, der führt, Rückmeldung gibt und Informationen austauscht.",
          control: "Was der Agent zusagen darf und wen er anruft, legen Grenzen und Freigaben fest. Kritisches geht an einen Menschen.",
          gain: "Ein Agent statt vieler Werkzeuge — eingerichtet im Gespräch, nicht im Formular.",
        },
      ],
    },
    cta: {
      kicker: "Nächster Schritt",
      title: "Sehen wir uns Ihren Ablauf an.",
      text: "MOHR & MORE ist eine Gruppe eigener Firmen, betrieben mit demselben Agentensystem. Wenn ein Ablauf aus Ihrem Haus dazu passt, sehen wir ihn uns im Erstgespräch an: was das System übernimmt, welche Systeme angebunden werden und wo die Entscheidung bei Ihnen bleibt.",
      primaryLabel: "Erstgespräch vereinbaren",
      secondaryLabel: "Einsatzgebiete ansehen",
    },
  },
  en: {
    crumbs: { home: "Home", current: "About us" },
    hero: {
      label: "About us // MOHR & MORE",
      title: ["People.", "Companies.", "One system."],
      termLabel: "Owners and roles",
      termTitle: "team · owners",
      prompt: "root@mohr-more:~$ who --founders",
      intro: (n, d) => (
        <>
          MOHR & MORE is a group of companies we own. Gregor Mohr and Gunnar Mohr run the company;{" "}
          {n} AI agents in {d} departments run the ongoing operation. What makes this possible is the
          Zero Human Company framework from{" "}
          <a href={ZERONOMY_URL} target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            Zeronomy.tech
          </a>
          . Critical decisions stay with the people.
        </>
      ),
      primary: { href: "/en/contact", label: "Book an intro call" },
      secondary: { href: "/en#use-cases", label: "See use cases" },
      metrics: (n, d, f) => [
        { value: String(n), label: "Agents in the system" },
        { value: String(d), label: "Departments" },
        { value: String(f), label: "Own companies" },
      ],
    },
    people: {
      termOwner: "owner",
      termControl: "control",
      kicker: "The people",
      title: "Who leads.",
      intro:
        "Two profiles, one shared system: commerce and market on one side, technology and building on the other.",
      responsibility: "Responsibility",
      items: [
        {
          name: "Gregor Mohr",
          role: "Commerce & Market",
          text: "Responsible for strategy and customer relationships. Over 20 years of experience in trade and e-commerce — pragmatic and direct.",
          focus: ["Trade & E-Commerce", "Group market projects", "Customer relationships"],
        },
        {
          name: "Gunnar Mohr",
          role: "Technology & System",
          text: "Responsible for architecture, AI agents and infrastructure. Full-stack with a focus on cloud, automation and measurable results.",
          focus: ["Technology & Architecture", "AI Agents & Infrastructure", "Building the agent system"],
        },
      ],
    },
    operations: {
      kicker: "In our own operations",
      title: "In our own operations, it already runs without humans.",
      p1: (
        <>
          <a href="https://termintelefon.de" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            TerminTelefon.de
          </a>{" "}
          is a company of the group. Daily business runs 99 to 100 percent autonomously: taking
          inquiries, booking appointments, sending confirmations. Nobody sits next to it and types
          along.{" "}
          <a href="https://vocura.me" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            VOcura.me™
          </a>{" "}
          is also a company of the group — an app for professional voice messages in your own voice.
        </>
      ),
      p2: "Nothing binding happens without a rule or an approval. That is exactly the difference between autonomy and control.",
      hil: "The decision stays with you.",
      termTitle: "operations · autonomy",
      telephony: "answering, qualifying, booking",
      appointments: "book, reschedule, confirm",
      approval: "approval",
      human: "[ human ]",
      foot: "99 to 100 % autonomous in daily business",
    },
    companies: {
      kicker: "Use cases in our own operations",
      title: "What runs at our company — and what is emerging.",
      intro:
        "What the system takes over in our companies today — and which topics are still in development. The label on each card shows the status.",
      blockToday: "Today",
      blockSystem: "The system",
      blockControl: "Control",
      items: [
        {
          no: "01",
          name: "Trabusco",
          tag: "Trade · Agent to Agent · in development",
          future: true,
          pain: "Overproduction and unsold goods sit in the warehouse. Today someone enters them into portals by hand, writes to buyers and negotiates each price individually.",
          organ: "The agent knows the inventory: what is there, what has sold, how much is still to be moved. It lists the goods in the group's agent-to-agent portal. Buyers sit there whose agents know exactly what is being sought and at what price. The two negotiate price and quantity — like two people, only faster and more precisely.",
          control: "We set price limits, minimum quantities and approvals. Anything below or outside the frame is decided by a person.",
          gain: "Goods are marketed without a sales team — faster, more precisely and at minimal cost compared with a person.",
        },
        {
          no: "02",
          name: "Alles10Euro",
          tag: "E-Commerce",
          pain: "Order status, returns, product questions: always the same questions, by phone, chat and email. Whoever happens to be free answers. Or nobody.",
          organ: "Takes status and returns questions, checks the order, categorizes the case and initiates a refund or replacement. For repeat customers the history is available immediately.",
          control: "Refunds above a threshold and anything that deviates from the standard pattern go back to the team with context.",
          gain: "Fewer follow-up questions in daily business, shorter wait times.",
        },
        {
          no: "03",
          name: "TerminTelefon.de",
          tag: "AI Telephony",
          pain: "Development, operations and customer service in one: inquiries, appointments, change requests, invoices. Every case lands with a person first.",
          organ: "Takes over development work and further development, customer service and communication: taking inquiries, booking appointments, applying changes, administering the app. Programming work stays with a person.",
          control: "Code, releases and everything that goes into production are checked by a person. The operation around it runs autonomously.",
          gain: "The company keeps running without every inquiry and every change being picked up by hand.",
        },
        {
          no: "04",
          name: "NODᵉSIM",
          tag: "eSIM, IoT & Blockchain · in development",
          future: true,
          pain: "eSIM, IoT and tokenization: specialized technology, expensive development. Web3 and blockchain infrastructure normally costs a team before anything runs.",
          organ: "The system maps the development: eSIM and IoT infrastructure, blockchain protocol, tokenization — on our own stack instead of license dependency.",
          control: "Development runs with human in the loop: architecture, security and releases are decided by a person.",
          gain: "Specialized infrastructure that otherwise requires an expensive development team.",
        },
        {
          no: "05",
          name: "Nachhall.life",
          tag: "Voice & Knowledge",
          pain: "A person tells their life story — and at some point their voice is gone. The family is left with photos and a gap.",
          organ: "An agent conducts the interview by phone and builds a clone from voice, knowledge and humor. You can call it later at any time: it answers in the person's own voice, with their own knowledge, with their own advice.",
          control: "The family decides who gets access. The content belongs to the person who told it.",
          gain: "For relatives the person stays callable — with advice, comfort and what made them who they were.",
        },
        {
          no: "06",
          name: "VOcura.me™",
          tag: "Voice Optimization",
          pain: "Voice messages are recorded quickly and unprofessionally. Record again, again — or send it and hope.",
          organ: "Takes the message in your own voice, smooths it into a professional voice message and translates it into 44 languages — spoken in your own voice. The app is controlled by voice.",
          control: "Before sending, the person listens to the message and approves it.",
          gain: "Professional voice messages in your own voice, without a studio and without re-recording.",
        },
        {
          no: "07",
          name: "MOHR & MORE",
          tag: "The group itself",
          pain: "Social media, online marketing, SEO, website maintenance and administration: ongoing tasks that come up every day and rarely get finished.",
          organ: "The system runs social media, online marketing and SEO, maintains the websites and takes over administration. In the other companies, communication also runs largely through the system.",
          control: "Publication follows approval. Communication with customers and partners at MOHR & MORE is handled by people — the personal connection does not belong with an agent.",
          gain: "Daily business keeps running without someone being hired for every routine.",
        },
        {
          no: "08",
          name: "myAI ℡",
          tag: "Voice Agents",
          pain: "Calls, messages, appointments, follow-ups: communication runs across many tools, and each needs its own handling.",
          organ: "The agent takes and makes calls and operates the user's communication chain: calls, messages, appointments, follow-ups. It is set up by voice dialog in the app — every agent is created in conversation with the in-app agent, which guides, gives feedback and exchanges information.",
          control: "Limits and approvals define what the agent may commit to and whom it calls. Critical matters go to a person.",
          gain: "One agent instead of many tools — set up in conversation, not in a form.",
        },
      ],
    },
    cta: {
      kicker: "Next step",
      title: "Let's look at your process.",
      text: "MOHR & MORE is a group of companies we own, run with the same agent system. If a process from your company fits, we look at it in the intro call: what the system takes over, which systems are connected and where the decision stays with you.",
      primaryLabel: "Book an intro call",
      secondaryLabel: "See use cases",
    },
  },
};

export function StageAboutPage({ lang = "de" }: { lang?: StageLang } = {}) {
  const t = COPY[lang];
  const data = getStageData(lang);
  const contactHref = lang === "en" ? "/en/contact" : "/kontakt";
  const useCasesHref = lang === "en" ? "/en#use-cases" : "/#einsatzgebiete";
  const homeHref = lang === "en" ? "/en" : "/";

  return (
    <main id="main">
      {/* ── Hero ── */}
      <section className="stage-hero" aria-labelledby="about-hero-title">
        <div className="mm-container">
          <StageCrumbs
            lang={lang}
            items={[{ label: t.crumbs.home, href: homeHref }, { label: t.crumbs.current }]}
          />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">{t.hero.label}</span>
              <h1 id="about-hero-title" className="stage-page-title">
                {t.hero.title[0]}
                <br />
                {t.hero.title[1]}
                <br />
                {t.hero.title[2]}
              </h1>
              <p className="stage-hero__intro">{t.hero.intro(data.agentCount, data.departments.length)}</p>
              <div className="stage-hero__actions">
                <a href={t.hero.primary.href} className="mm-btn mm-btn-primary">
                  {t.hero.primary.label}
                </a>
                <a href={t.hero.secondary.href} className="mm-btn mm-btn-secondary">
                  {t.hero.secondary.label}
                </a>
              </div>

              <StageStats items={t.hero.metrics(data.agentCount, data.departments.length, GROUP_FIRMS.length)} />
            </div>

            <aside className="stage-term" aria-label={t.hero.termLabel}>
              <StageTermBar title={t.hero.termTitle} right={String(t.people.items.length)} />
              <div className="stage-term__body">
                <span className="stage-term__prompt">{t.hero.prompt}</span>
                {t.people.items.map((p) => (
                  <StageTermRow key={p.name} label={t.people.termOwner}>
                    {p.name}
                    <span className="stage-term__dim" style={{ display: "block" }}>
                      {p.role}
                    </span>
                  </StageTermRow>
                ))}
                <StageTermRow label={t.people.termControl}>
                  human in the loop <span className="stage-term__ok">{t.operations.human}</span>
                </StageTermRow>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Die Personen ── */}
      <section className="stage-section stage-section--tight" id={lang === "en" ? "people" : "personen"}>
        <div className="mm-container">
          <StageSectionHeader kicker={t.people.kicker} title={t.people.title} intro={t.people.intro} />
          <div className="stage-grid stage-grid--2">
            {t.people.items.map((p) => (
              <article className="stage-glass stage-card" key={p.name}>
                <div className="stage-card__top">
                  <h3>{p.name}</h3>
                  <span className="stage-mono-label">{p.role}</span>
                </div>
                <p className="stage-card__text">{p.text}</p>
                <span className="stage-mono-label">{t.people.responsibility}</span>
                <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: 4, color: "var(--mm-color-muted)", fontSize: "var(--mm-text-sm)", lineHeight: 1.5 }}>
                  {p.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bei uns läuft es schon ohne Menschen ── */}
      <section className="stage-section stage-section--tight" id={lang === "en" ? "operations" : "betrieb"}>
        <div className="mm-container">
          <div className="stage-glass stage-card" style={{ padding: "clamp(20px, 4vw, 40px)" }}>
            <div className="stage-grid stage-grid--2" style={{ alignItems: "start" }}>
              <div>
                <span className="stage-kicker">{t.operations.kicker}</span>
                <h2 className="stage-section-title" style={{ fontSize: "clamp(1.6rem, 1rem + 1.8vw, 2.3rem)" }}>
                  {t.operations.title}
                </h2>
                <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-muted)" }}>{t.operations.p1}</p>
                <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-muted)" }}>{t.operations.p2}</p>
                <p className="stage-hil" style={{ margin: "var(--mm-space-4) 0 0" }}>
                  {t.operations.hil}
                </p>
              </div>

              <div className="stage-term stage-term--flat">
                <StageTermBar title={t.operations.termTitle} />
                <div className="stage-term__body">
                  <StageTermRow label="telephony">{t.operations.telephony}</StageTermRow>
                  <StageTermRow label="appointments">{t.operations.appointments}</StageTermRow>
                  <StageTermRow label={t.operations.approval}>
                    human in the loop <span className="stage-term__ok">{t.operations.human}</span>
                  </StageTermRow>
                </div>
                <div className="stage-term__foot">{t.operations.foot}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Was bei uns schon läuft (frühere Einsatzgebiete) ── */}
      <section className="stage-section" id={lang === "en" ? "companies" : "firmen"}>
        <div className="mm-container">
          <StageSectionHeader kicker={t.companies.kicker} title={t.companies.title} intro={t.companies.intro} />

          <div className="stage-grid stage-grid--2">
            {t.companies.items.map((b) => (
              <StageBranchCard
                key={b.no}
                no={b.no}
                title={b.name}
                tag={b.tag}
                future={b.future}
                gain={b.gain}
                blocks={[
                  { label: t.companies.blockToday, text: b.pain },
                  { label: t.companies.blockSystem, text: b.organ },
                  { label: t.companies.blockControl, text: b.control },
                ]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Abschluss ── */}
      <section className="stage-section stage-section--tight" aria-labelledby="about-cta-title">
        <div className="mm-container">
          <StageCtaBlock
            titleId="about-cta-title"
            kicker={t.cta.kicker}
            title={t.cta.title}
            actions={
              <>
                <a href={contactHref} className="mm-btn mm-btn-primary">
                  {t.cta.primaryLabel}
                </a>
                <a href={useCasesHref} className="mm-btn mm-btn-secondary">
                  {t.cta.secondaryLabel}
                </a>
              </>
            }
          >
            {t.cta.text}
          </StageCtaBlock>
        </div>
      </section>
    </main>
  );
}
