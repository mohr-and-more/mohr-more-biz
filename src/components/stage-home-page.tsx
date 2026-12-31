import type { ReactNode } from "react";
import { pilotContactHref, pilotCopy } from "@/components/pilot-offer";
import { GROUP_FIRMS, getStageData, ZERONOMY_URL } from "@/components/stage-data";
import { StagePilotCard } from "@/components/stage-pilot-card";
import type { StageLang } from "@/components/stage-lang";
import {
  StageBranchCard,
  StageCtaBlock,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Startseite / (DE) und /en (EN) — MOHR & MORE als Gruppe eigener Firmen.
 *
 * Kernaussage: MOHR & MORE ist das Dach eigener Firmen. Das Agentensystem ist
 * der Betrieb, nicht eine Demo. Die Zero Human Company und Zeronomy.tech
 * werden bewusst erst im Abschnitt "Die Gruppe" genannt — als Brücke, wie das
 * System zwei Unternehmern mehrere Firmen tragen lässt. Nicht im Hero.
 *
 * Aufbau:
 * - Einsatzgebiete sind konkrete Aufgaben für Kunden: Leadgenerierung, Social
 *   Media, Kundensupport, Buchhaltung, Telefonie, Recruiting — je mit dem, was
 *   das System übernimmt, und dem, was beim Menschen bleibt.
 * - Die Gruppe und "Bei uns läuft es schon ohne Menschen" belegen den Betrieb.
 *   Personen und die Firmen-Karten im Detail stehen auf /ueber-uns.
 * - Keine Namen auf der Startseite (Vorgabe aus dem Auftrag); die Personen
 *   stehen auf /ueber-uns.
 * - Keine Video-Platzhalter und keine Drehbücher in der öffentlichen Vorschau; die Drehbücher liegen intern in docs/internal/stage-video-scripts.md.
 * - Human in the loop als wiederkehrender Slogan.
 * - Der Pilot-Block steht nach den drei Schritten im Ablauf. Preise kommen aus
 *   `pilot-offer.ts` und sind bis zur bestätigten Kalkulation ausgeblendet.
 * - Projekte als Beleg des Betriebs, ohne Kundenreferenz-Disclaimer.
 *
 * Sprachen: DE-Texte sind inhaltlich unverändert; EN ist die US-englische
 * Fassung. Links zeigen in EN auf EN-Gegenstücke; DE-only-Ziele werden ersetzt
 * (Zero-Human-Brücke → Zeronomy.tech, Team-Button entfällt).
 *
 * Regeln für die Texte: keine erfundenen Kunden, Referenzen oder Kennzahlen; nur
 * belegbare Zahlen aus dem eigenen Haus (272 Agenten, 15 Abteilungen, 5 Ebenen,
 * Quelle: `src/data/team-agents.ts`). Zeitgewinne bleiben qualitativ.
 */

type Link = { href: string; label: string };
type UseCase = { no: string; title: string; tag: string; system: string; human: string; gain: string };
type Control = { key: string; title: string; text: string };
type Step = { num: string; title: string; text: string };

type HomeCopy = {
  hero: {
    termLabel: string;
    termTitle: string;
    prompt: string;
    foot: string;
    intro: (n: number, d: number) => ReactNode;
    primary: Link;
    secondary: Link;
    metrics: (n: number, d: number, l: number) => { value: string; label: string }[];
    note: string;
  };
  levels: { level: string; role: string; detail: string }[];
  useCases: {
    kicker: string;
    title: string;
    intro: string;
    blockSystem: string;
    blockHuman: string;
    items: UseCase[];
    proof: () => ReactNode;
  };
  group: {
    kicker: string;
    title: string;
    intro: string;
    note: string;
    own: { title: string; label: string; text: string; link: Link };
    origin: {
      kicker: string;
      title: (n: number) => string;
      p1: ReactNode;
      p2: ReactNode;
      primary: Link;
      secondary: Link;
      termLabel: string;
      bar: string;
      prompt: string;
      keyUmbrella: string;
      keyFirms: string;
      keyFramework: string;
      keyBehind: string;
      firmsValue: (n: number) => string;
      foot: string;
    };
  };
  system: {
    kicker: string;
    title: string;
    intro: string;
    cards: { title: string; text: string }[];
    deptsLabel: string;
    deptsRest: string;
    bottom: (n: number) => string;
    hil: string;
    teamLink?: Link;
  };
  control: {
    kicker: string;
    title: string;
    intro: string;
    items: Control[];
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    steps: Step[];
  };
  cta: {
    kicker: string;
    title: string;
    text: string;
    secondary: Link;
  };
};

const COPY: Record<StageLang, HomeCopy> = {
  de: {
    hero: {
      termLabel: "Aufbau des Agentensystems",
      termTitle: "system · struktur",
      prompt: "root@mohr-more:~$ system --levels",
      foot: "kontrolle:",
      intro: (n, d) => (
        <>
          MOHR & MORE ist eine Gruppe eigener Firmen: Handel, Telefonie, Sprache, Infrastruktur.
          Was sie verbindet, ist ein System aus {n} KI-Agenten in {d} Abteilungen. Sie übernehmen
          wiederkehrende Arbeit in Vertrieb, Marketing, Support und Backoffice — kritische Schritte
          bleiben bei Ihnen.
        </>
      ),
      primary: { href: "#einsatzgebiete", label: "Einsatzgebiete ansehen" },
      secondary: { href: "/kontakt", label: "Erstgespräch vereinbaren" },
      metrics: (n, d, l) => [
        { value: String(n), label: "Agenten im System" },
        { value: String(d), label: "Abteilungen" },
        { value: String(l), label: "Hierarchie-Ebenen" },
      ],
      note: "Für einen einzelnen Prozess startet ein kleines Agententeam. Es wächst mit der Aufgabe und mit der Messung — der Rest des Systems bleibt im Hintergrund.",
    },
    levels: [
      { level: "Ebene 0", role: "Geschäftsführung", detail: "KALi · CEO (KI)" },
      { level: "Ebene 1", role: "C-Level", detail: "Strategie, Innovation, Qualität" },
      { level: "Ebene 2", role: "Direktion", detail: "Fachliche Führung je Abteilung" },
      { level: "Ebene 3", role: "Fachbereiche", detail: "Spezialisten für Aufgaben" },
      { level: "Ebene 4", role: "Ausführung", detail: "Operative Agenten" },
    ],
    useCases: {
      kicker: "Einsatzgebiete",
      title: "Einsatzgebiete. Was das System übernimmt.",
      intro:
        "Sechs Aufgaben, die das System für Ihr Unternehmen übernehmen kann — mit dem, was das System tut, und dem, was beim Menschen bleibt.",
      blockSystem: "Das System",
      blockHuman: "Der Mensch",
      items: [
        {
          no: "01",
          title: "Leadgenerierung & Vertrieb",
          tag: "Vom Lead zum Termin",
          system:
            "Recherchiert passende Unternehmen und Ansprechpartner, schreibt sie persönlich an, qualifiziert Antworten und schlägt Termine vor. Jeder Schritt wird protokolliert.",
          human:
            "Angebot, Preis und Abschluss bleiben bei Ihnen. Was das System zusagen darf, legen Sie vorher fest.",
          gain: "Aus Anfragen werden qualifizierte Termine — nachvollziehbar dokumentiert.",
        },
        {
          no: "02",
          title: "Social Media & Marketing",
          tag: "Redaktion & Kampagnen",
          system:
            "Plant Beiträge, schreibt Texte, erstellt Grafiken und bereitet Kampagnen und Themen aus Trends und Suchanfragen vor.",
          human:
            "Veröffentlicht wird nach Ihrer Freigabe. Sprache, Marke und Grenzen legt Ihr Team fest.",
          gain: "Die Redaktion läuft weiter, ohne dass jede Aufgabe von Hand angestoßen wird.",
        },
        {
          no: "03",
          title: "Kundensupport",
          tag: "Telefon, Chat, E-Mail",
          system:
            "Beantwortet wiederkehrende Fragen zu Bestellung, Lieferung, Retoure und Rechnung, prüft den Status im System und leitet Sonderfälle mit Kontext weiter.",
          human: "Erstattungen über einem Grenzwert und abweichende Fälle entscheidet ein Mensch.",
          gain: "Kürzere Wartezeiten und weniger Rückfragen im Tagesgeschäft.",
        },
        {
          no: "04",
          title: "Buchhaltung & Controlling",
          tag: "Belege & Kennzahlen",
          system:
            "Liest Belege und Rechnungen, ordnet sie zu, gleicht Zahlungen ab, erinnert an offene Posten und bereitet Kennzahlen und Abweichungen als Bericht vor.",
          human:
            "Buchungen und Freigaben prüft ein Mensch. Die Steuerberatung bleibt bei Ihrer Kanzlei.",
          gain: "Belege und Zahlen sind aktuell, bevor der Monatsabschluss beginnt.",
        },
        {
          no: "05",
          title: "Telefonie & Termine",
          tag: "Anrufe & Buchung",
          system:
            "Nimmt Anrufe an, beantwortet Fragen, vergibt, verschiebt und bestätigt Termine — auf Wunsch in mehreren Sprachen.",
          human:
            "Grenzen und Freigaben legen Sie fest; kritische Anliegen gehen mit Kontext an einen Menschen.",
          gain: "Erreichbar auch außerhalb der Geschäftszeiten, ohne dass jemand danebensitzt.",
        },
        {
          no: "06",
          title: "Recruiting & Verwaltung",
          tag: "Bewerbungen & Backoffice",
          system:
            "Liest Bewerbungen, gleicht sie mit der Stelle ab, fordert fehlende Unterlagen an, koordiniert Gespräche und übernimmt wiederkehrende Verwaltungsaufgaben.",
          human:
            "Einladung, Zusage und Absage kommen von Ihnen. Personalentscheidungen trifft ein Mensch.",
          gain: "Weniger Verwaltungsarbeit, ohne die Entscheidung abzugeben.",
        },
      ],
      proof: () => (
        <>
          <strong>Im eigenen Betrieb belegt:</strong>{" "}
          <a href="https://termintelefon.de" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            TerminTelefon.de
          </a>{" "}
          nimmt Anfragen an und vergibt Termine. Alles10Euro beantwortet Bestellstatus und Retouren.
          MOHR & MORE fährt Social Media, Online-Marketing und SEO.{" "}
          <a href="/ueber-uns" className="stage-inline-link">
            Was bei uns läuft →
          </a>
        </>
      ),
    },
    group: {
      kicker: "Die Gruppe",
      title: "Eigene Firmen, ein System.",
      intro:
        "MOHR & MORE ist keine einzelne Marke, sondern der Zusammenhang eigener Unternehmen. Jede Firma steht für sich: eigener Name, eigener Markt, eigene Verantwortung. Was sie teilen, ist das System, mit dem sie arbeiten.",
      note: "Jede dieser Firmen ist ein eigenes Unternehmen — keine Marke, keine Abteilung. Was sie verbindet, ist die Zusammenarbeit unter dem Dach von MOHR & MORE.",
      own: {
        title: "Bei uns läuft es schon ohne Menschen.",
        label: "Im eigenen Betrieb",
        text: "TerminTelefon.de ist eine eigene Firma der Gruppe. Das Tagesgeschäft läuft zu 99 bis 100 Prozent autonom: Anfragen annehmen, Termine vergeben, Bestätigungen schicken. Verbindlich wird trotzdem nichts ohne Regel oder Freigabe — genau das ist der Unterschied zwischen Autonomie und Kontrolle.",
        link: { href: "/ueber-uns", label: "Mehr über uns und unsere Firmen →" },
      },
      origin: {
        kicker: "Der Rahmen",
        title: (n) => `Zwei Unternehmer. ${n} Firmen. Ein Rahmen.`,
        p1: (
          <>
            MOHR & MORE ist das Dach, unter dem die eigenen Firmen geführt werden. Möglich macht das
            die <strong>Zero Human Company</strong>: ein Rahmen, in dem KI-Agenten die laufende
            Arbeit übernehmen. <strong>Zero Economy</strong> heißt das Prinzip — keine Mitarbeiter
            und keine Gehaltskosten für das Tagesgeschäft. Die Entscheidungen bleiben bei den
            Menschen.
          </>
        ),
        p2: (
          <>
            Hinter dem Rahmen steht <strong>Zeronomy.tech</strong> — die Firma hinter der Zero Human
            Company. MOHR & MORE arbeitet mit diesem Rahmen.
          </>
        ),
        primary: { href: "/zero-humans", label: "Was heißt Zero Human?" },
        secondary: { href: ZERONOMY_URL, label: "Zeronomy.tech ansehen ↗" },
        termLabel: "Vom Dach bis zur Herkunft",
        bar: "herkunft",
        prompt: "root@mohr-more:~$ system --origin",
        keyUmbrella: "dach",
        keyFirms: "firmen",
        keyFramework: "rahmen",
        keyBehind: "dahinter",
        firmsValue: (n) => `${n} eigene Unternehmen`,
        foot: "prinzip:",
      },
    },
    system: {
      kicker: "Das System",
      title: "Das System ist das Unternehmen.",
      intro:
        "Kein einzelner Bot, sondern ein Betrieb: Forschung, Engineering, Marketing, Finanzen, Qualität. Jede Abteilung hat Aufgaben, Zuständigkeiten und eine Eskalation. Was in unseren Firmen anfällt, läuft durch dieses System.",
      cards: [
        {
          title: "Abteilungen statt Einzelbots",
          text: "Jede Abteilung hat Aufgaben, Zuständigkeiten und eine Eskalation. Das System arbeitet wie ein Betrieb, nicht wie eine Sammlung einzelner Bots.",
        },
        {
          title: "Das System führt den Betrieb",
          text: "Es steuert die eigenen Firmen: Commerce, Telefonie, Infrastruktur, Sprache. Was dort passiert, ist der laufende Betrieb.",
        },
        {
          title: "Kontrolle ist eingebaut",
          text: "Kritische Schritte laufen erst nach Freigabe. Die Grenzen legen die Menschen fest, die die Verantwortung tragen.",
        },
      ],
      deptsLabel: "Abteilungen & Größe",
      deptsRest:
        "Dazu Sicherheit & Qualität, Betrieb, Design & Doku, Prototyping, Innovation, Systemadministration und die Geschäftsführung.",
      bottom: (n) =>
        `${n} Agenten sind über Jahre entstanden. Abteilungen beliefern, prüfen und korrigieren einander — wie in einem gewachsenen Unternehmen. Für einen Prozess braucht es nur ein kleines Agententeam: Es startet mit einer klaren Aufgabe und wächst mit der Messung.`,
      hil: "Bei Ihnen bleibt die Entscheidung.",
      teamLink: { href: "/zero-humans/team", label: "Das KI-Team ansehen" },
    },
    control: {
      kicker: "Kontrolle",
      title: "Human in the loop. Bei Ihnen bleibt die Entscheidung.",
      intro:
        "Das System übernimmt die Wiederholung. Der Mensch übernimmt die Verantwortung. Vier Regeln gelten für jeden Prozess, den wir begleiten.",
      items: [
        {
          key: "freigabe",
          title: "Freigaben",
          text: "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen Sie fest.",
        },
        {
          key: "rechte",
          title: "Rechte",
          text: "Agenten sehen und ändern nur, was für ihren Prozess freigegeben ist.",
        },
        {
          key: "protokoll",
          title: "Protokoll",
          text: "Jede Aktion bleibt nachvollziehbar: wer, was, wann, mit welchem Ergebnis.",
        },
        {
          key: "eskalation",
          title: "Eskalation",
          text: "Grenzfälle und Konflikte gehen mit Kontext an einen Menschen, nicht in eine Sackgasse.",
        },
      ],
    },
    process: {
      kicker: "Zusammenarbeit",
      title: "In drei Schritten zum ersten Prozess.",
      intro:
        "Wir starten nicht mit einem großen Transformationsprogramm. Wir starten mit einem Ablauf, der sich messen lässt.",
      steps: [
        {
          num: "01",
          title: "Prozess verstehen",
          text: "Wir sehen uns den Ablauf an, die Systeme dahinter, die Regeln und die Ausnahmen. Ergebnis: ein abgegrenzter Prozess mit klarer Messgröße.",
        },
        {
          num: "02",
          title: "Pilot definieren",
          text: "Wir grenzen den Ablauf ab, legen die Messgröße fest und bestimmen, welche Schritte das System übernimmt und wo Freigaben nötig sind.",
        },
        {
          num: "03",
          title: "Integrieren & betreiben",
          text: "Anbindung an Ihre Systeme, Rechte, Protokollierung und Übergabe. Danach entscheidet die Messung, ob wir erweitern.",
        },
      ],
    },
    cta: {
      kicker: "Nächster Schritt",
      title: "Sie sprechen mit der Gruppe, nicht mit einem KI-Anbieter.",
      text: "MOHR & MORE ist eine Gruppe eigener Firmen, betrieben mit demselben System. Wenn ein Ablauf aus Ihrem Haus passt, sehen wir ihn uns im Erstgespräch an: was das System übernimmt, welche Systeme angebunden werden und wo die Entscheidung bei Ihnen bleibt.",
      secondary: { href: "/ueber-uns", label: "Mehr über uns" },
    },
  },
  en: {
    hero: {
      termLabel: "Structure of the agent system",
      termTitle: "system · structure",
      prompt: "root@mohr-more:~$ system --levels",
      foot: "control:",
      intro: (n, d) => (
        <>
          MOHR & MORE is a group of companies we own: commerce, telephony, voice, infrastructure.
          What they share is a system of {n} AI agents in {d} departments. They take over repetitive
          work in sales, marketing, support and back office — critical steps stay with you.
        </>
      ),
      primary: { href: "#use-cases", label: "See use cases" },
      secondary: { href: "/en/contact", label: "Book an intro call" },
      metrics: (n, d, l) => [
        { value: String(n), label: "Agents in the system" },
        { value: String(d), label: "Departments" },
        { value: String(l), label: "Hierarchy levels" },
      ],
      note: "For a single process, a small agent team starts. It grows with the task and with the measurement — the rest of the system stays in the background.",
    },
    levels: [
      { level: "Level 0", role: "Executive", detail: "KALi · CEO (AI)" },
      { level: "Level 1", role: "C-Level", detail: "Strategy, innovation, quality" },
      { level: "Level 2", role: "Director", detail: "Functional leadership per department" },
      { level: "Level 3", role: "Team", detail: "Specialists for tasks" },
      { level: "Level 4", role: "Execution", detail: "Operative agents" },
    ],
    useCases: {
      kicker: "Use cases",
      title: "Use cases. What the system takes over.",
      intro:
        "Six tasks the system can take over for your company — with what the system does and what stays with the human.",
      blockSystem: "The system",
      blockHuman: "The human",
      items: [
        {
          no: "01",
          title: "Lead generation & sales",
          tag: "From lead to appointment",
          system:
            "Researches suitable companies and contacts, reaches out to them personally, qualifies responses and proposes appointments. Every step is logged.",
          human:
            "Proposal, price and closing stay with you. What the system may commit to is defined in advance.",
          gain: "Inquiries become qualified appointments — documented and traceable.",
        },
        {
          no: "02",
          title: "Social media & marketing",
          tag: "Editorial & campaigns",
          system:
            "Plans posts, writes copy, creates graphics and prepares campaigns and topics from trends and search queries.",
          human:
            "Publication follows your approval. Your team sets the voice, the brand and the limits.",
          gain: "The editorial calendar keeps running without every task being kicked off by hand.",
        },
        {
          no: "03",
          title: "Customer support",
          tag: "Phone, chat, email",
          system:
            "Answers recurring questions about orders, delivery, returns and invoices, checks the status in the system and hands edge cases over with context.",
          human: "Refunds above a threshold and unusual cases are decided by a person.",
          gain: "Shorter wait times and fewer follow-up questions in daily business.",
        },
        {
          no: "04",
          title: "Accounting & controlling",
          tag: "Receipts & metrics",
          system:
            "Reads receipts and invoices, assigns them, reconciles payments, reminds about open items and prepares metrics and variances as a report.",
          human:
            "Bookings and approvals are checked by a person. Tax advice stays with your accountant.",
          gain: "Receipts and figures are up to date before the month-end close begins.",
        },
        {
          no: "05",
          title: "Telephony & appointments",
          tag: "Calls & booking",
          system:
            "Takes calls, answers questions, assigns, reschedules and confirms appointments — in several languages if needed.",
          human:
            "You set the limits and approvals; critical concerns go to a person with context.",
          gain: "Reachable outside business hours, without someone sitting next to it.",
        },
        {
          no: "06",
          title: "Recruiting & administration",
          tag: "Applications & back office",
          system:
            "Reads applications, matches them against the role, requests missing documents, coordinates interviews and takes over recurring admin tasks.",
          human:
            "Invitations, offers and rejections come from you. Hiring decisions are made by a person.",
          gain: "Less admin work, without giving up the decision.",
        },
      ],
      proof: () => (
        <>
          <strong>Proven in our own operations:</strong>{" "}
          <a href="https://termintelefon.de" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
            TerminTelefon.de
          </a>{" "}
          takes inquiries and books appointments. Alles10Euro answers order-status and returns
          questions. MOHR & MORE runs social media, online marketing and SEO.{" "}
          <a href="/en/about" className="stage-inline-link">
            What runs at our company →
          </a>
        </>
      ),
    },
    group: {
      kicker: "The group",
      title: "Own companies. One system.",
      intro:
        "MOHR & MORE is not a single brand but the connection between companies we own. Each company stands on its own: its own name, its own market, its own responsibility. What they share is the system they work with.",
      note: "Each of these companies is its own business — not a brand, not a department. What connects them is working together under the MOHR & MORE umbrella.",
      own: {
        title: "In our own operations, it already runs without humans.",
        label: "In our own operations",
        text: "TerminTelefon.de is a company of the group. Daily business runs 99 to 100 percent autonomously: taking inquiries, booking appointments, sending confirmations. Nothing binding happens without a rule or an approval — that is exactly the difference between autonomy and control.",
        link: { href: "/en/about", label: "More about us and our companies →" },
      },
      origin: {
        kicker: "The framework",
        title: (n) => `Two entrepreneurs. ${n} companies. One framework.`,
        p1: (
          <>
            MOHR & MORE is the umbrella under which our own companies are run. What makes this
            possible is the <strong>Zero Human Company</strong>: a framework in which AI agents take
            over the running work. <strong>Zero Economy</strong> is the principle — no employees and
            no payroll costs for daily business. The decisions stay with the people.
          </>
        ),
        p2: (
          <>
            Behind the framework stands <strong>Zeronomy.tech</strong> — the company behind the Zero
            Human Company. MOHR & MORE works with this framework.
          </>
        ),
        // /zero-humans gibt es nur auf Deutsch; in Englisch führt der Primärbutton zur Zeronomy.tech.
        primary: { href: ZERONOMY_URL, label: "What does Zero Human mean? ↗" },
        secondary: { href: "/en/contact", label: "Book an intro call" },
        termLabel: "From the umbrella to its origin",
        bar: "origin",
        prompt: "root@mohr-more:~$ system --origin",
        keyUmbrella: "umbrella",
        keyFirms: "firms",
        keyFramework: "framework",
        keyBehind: "behind",
        firmsValue: (n) => `${n} own companies`,
        foot: "principle:",
      },
    },
    system: {
      kicker: "The system",
      title: "The system is the company.",
      intro:
        "Not a single bot but an operation: research, engineering, marketing, finance, quality. Each department has tasks, responsibilities and an escalation path. What comes up in our companies runs through this system.",
      cards: [
        {
          title: "Departments instead of single bots",
          text: "Each department has tasks, responsibilities and an escalation path. The system works like an operation, not like a collection of individual bots.",
        },
        {
          title: "The system runs the operation",
          text: "It steers our own companies: commerce, telephony, infrastructure, voice. What happens there is the ongoing operation.",
        },
        {
          title: "Control is built in",
          text: "Critical steps run only after approval. The people who carry the responsibility set the limits.",
        },
      ],
      deptsLabel: "Departments & size",
      deptsRest:
        "Plus Safety & Quality, Operations, Design & Documentation, Prototyping, Innovation, System Administration and Executive.",
      bottom: (n) =>
        `${n} agents have been built over years. Departments supply, check and correct one another — as in a grown company. For a single process you only need a small agent team: it starts with a clear task and grows with the measurement.`,
      hil: "The decision stays with you.",
    },
    control: {
      kicker: "Control",
      title: "Human in the loop. The decision stays with you.",
      intro:
        "The system takes over repetition. The human takes over responsibility. Four rules apply to every process we accompany.",
      items: [
        {
          key: "approval",
          title: "Approvals",
          text: "Critical steps run only after human confirmation. You set the limits.",
        },
        {
          key: "permissions",
          title: "Permissions",
          text: "Agents see and change only what is released for their process.",
        },
        {
          key: "log",
          title: "Log",
          text: "Every action remains traceable: who, what, when, with which result.",
        },
        {
          key: "escalation",
          title: "Escalation",
          text: "Edge cases and conflicts go to a person with context, not into a dead end.",
        },
      ],
    },
    process: {
      kicker: "Working together",
      title: "Three steps to the first process.",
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
    },
    cta: {
      kicker: "Next step",
      title: "You talk to the group, not to an AI vendor.",
      text: "MOHR & MORE is a group of companies we own, run with the same system. If a process from your company fits, we look at it in the intro call: what the system takes over, which systems are connected and where the decision stays with you.",
      secondary: { href: "/en/about", label: "More about us" },
    },
  },
};

export function StageHomePage({ lang = "de" }: { lang?: StageLang } = {}) {
  const t = COPY[lang];
  const data = getStageData(lang);
  // Die acht größten Abteilungen; die übrigen stehen als Fließtext darunter.
  const departments = data.departments.slice(0, 8);
  const pilot = pilotCopy(lang);

  return (
    <main id="main">
      {/* ── Hero ── */}
      <section className="stage-hero" aria-labelledby="stage-hero-title">
        <div className="mm-container">
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">MOHR &amp; MORE BUSINESS // 2026</span>
              <h1 id="stage-hero-title">
                Commerce.
                <br />
                Technology.
                <br />
                Execution.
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

              <StageStats items={t.hero.metrics(data.agentCount, data.departments.length, data.levels.length)} />
              <p className="stage-hero__note">{t.hero.note}</p>
            </div>

            <div className="stage-term" aria-label={t.hero.termLabel}>
              <StageTermBar title={t.hero.termTitle} right={String(data.agentCount)} />
              <div className="stage-term__body">
                <span className="stage-term__prompt">{t.hero.prompt}</span>
                {t.levels.map((l) => (
                  <StageTermRow key={l.level} label={l.level}>
                    {l.role}
                    <span className="stage-term__dim" style={{ display: "block" }}>
                      {l.detail}
                    </span>
                  </StageTermRow>
                ))}
              </div>
              <div className="stage-term__foot">
                {t.hero.foot} <span className="stage-term__ok">human in the loop</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Einsatzgebiete: konkrete Aufgaben für Kunden ── */}
      <section className="stage-section" id={lang === "en" ? "use-cases" : "einsatzgebiete"}>
        <div className="mm-container">
          <StageSectionHeader kicker={t.useCases.kicker} title={t.useCases.title} intro={t.useCases.intro} />

          <div className="stage-grid stage-grid--2">
            {t.useCases.items.map((u) => (
              <StageBranchCard
                key={u.no}
                no={u.no}
                title={u.title}
                tag={u.tag}
                gain={u.gain}
                blocks={[
                  { label: t.useCases.blockSystem, text: u.system },
                  { label: t.useCases.blockHuman, text: u.human },
                ]}
              />
            ))}
          </div>

          <p className="stage-usecase-proof">{t.useCases.proof()}</p>
        </div>
      </section>

      {/* ── Die Gruppe ── */}
      <section className="stage-section" id={lang === "en" ? "group" : "gruppe"}>
        <div className="mm-container">
          <StageSectionHeader kicker={t.group.kicker} title={t.group.title} intro={t.group.intro} />
          <ul className="stage-projects">
            {GROUP_FIRMS.map((p) => (
              <li key={p.name}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="stage-projects__link">
                    <strong>{p.name}</strong>
                  </a>
                ) : (
                  <strong>{p.name}</strong>
                )}
                <span>{lang === "en" ? p.fieldEn : p.field}</span>
              </li>
            ))}
          </ul>
          <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-muted)", fontSize: "var(--mm-text-sm)", maxWidth: "80ch" }}>
            {t.group.note}
          </p>

          <div className="stage-glass stage-card" style={{ marginTop: "var(--mm-space-8)" }}>
            <div className="stage-card__top">
              <h3>{t.group.own.title}</h3>
              <span className="stage-mono-label">{t.group.own.label}</span>
            </div>
            <p className="stage-card__text" style={{ maxWidth: "76ch" }}>
              {t.group.own.text}
            </p>
            <p style={{ margin: 0 }}>
              <a href={t.group.own.link.href} className="stage-inline-link">
                {t.group.own.link.label}
              </a>
            </p>
          </div>

          {/* Brücke: erste Nennung von Zero Human Company und Zeronomy.tech. */}
          <div className="stage-glass stage-origin" style={{ marginTop: "var(--mm-space-8)" }}>
            <div className="stage-origin__copy">
              <span className="stage-kicker">{t.group.origin.kicker}</span>
              <h3 className="stage-origin__title">{t.group.origin.title(GROUP_FIRMS.length)}</h3>
              <p>{t.group.origin.p1}</p>
              <p>{t.group.origin.p2}</p>
              <div className="stage-actions">
                {t.group.origin.primary.href.startsWith("http") ? (
                  <a
                    href={t.group.origin.primary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mm-btn mm-btn-primary"
                  >
                    {t.group.origin.primary.label}
                  </a>
                ) : (
                  <a href={t.group.origin.primary.href} className="mm-btn mm-btn-primary">
                    {t.group.origin.primary.label}
                  </a>
                )}
                <a
                  href={t.group.origin.secondary.href}
                  {...(t.group.origin.secondary.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mm-btn mm-btn-secondary"
                >
                  {t.group.origin.secondary.label}
                </a>
              </div>
            </div>

            <aside className="stage-term" aria-label={t.group.origin.termLabel}>
              <StageTermBar title={t.group.origin.bar} right="zeronomy.tech" tone="mint" />
              <div className="stage-term__body">
                <span className="stage-term__prompt">{t.group.origin.prompt}</span>
                <StageTermRow label={t.group.origin.keyUmbrella}>MOHR &amp; MORE BUSINESS</StageTermRow>
                <StageTermRow label={t.group.origin.keyFirms}>
                  {t.group.origin.firmsValue(GROUP_FIRMS.length)}
                </StageTermRow>
                <StageTermRow label={t.group.origin.keyFramework}>Zero Human Company</StageTermRow>
                <StageTermRow label={t.group.origin.keyBehind}>Zeronomy.tech</StageTermRow>
              </div>
              <div className="stage-term__foot">
                {t.group.origin.foot} <span className="stage-term__ok">zero economy</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Das System ── */}
      <section className="stage-section" id="system">
        <div className="mm-container">
          <StageSectionHeader kicker={t.system.kicker} title={t.system.title} intro={t.system.intro} />
          <div className="stage-grid stage-grid--3">
            {t.system.cards.map((c) => (
              <article className="stage-glass stage-card" key={c.title}>
                <div className="stage-card__top">
                  <h3>{c.title}</h3>
                  <span className="stage-mono-label">[ ok ]</span>
                </div>
                <p style={{ margin: 0, color: "var(--mm-color-muted)", fontSize: "var(--mm-text-sm)", lineHeight: 1.6 }}>
                  {c.text}
                </p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "var(--mm-space-10)" }}>
            <span className="stage-mono-label">{t.system.deptsLabel}</span>
            <div className="stage-depts" style={{ marginTop: "var(--mm-space-4)" }}>
              {departments.map((d) => (
                <div className="stage-dept" key={d.name}>
                  <span>{d.name}</span>
                  <strong>{d.count}</strong>
                </div>
              ))}
            </div>
            <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-faint)", fontSize: "var(--mm-text-sm)" }}>
              {t.system.deptsRest}
            </p>
          </div>

          <div style={{ marginTop: "var(--mm-space-8)", display: "grid", gap: "var(--mm-space-4)", justifyItems: "start", maxWidth: "74ch" }}>
            <p style={{ margin: 0, color: "var(--mm-color-muted)" }}>{t.system.bottom(data.agentCount)}</p>
            <p className="stage-hil" style={{ margin: 0 }}>
              {t.system.hil}
            </p>
            {t.system.teamLink ? (
              <a href={t.system.teamLink.href} className="mm-btn mm-btn-secondary">
                {t.system.teamLink.label}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {/* ── Kontrolle ── */}
      <section className="stage-section" id={lang === "en" ? "control" : "kontrolle"}>
        <div className="mm-container">
          <div className="stage-term stage-term--flat">
            <StageTermBar title="governance" right="human in the loop" tone="mint" />
            <div className="stage-body-font" style={{ padding: "clamp(20px, 4vw, 40px)" }}>
              <span className="stage-kicker stage-kicker--mint">{t.control.kicker}</span>
              <h2 className="stage-section-title" style={{ color: "var(--stage-term-fg)" }}>
                {t.control.title}
              </h2>
              <p style={{ margin: "var(--mm-space-4) 0 0", maxWidth: "62ch", color: "var(--stage-term-dim)" }}>
                {t.control.intro}
              </p>

              <div className="stage-grid stage-grid--2" style={{ marginTop: "var(--mm-space-8)" }}>
                {t.control.items.map((c) => (
                  <div className="stage-dark-box" key={c.key}>
                    <span className="stage-dark-box__label">[ {c.key} ]</span>
                    <strong className="stage-dark-box__title">{c.title}</strong>
                    <span className="stage-dark-box__meta">{c.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ablauf ── */}
      <section className="stage-section" id={lang === "en" ? "process" : "ablauf"}>
        <div className="mm-container">
          <StageSectionHeader kicker={t.process.kicker} title={t.process.title} intro={t.process.intro} />
          <div className="stage-grid stage-grid--3">
            {t.process.steps.map((s) => (
              <article className="stage-glass stage-step" key={s.num}>
                <span className="stage-step__num">{s.num}</span>
                <h3 style={{ fontSize: "var(--mm-text-lg)" }}>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <StagePilotCard source="home" id="pilot" lang={lang} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="stage-section stage-section--tight" aria-labelledby="stage-cta-title">
        <div className="mm-container">
          <StageCtaBlock
            titleId="stage-cta-title"
            kicker={t.cta.kicker}
            title={t.cta.title}
            actions={
              <>
                <a href={pilotContactHref("home", lang)} className="mm-btn mm-btn-primary">
                  {pilot.cta}
                </a>
                <a href={t.cta.secondary.href} className="mm-btn mm-btn-secondary">
                  {t.cta.secondary.label}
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
