/**
 * Zeronomy.tech — Inhalte: Preise, Sicherheit, Integrationen, Über uns, Agenten.
 * Texte als Paare { de, en }; Platzhalter setzt der Build aus den Quelldaten.
 */
const t = (de, en) => ({ de, en });

export default {
  // -------------------------------------------------------------------------
  // Preise (Struktur wie bei MeinGPT: Pakete, Vergleich, Begleitung, FAQ)
  // -------------------------------------------------------------------------
  pricing: {
    meta: {
      title: t(
        "Preise — Pakete für jeden Einstieg | Zeronomy",
        "Pricing — packages for every start | Zeronomy",
      ),
      description: t(
        "Drei Pakete für Ihren Einstieg in Paperclip: Pilot, Abteilung und Unternehmen. Preise auf Anfrage — wir nennen sie im Erstgespräch.",
        "Three packages for your start with Paperclip: Pilot, Department and Company. Prices on request — we quote them in the intro call.",
      ),
    },
    hero: {
      kicker: t("Preise", "Pricing"),
      titleHtml: t(
        "Ein Einstieg, der mit Ihrer <em>Aufgabe wächst.</em>",
        "A start that grows with your <em>task.</em>",
      ),
      intro: t(
        "Sie beginnen mit dem, was heute ansteht. Jedes Paket startet mit einem klaren Prozess, festen Freigaben und einem Ansprechpartner. Die Preise nennen wir im Erstgespräch — sie hängen von Umfang, Systemen und Daten ab.",
        "You start with what is on your plate today. Every package starts with a clear process, fixed approvals and a dedicated contact. We quote prices in the intro call — they depend on scope, systems and data.",
      ),
      chips: [
        t("Kostenloses Erstgespräch", "Free intro call"),
        t("Fester Ansprechpartner", "Dedicated contact"),
        t("Human in the loop", "Human in the loop"),
        t("Messbarer Einstieg", "Measurable start"),
      ],
    },
    tiers: [
      {
        id: "pilot",
        name: t("Pilot", "Pilot"),
        tag: t("Für den ersten Prozess", "For the first process"),
        price: t("Auf Anfrage", "On request"),
        priceNote: t("Angebot nach Erstgespräch", "Proposal after intro call"),
        desc: t(
          "Ein abgegrenzter Prozess, ein kleines Agenten-Team und eine Messgröße, an der Sie den Nutzen ablesen.",
          "One scoped process, a small agent team and a success measure that shows you the value.",
        ),
        features: [
          t("Ein abgegrenzter Prozess", "One scoped process"),
          t("Kleines Agenten-Team aus dem Verzeichnis", "Small agent team from the directory"),
          t("Aufgaben, Freigaben und Protokoll in Paperclip", "Tasks, approvals and audit trail in Paperclip"),
          t("Anbindung der nötigen Systeme", "Connection of the required systems"),
          t("Messgröße und Übergabe", "Success measure and handover"),
        ],
        cta: { key: "contact", query: "paket=pilot", label: t("Pilot anfragen", "Request pilot") },
        featured: false,
        badge: "",
      },
      {
        id: "abteilung",
        name: t("Abteilung", "Department"),
        tag: t("Für mehrere Prozesse", "For several processes"),
        price: t("Auf Anfrage", "On request"),
        priceNote: t("Angebot nach Erstgespräch", "Proposal after intro call"),
        desc: t(
          "Mehrere Prozesse in einer Abteilung — mit festen Rollen, klaren Rechten und regelmäßiger Abstimmung.",
          "Several processes in one department — with fixed roles, clear permissions and regular reviews.",
        ),
        features: [
          t("Alles aus Pilot", "Everything in Pilot"),
          t("Mehrere Prozesse in einer Abteilung", "Several processes in one department"),
          t("Eigenes Agenten-Team mit Rollen und Rechten", "Dedicated agent team with roles and permissions"),
          t("Auswertung und regelmäßige Abstimmung", "Reporting and regular reviews"),
          t("Erweiterbar um weitere Abteilungen", "Extendable to more departments"),
        ],
        cta: { key: "contact", query: "paket=abteilung", label: t("Abteilung anfragen", "Request department package") },
        featured: true,
        badge: t("Empfohlen", "Recommended"),
      },
      {
        id: "unternehmen",
        name: t("Unternehmen", "Company"),
        tag: t("Für den ganzen Betrieb", "For the whole operation"),
        price: t("Auf Anfrage", "On request"),
        priceNote: t("Angebot nach Erstgespräch", "Proposal after intro call"),
        desc: t(
          "Der volle Rahmen: {agents} Agenten in {departments} Abteilungen, auf Ihre Systeme und Regeln zugeschnitten.",
          "The full frame: {agents} agents in {departments} departments, tailored to your systems and rules.",
        ),
        features: [
          t("Alles aus Abteilung", "Everything in Department"),
          t("Zugriff auf das gesamte Agentenverzeichnis", "Access to the entire agent directory"),
          t("Abteilungsübergreifende Eskalationen", "Cross-department escalations"),
          t("Sicherheits- und Rechtekonzept", "Security and permissions concept"),
          t("Begleitung beim Rollout", "Support during rollout"),
        ],
        cta: { key: "contact", query: "paket=unternehmen", label: t("Unternehmen anfragen", "Request company package") },
        featured: false,
        badge: "",
      },
    ],
    tierNote: t(
      "Alle Preise netto zuzüglich gesetzlicher Mehrwertsteuer. Umfang und Preis werden im Erstgespräch festgelegt.",
      "All prices net plus statutory VAT. Scope and price are agreed in the intro call.",
    ),
    included: {
      kicker: t("In jedem Paket", "In every package"),
      title: t("Was Sie immer bekommen.", "What you always get."),
      items: [
        {
          icon: "board",
          title: t("Paperclip-Zugang", "Paperclip access"),
          text: t(
            "Aufgaben, Projekte, Ziele, Rollen und Freigaben an einem Ort.",
            "Tasks, projects, goals, roles and approvals in one place.",
          ),
        },
        {
          icon: "lock",
          title: t("Human in the loop", "Human in the loop"),
          text: t(
            "Kritische Schritte warten auf Ihre Freigabe.",
            "Critical steps wait for your approval.",
          ),
        },
        {
          icon: "doc",
          title: t("Protokoll", "Audit trail"),
          text: t(
            "Jede Aktion bleibt nachvollziehbar.",
            "Every action stays traceable.",
          ),
        },
        {
          icon: "users",
          title: t("Ansprechpartner", "Dedicated contact"),
          text: t(
            "Ein fester Kontakt für Fragen und Änderungen.",
            "One fixed contact for questions and changes.",
          ),
        },
      ],
    },
    table: {
      kicker: t("Leistungsvergleich", "Comparison"),
      title: t("Was in welchem Paket steckt.", "What is in which package."),
      head: {
        feature: t("Leistung", "Feature"),
        pilot: t("Pilot", "Pilot"),
        abteilung: t("Abteilung", "Department"),
        unternehmen: t("Unternehmen", "Company"),
      },
      rows: [
        {
          feature: t("Abgegrenzte Prozesse", "Scoped processes"),
          values: [t("1", "1"), t("mehrere", "several"), t("unternehmensweit", "company-wide")],
        },
        {
          feature: t("Agenten-Team", "Agent team"),
          values: [t("klein", "small"), t("eigene Abteilung", "dedicated department"), t("alle {departments} Abteilungen", "all {departments} departments")],
        },
        {
          feature: t("Freigaben & Protokoll", "Approvals & audit trail"),
          values: [t("enthalten", "included"), t("enthalten", "included"), t("enthalten", "included")],
        },
        {
          feature: t("Rollen & Rechte", "Roles & permissions"),
          values: [t("enthalten", "included"), t("erweitert", "extended"), t("unternehmensweit", "company-wide")],
        },
        {
          feature: t("Auswertung", "Reporting"),
          values: [
            t("eine Messgröße", "one success measure"),
            t("regelmäßige Abstimmung", "regular reviews"),
            t("Begleitung beim Rollout", "support during rollout"),
          ],
        },
        {
          feature: t("Fester Ansprechpartner", "Dedicated contact"),
          values: [t("enthalten", "included"), t("enthalten", "included"), t("enthalten", "included")],
        },
        {
          feature: t("Preis", "Price"),
          values: [t("auf Anfrage", "on request"), t("auf Anfrage", "on request"), t("auf Anfrage", "on request")],
        },
      ],
    },
    guidance: {
      kicker: t("Begleitung", "Guidance"),
      title: t("Vom ersten Gespräch in den Betrieb.", "From first call to live operation."),
      intro: t(
        "Eine Lizenz allein bringt nichts, wenn niemand weiß, wo sie anfängt. Deshalb begleiten wir in drei Schritten — vom Verstehen bis zur Übergabe.",
        "A licence alone does little if nobody knows where to start. That is why we support you in three steps — from understanding to handover.",
      ),
      steps: [
        {
          no: "01",
          title: t("Prozess verstehen", "Understand the process"),
          text: t(
            "Wir sehen uns den Ablauf, die Systeme und die Regeln an. Ergebnis: ein abgegrenzter Prozess mit klarer Messgröße.",
            "We look at the workflow, the systems and the rules. Result: a scoped process with a clear success measure.",
          ),
        },
        {
          no: "02",
          title: t("Pilot aufsetzen", "Set up the pilot"),
          text: t(
            "Agenten-Team einrichten, Rechte und Freigaben festlegen, Systeme anbinden. Danach arbeiten alle im selben Workspace.",
            "Set up the agent team, define permissions and approvals, connect systems. Then everyone works in the same workspace.",
          ),
        },
        {
          no: "03",
          title: t("Betreiben und erweitern", "Operate and expand"),
          text: t(
            "Die Messung entscheidet, ob und welcher Prozess dazukommt. Wir begleiten den Übergang in den Alltag.",
            "The measurement decides whether and which process is added. We support the transition into daily work.",
          ),
        },
      ],
    },
    faq: {
      kicker: t("Fragen und Antworten", "Questions and answers"),
      title: t("Rund um Preise und Einstieg.", "About pricing and getting started."),
      items: [
        {
          q: t("Warum stehen hier keine Preise?", "Why are there no prices listed?"),
          a: t(
            "Weil der Umfang je Prozess sehr verschieden ist: Zahl der Systeme, Daten, Freigaben und Agenten. Wir nennen Ihnen im Erstgespräch ein konkretes Angebot — ohne Überraschungen.",
            "Because scope varies greatly between processes: number of systems, data, approvals and agents. We give you a concrete proposal in the intro call — without surprises.",
          ),
        },
        {
          q: t("Gibt es eine kostenlose Testphase?", "Is there a free trial?"),
          a: t(
            "Wir starten bewusst mit einem abgegrenzten Pilot. Ob und in welchem Umfang, legen wir im Erstgespräch fest.",
            "We deliberately start with a scoped pilot. Whether and to what extent is agreed in the intro call.",
          ),
        },
        {
          q: t("Welche Laufzeit hat ein Paket?", "What contract term applies?"),
          a: t(
            "Das hängt vom Paket ab. Die Laufzeit steht im Angebot und wird gemeinsam mit der Messgröße festgelegt.",
            "That depends on the package. The term is stated in the proposal and agreed together with the success measure.",
          ),
        },
        {
          q: t("Was kostet die Anbindung an unsere Systeme?", "What does connecting our systems cost?"),
          a: t(
            "Das hängt von den Systemen ab. Wir prüfen im Erstgespräch, welche Anbindung nötig ist, und kalkulieren sie im Angebot.",
            "That depends on the systems. In the intro call we clarify which connection is needed and include it in the proposal.",
          ),
        },
      ],
    },
    cta: {
      title: t("Die passende Lösung gemeinsam finden.", "Find the right fit together."),
      text: t(
        "Im Erstgespräch sehen wir uns Ihren Prozess an und klären Paket, Umfang und nächste Schritte.",
        "In the intro call we look at your process and clarify package, scope and next steps.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
    },
  },

  // -------------------------------------------------------------------------
  // Sicherheit
  // -------------------------------------------------------------------------
  security: {
    meta: {
      title: t(
        "Sicherheit & Kontrolle — Human in the loop | Zeronomy",
        "Security & control — human in the loop | Zeronomy",
      ),
      description: t(
        "Freigaben, Rechte, Protokoll und Eskalation: So behalten Menschen die Kontrolle über KI-Agenten in Paperclip.",
        "Approvals, permissions, audit trails and escalation: how people stay in control of AI agents in Paperclip.",
      ),
    },
    hero: {
      kicker: t("Sicherheit", "Security"),
      titleHtml: t(
        "Agenten arbeiten. <em>Menschen entscheiden.</em>",
        "Agents work. <em>People decide.</em>",
      ),
      intro: t(
        "Kontrolle ist kein Zusatz, sondern Teil des Ablaufs. In Paperclip sind Freigaben, Rechte, Protokoll und Eskalation eingebaut — von der ersten Aufgabe an.",
        "Control is not an add-on; it is part of the workflow. Approvals, permissions, audit trails and escalation are built into Paperclip — from the very first task.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
    },
    rules: {
      kicker: t("Vier Regeln", "Four rules"),
      title: t("Was für jeden Prozess gilt.", "What applies to every process."),
      items: [
        {
          no: "01",
          icon: "lock",
          title: t("Freigaben", "Approvals"),
          text: t(
            "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen Sie fest: Was darf ein Agent vorbereiten, was nur vorschlagen, was selbst senden?",
            "Critical steps only run after human confirmation. You set the boundaries: what may an agent prepare, what may it only suggest, what may it send on its own?",
          ),
        },
        {
          no: "02",
          icon: "key",
          title: t("Rechte", "Permissions"),
          text: t(
            "Agenten sehen und ändern nur, was für ihren Prozess freigegeben ist. Zugriffe werden je Rolle und Aufgabe vergeben.",
            "Agents only see and change what is released for their process. Access is granted per role and task.",
          ),
        },
        {
          no: "03",
          icon: "doc",
          title: t("Protokoll", "Audit trail"),
          text: t(
            "Jede Aktion bleibt nachvollziehbar: wer, was, wann und mit welchem Ergebnis. Kommentare und Statuswechsel gehören dazu.",
            "Every action stays traceable: who did what, when and with what result. Comments and status changes included.",
          ),
        },
        {
          no: "04",
          icon: "route",
          title: t("Eskalation", "Escalation"),
          text: t(
            "Grenzfälle und Konflikte gehen mit Kontext an einen Menschen — nicht in eine Sackgasse.",
            "Edge cases and conflicts go to a person with full context — not into a dead end.",
          ),
        },
      ],
    },
    flow: {
      kicker: t("Freigabe", "Approval"),
      title: t("So läuft eine Freigabe.", "How an approval works."),
      intro: t(
        "Der Unterschied zwischen „automatisch“ und „verantwortbar“ ist ein Status: In Review.",
        "The difference between “automatic” and “accountable” is one status: In Review.",
      ),
      steps: [
        {
          no: "01",
          title: t("Agent bereitet vor", "Agent prepares"),
          text: t(
            "Der Agent erledigt die Arbeit und legt das Ergebnis vor — mit Quellen, Entwurf oder Zusammenfassung.",
            "The agent does the work and presents the result — with sources, draft or summary.",
          ),
        },
        {
          no: "02",
          title: t("Aufgabe wird In Review", "Task moves to In Review"),
          text: t(
            "Der Status wechselt auf In Review. Die Aufgabe wartet; nichts wird veröffentlicht oder versendet.",
            "The status changes to In Review. The task waits; nothing is published or sent.",
          ),
        },
        {
          no: "03",
          title: t("Mensch entscheidet", "A person decides"),
          text: t(
            "Sie prüfen, korrigieren oder lehnen ab. Erst mit der Freigabe geht es weiter zu Done.",
            "You review, correct or reject. Only with approval does it move on to Done.",
          ),
        },
      ],
    },
    ops: {
      kicker: t("Im Betrieb", "In operations"),
      title: t("Sicherheit mit eigenen Agenten.", "Security with its own agents."),
      intro: t(
        "Sicherheit ist im Agentenverzeichnis keine Nebensache: {securityAgents} Agenten arbeiten in der Abteilung IT-Sicherheit.",
        "Security is not a side note in the agent directory: {securityAgents} agents work in the information security department.",
      ),
      items: [
        {
          title: t("Penetration Testing", "Penetration testing"),
          text: t("Prüft Systeme und Anwendungen auf Schwachstellen.", "Checks systems and applications for vulnerabilities."),
        },
        {
          title: t("Threat Intelligence", "Threat intelligence"),
          text: t("Beobachtet Bedrohungslagen und bereitet Funde auf.", "Monitors threat landscapes and summarises findings."),
        },
        {
          title: t("Forensik", "Forensics"),
          text: t("Untersucht Vorfälle und dokumentiert den Ablauf.", "Investigates incidents and documents what happened."),
        },
        {
          title: t("SOC", "SOC"),
          text: t("Beobachtet Betrieb und Sicherheitsvorfälle.", "Monitors operations and security incidents."),
        },
      ],
      redundancyTitle: t("Redundanz eingebaut", "Redundancy built in"),
      redundancyText: t(
        "{agents} Agenten in {departments} Abteilungen: Fällt ein Agent aus, übernimmt ein anderer aus dem Verzeichnis.",
        "{agents} agents in {departments} departments: if an agent fails, another from the directory takes over.",
      ),
    },
    scope: {
      kicker: t("Klare Grenzen", "Clear boundaries"),
      title: t("Was Agenten nie ohne Freigabe tun.", "What agents never do without approval."),
      items: [
        {
          title: t("Veröffentlichen", "Publish"),
          text: t("Beiträge, Kampagnen und Nachrichten gehen erst nach Ihrer Freigabe raus.", "Posts, campaigns and messages go out only after your approval."),
        },
        {
          title: t("Senden", "Send"),
          text: t("Angebote und E-Mails an Kunden verlassen das Haus erst nach Freigabe.", "Proposals and emails to customers leave the house only after approval."),
        },
        {
          title: t("Buchen & Zahlen", "Book & pay"),
          text: t("Buchungen und Zahlungen prüft ein Mensch.", "A person reviews postings and payments."),
        },
        {
          title: t("Personal", "People decisions"),
          text: t("Einladung, Zusage und Absage kommen von Ihnen.", "Invitations, offers and rejections come from you."),
        },
      ],
    },
    faq: {
      kicker: t("FAQ", "FAQ"),
      title: t("Fragen zu Sicherheit und Kontrolle.", "Questions about security and control."),
      items: [
        {
          q: t("Arbeitet bei Zeronomy niemand mehr?", "Does nobody work at Zeronomy any more?"),
          a: t(
            "Die operative Arbeit tragen KI-Agenten. Menschen setzen die Ziele, prüfen Ergebnisse und übernehmen kritische Freigaben.",
            "AI agents carry the operational work. People set goals, review results and take on critical approvals.",
          ),
        },
        {
          q: t("Was passiert, wenn ein Agent einen Fehler macht?", "What happens if an agent makes a mistake?"),
          a: t(
            "Kritische Schritte sind durch Freigaben geschützt. Jede Aktion wird protokolliert; Grenzfälle gehen mit Kontext an einen Menschen.",
            "Critical steps are protected by approvals. Every action is logged; edge cases go to a person with context.",
          ),
        },
        {
          q: t("Wo liegen meine Daten?", "Where is my data stored?"),
          a: t(
            "Diese Website wird bei Cloudflare Pages gehostet. Welche Systeme und Daten im Betrieb angebunden werden, klären wir im Erstgespräch und regeln wir vertraglich.",
            "This website is hosted on Cloudflare Pages. Which systems and data are connected in operations is clarified in the intro call and governed by contract.",
          ),
        },
        {
          q: t("Kann ich Rollen und Rechte selbst festlegen?", "Can I define roles and permissions myself?"),
          a: t(
            "Ja. Sie legen fest, welche Agenten welche Aufgaben bearbeiten und was sie sehen und ändern dürfen.",
            "Yes. You decide which agents work on which tasks and what they may see and change.",
          ),
        },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // Integrationen
  // -------------------------------------------------------------------------
  integrations: {
    meta: {
      title: t(
        "Integrationen — Paperclip arbeitet mit Ihren Systemen | Zeronomy",
        "Integrations — Paperclip works with your systems | Zeronomy",
      ),
      description: t(
        "E-Mail, Kalender, Telefonie, CRM, Dokumente, Tickets, Datenbanken und APIs: So bindet Paperclip Ihre Systeme an.",
        "Email, calendar, telephony, CRM, documents, tickets, databases and APIs: how Paperclip connects your systems.",
      ),
    },
    hero: {
      kicker: t("Integrationen", "Integrations"),
      titleHtml: t(
        "Paperclip spricht mit <em>Ihren Systemen.</em>",
        "Paperclip talks to <em>your systems.</em>",
      ),
      intro: t(
        "Agenten arbeiten nicht im luftleeren Raum. Sie brauchen Zugriff auf Postfach, Kalender, Tickets, Dokumente und Daten — so weit, wie Sie es freigeben.",
        "Agents do not work in a vacuum. They need access to inbox, calendar, tickets, documents and data — as far as you allow it.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "security", label: t("Sicherheit ansehen", "View security") },
    },
    cards: {
      kicker: t("Systeme", "Systems"),
      title: t("Was Paperclip anbinden kann.", "What Paperclip can connect to."),
      intro: t(
        "Acht Bereiche, in denen Agenten mit Ihren Systemen arbeiten. Welche Anbindung konkret nötig ist, klären wir im Erstgespräch.",
        "Eight areas where agents work with your systems. Which connection is actually needed is clarified in the intro call.",
      ),
      items: [
        {
          icon: "mail",
          title: t("E-Mail & Postfach", "Email & inbox"),
          text: t(
            "Anfragen landen als Aufgabe, Antworten werden als Entwurf vorbereitet und nach Freigabe versendet.",
            "Inquiries arrive as tasks, replies are prepared as drafts and sent after approval.",
          ),
        },
        {
          icon: "calendar",
          title: t("Kalender & Termine", "Calendar & appointments"),
          text: t(
            "Freie Zeiten finden, Termine vorschlagen, bestätigen und verschieben.",
            "Find free slots, propose meetings, confirm and reschedule.",
          ),
        },
        {
          icon: "phone",
          title: t("Telefonie", "Telephony"),
          text: t(
            "Anrufe annehmen, Anliegen erfassen und Termine buchen — auf Wunsch in mehreren Sprachen.",
            "Answer calls, capture requests and book appointments — in several languages if needed.",
          ),
        },
        {
          icon: "users",
          title: t("CRM & Vertrieb", "CRM & sales"),
          text: t(
            "Kontakte und Opportunities lesen, Notizen ergänzen und Follow-ups vorbereiten.",
            "Read contacts and opportunities, add notes and prepare follow-ups.",
          ),
        },
        {
          icon: "doc",
          title: t("Dokumente & Wissen", "Documents & knowledge"),
          text: t(
            "Verträge, Angebote und Richtlinien als Quelle für Entwürfe, Antworten und Zusammenfassungen.",
            "Contracts, proposals and policies as sources for drafts, replies and summaries.",
          ),
        },
        {
          icon: "chat",
          title: t("Tickets & Support", "Tickets & support"),
          text: t(
            "Anfragen bearbeiten, Status prüfen und Sonderfälle mit Kontext übergeben.",
            "Handle inquiries, check status and hand over edge cases with context.",
          ),
        },
        {
          icon: "database",
          title: t("Tabellen & Daten", "Tables & data"),
          text: t(
            "Reports vorbereiten, Daten abgleichen und Abweichungen sichtbar machen.",
            "Prepare reports, reconcile data and surface variances.",
          ),
        },
        {
          icon: "plug",
          title: t("APIs & Webhooks", "APIs & webhooks"),
          text: t(
            "Eigene Systeme anbinden und Ergebnisse zurückmelden — über Schnittstellen oder Dateiübergabe.",
            "Connect your own systems and report results back — via APIs or file exchange.",
          ),
        },
      ],
    },
    flow: {
      kicker: t("So läuft es", "How it works"),
      title: t("Vom System in die Aufgabe — und zurück.", "From system to task — and back."),
      steps: [
        {
          label: t("Ihre Systeme", "Your systems"),
          text: t("Postfach, Kalender, Tickets, Dokumente, Datenbanken.", "Inbox, calendar, tickets, documents, databases."),
        },
        {
          label: "Paperclip",
          text: t("Aufgaben, Agenten, Freigaben, Protokoll.", "Tasks, agents, approvals, audit trail."),
        },
        {
          label: t("Ergebnis", "Result"),
          text: t("Entwurf, Antwort, Termin oder Bericht — nach Ihrer Freigabe.", "Draft, reply, appointment or report — after your approval."),
        },
      ],
      note: t(
        "Nicht jede Anbindung ist sinnvoll — und nicht jede ist sofort möglich. Wir sagen offen, was geht.",
        "Not every connection makes sense — and not every one is possible right away. We tell you openly what works.",
      ),
    },
    steps: {
      kicker: t("Anbindung", "Connecting"),
      title: t("Drei Schritte zur Verbindung.", "Three steps to a connection."),
      items: [
        {
          no: "01",
          title: t("Systeme ansehen", "Review systems"),
          text: t("Wir prüfen, welche Systeme es gibt und welche Daten gebraucht werden.", "We review which systems exist and which data is needed."),
        },
        {
          no: "02",
          title: t("Zugänge klären", "Clarify access"),
          text: t("Rechte, Schnittstellen und Grenzen werden festgelegt.", "Permissions, interfaces and boundaries are defined."),
        },
        {
          no: "03",
          title: t("Testen & übergeben", "Test & hand over"),
          text: t("Die Anbindung wird mit echten Aufgaben getestet und dokumentiert.", "The connection is tested with real tasks and documented."),
        },
      ],
    },
    faq: {
      kicker: t("FAQ", "FAQ"),
      title: t("Fragen zu Integrationen.", "Questions about integrations."),
      items: [
        {
          q: t("Welche Systeme unterstützt Paperclip?", "Which systems does Paperclip support?"),
          a: t(
            "Paperclip ist offen für die gängigen Wege: API, Webhook, Dateiübergabe und E-Mail. Welche Systeme konkret angebunden werden, klären wir im Erstgespräch.",
            "Paperclip is open to the usual routes: API, webhook, file exchange and email. Which systems are connected in detail is clarified in the intro call.",
          ),
        },
        {
          q: t("Was passiert, wenn ein System keine Schnittstelle hat?", "What if a system has no interface?"),
          a: t(
            "Dann prüfen wir Alternativen wie Dateiübergabe oder manuelle Schritte. Wir sagen offen, wenn eine Anbindung nicht sinnvoll ist.",
            "Then we look at alternatives such as file exchange or manual steps. We tell you openly when a connection does not make sense.",
          ),
        },
        {
          q: t("Wer legt fest, welche Daten Agenten sehen?", "Who decides which data agents can see?"),
          a: t(
            "Sie. Rechte werden je Rolle und Prozess vergeben.",
            "You do. Permissions are granted per role and process.",
          ),
        },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // Über uns
  // -------------------------------------------------------------------------
  about: {
    meta: {
      title: t(
        "Über uns — die Plattform hinter der Zero Human Company | Zeronomy",
        "About us — the platform behind the Zero Human Company | Zeronomy",
      ),
      description: t(
        "Zeronomy.tech ist eine eigenständige Plattform für KI-Agenten und die Heimat von Paperclip: {agents} Agenten, {departments} Abteilungen, {levels} Ebenen.",
        "Zeronomy.tech is an independent platform for AI agents and the home of Paperclip: {agents} agents, {departments} departments, {levels} levels.",
      ),
    },
    hero: {
      kicker: t("Über uns", "About us"),
      titleHtml: t(
        "Die Plattform hinter der <em>Zero Human Company.</em>",
        "The platform behind the <em>Zero Human Company.</em>",
      ),
      intro: t(
        "Zeronomy.tech ist ein eigenständiges Produkt: eine Plattform, auf der Unternehmen mit KI-Agenten arbeiten. Unser Produkt heißt Paperclip.",
        "Zeronomy.tech is an independent product: a platform where companies work with AI agents. Our product is called Paperclip.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
    },
    story: {
      kicker: t("Worum es geht", "What drives us"),
      title: t(
        "Arbeit organisieren. Verantwortung lassen, wo sie hingehört.",
        "Organise work. Leave responsibility where it belongs.",
      ),
      paragraphs: [
        t(
          "KI kann heute Texte schreiben, recherchieren und Prozesse bearbeiten. Was fehlt, ist ein Ort, an dem diese Arbeit organisiert, geprüft und nachvollziehbar wird. Genau dafür bauen wir Paperclip.",
          "AI can write, research and work through processes today. What is missing is a place where this work is organised, reviewed and made traceable. That is exactly what we built Paperclip for.",
        ),
        t(
          "Paperclip bündelt {agents} Agenten in {departments} Abteilungen und {levels} Ebenen. Jeder Agent hat eine Rolle, eine Aufgabe und eine Eskalation. Menschen setzen Ziele, prüfen Ergebnisse und entscheiden, was verbindlich wird.",
          "Paperclip brings together {agents} agents in {departments} departments and {levels} levels. Every agent has a role, a task and an escalation path. People set goals, review results and decide what becomes binding.",
        ),
        t(
          "Die Plattform ist im eigenen Betrieb erprobt: Mit Paperclip betriebene Firmen der Gruppe nehmen Anfragen an, bearbeiten Support und führen Kampagnen. Was dort funktioniert, geben wir weiter — und was nicht, sagen wir offen.",
          "The platform is proven in our own operations: group companies running on Paperclip answer inquiries, handle support and run campaigns. What works there, we pass on — and what does not, we say openly.",
        ),
      ],
      facts: [
        { value: t("Köln", "Cologne"), label: t("Sitz", "Location") },
        { value: "{agents}", label: t("Agenten", "Agents") },
        { value: "{departments}", label: t("Abteilungen", "Departments") },
        { value: "{levels}", label: t("Ebenen", "Levels") },
      ],
    },
    principles: {
      kicker: t("Prinzipien", "Principles"),
      title: t("Woran wir uns messen lassen.", "What we hold ourselves to."),
      items: [
        {
          no: "01",
          title: t("Verantwortung", "Responsibility"),
          text: t(
            "Menschen entscheiden. Agenten bereiten vor, führen aus und dokumentieren — kritische Schritte nie ohne Freigabe.",
            "People decide. Agents prepare, execute and document — never a critical step without approval.",
          ),
        },
        {
          no: "02",
          title: t("Praxis statt Demo", "Practice over demo"),
          text: t(
            "Wir starten mit einem abgegrenzten Prozess und einer Messgröße. Nicht mit einem großen Transformationsprogramm.",
            "We start with a scoped process and a success measure. Not with a big transformation programme.",
          ),
        },
        {
          no: "03",
          title: t("Offenheit", "Openness"),
          text: t(
            "Wir sagen, was Paperclip kann — und was nicht. Grenzfälle und Grenzen gehören auf den Tisch.",
            "We say what Paperclip can do — and what it cannot. Edge cases and limits belong on the table.",
          ),
        },
        {
          no: "04",
          title: t("Eigenständiges Produkt", "Independent product"),
          text: t(
            "Zeronomy ist eine eigene Marke mit eigenem Produkt, eigener Oberfläche und eigenem Weg.",
            "Zeronomy is its own brand with its own product, its own interface and its own path.",
          ),
        },
      ],
    },
    company: {
      kicker: t("Rechtliches", "Legal"),
      text: t(
        "Zeronomy.tech ist eine Marke von MOHR & MORE Business, Köln. Anbieterangaben und Kontakt stehen im Impressum.",
        "Zeronomy.tech is a brand of MOHR & MORE Business, Cologne. Provider details and contact are listed in the legal notice.",
      ),
      link: { key: "impressum", label: t("Zum Impressum", "View legal notice") },
    },
  },

  // -------------------------------------------------------------------------
  // Agentenverzeichnis
  // -------------------------------------------------------------------------
  agents: {
    meta: {
      title: t(
        "Agenten — {agents} KI-Agenten in {departments} Abteilungen | Zeronomy",
        "Agents — {agents} AI agents in {departments} departments | Zeronomy",
      ),
      description: t(
        "Das Paperclip-Agentenverzeichnis: {agents} Agenten in {departments} Abteilungen und {levels} Ebenen. Rollen, Aufgaben und Beschreibungen im Überblick.",
        "The Paperclip agent directory: {agents} agents in {departments} departments and {levels} levels. Roles, tasks and descriptions at a glance.",
      ),
    },
    hero: {
      kicker: t("Agentenverzeichnis", "Agent directory"),
      titleHtml: t("{agents} Agenten. <em>Ein Team.</em>", "{agents} agents. <em>One team.</em>"),
      intro: t(
        "Jeder Agent in Paperclip hat eine Rolle, eine Abteilung und eine Ebene. Das Verzeichnis zeigt alle {agents} — von der Geschäftsführung bis zur Ausführung.",
        "Every agent in Paperclip has a role, a department and a level. The directory shows all {agents} — from executive management to execution.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
    },
    summary: {
      kicker: t("Abteilungen", "Departments"),
      title: t("Wo die Agenten arbeiten.", "Where the agents work."),
      intro: t(
        "Die Verteilung über {departments} Abteilungen. Die Zahlen stammen aus dem Agentenverzeichnis von Paperclip.",
        "The distribution across {departments} departments. The numbers come from the Paperclip agent directory.",
      ),
    },
    directory: {
      kicker: t("Verzeichnis", "Directory"),
      title: t("Alle Agenten.", "All agents."),
      intro: t(
        "Suchen Sie nach Namen, Rollen oder Abteilungen. Die Filter arbeiten direkt im Browser.",
        "Search by name, role or department. Filters work directly in your browser.",
      ),
      searchLabel: t("Agent oder Rolle suchen", "Search agent or role"),
      searchPlaceholder: t("z. B. Recherche, Marketing, Namen …", "e.g. research, marketing, names …"),
      deptLabel: t("Abteilung", "Department"),
      allDepts: t("Alle Abteilungen", "All departments"),
      levelLabel: t("Ebene", "Level"),
      allLevels: t("Alle Ebenen", "All levels"),
      reset: t("Filter zurücksetzen", "Reset filters"),
      empty: t("Keine Agenten gefunden.", "No agents found."),
      emptyHint: t("Bitte Suchbegriff oder Filter anpassen.", "Please adjust your search or filters."),
      count: t("{shown} von {total} Agenten", "{shown} of {total} agents"),
      statusLabel: t("Status", "Status"),
    },
    status: {
      active: t("Aktiv", "Active"),
      idle: t("Bereit", "Idle"),
      running: t("Läuft", "Running"),
      error: t("Fehler", "Error"),
    },
    note: t(
      "Die Beschreibungen stammen aus dem Agentenverzeichnis von Paperclip. Die Namen sind Rollenbezeichnungen und keine Angaben zu realen Personen.",
      "The descriptions come from the Paperclip agent directory. The names are role labels and do not refer to real people.",
    ),
  },
};
