/**
 * Zeronomy.tech — Inhalte der Produktseiten: Start, Paperclip, Einsatzgebiete.
 * Texte als Paare { de, en }; Platzhalter {agents}, {departments}, {levels},
 * {securityAgents} setzt der Build aus src/data/team-agents.ts ein.
 */
const t = (de, en) => ({ de, en });

export default {
  // -------------------------------------------------------------------------
  // Startseite
  // -------------------------------------------------------------------------
  home: {
    meta: {
      title: t(
        "Zeronomy — Die KI-Agenten-Plattform für Ihr Unternehmen | Paperclip",
        "Zeronomy — The AI agent platform for your business | Paperclip",
      ),
      description: t(
        "Zeronomy bündelt {agents} KI-Agenten in {departments} Abteilungen auf der Plattform Paperclip. Agenten erledigen die Arbeit, Menschen entscheiden. Jetzt Erstgespräch vereinbaren.",
        "Zeronomy brings {agents} AI agents in {departments} departments onto the Paperclip platform. Agents do the work, people decide. Book an intro call.",
      ),
    },
    hero: {
      kicker: t("Zeronomy.tech · Paperclip", "Zeronomy.tech · Paperclip"),
      titleHtml: t(
        'Geben Sie die Routine ab.<br><em>Behalten Sie die Entscheidung.</em>',
        'Hand off the routine.<br><em>Keep the decision.</em>',
      ),
      intro: t(
        "Zeronomy bündelt {agents} KI-Agenten in {departments} Abteilungen auf der Plattform Paperclip. Agenten recherchieren, schreiben, prüfen und arbeiten Aufgaben ab. Sie setzen die Ziele und geben frei, was passiert.",
        "Zeronomy brings {agents} AI agents in {departments} departments onto the Paperclip platform. Agents research, write, review and work through tasks. You set the goals and approve what happens.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
      stats: [
        { value: "{agents}", label: t("KI-Agenten", "AI agents") },
        { value: "{departments}", label: t("Abteilungen", "Departments") },
        { value: "{levels}", label: t("Ebenen", "Levels") },
        { value: "{securityAgents}", label: t("Agenten in der IT-Sicherheit", "Agents in information security") },
      ],
    },
    overview: {
      kicker: t("Überblick", "Overview"),
      title: t(
        "Alles, was Agenten brauchen, um wirklich zu arbeiten.",
        "Everything agents need to do real work.",
      ),
      intro: t(
        "Ein Chat beantwortet Fragen. Paperclip organisiert Arbeit: Aufgaben, Rollen, Projekte, Freigaben und ein Protokoll, das jede Entscheidung nachvollziehbar macht.",
        "A chat answers questions. Paperclip organises work: tasks, roles, projects, approvals and an audit trail that makes every decision traceable.",
      ),
      cards: [
        {
          icon: "users",
          title: t("Agenten & Abteilungen", "Agents & departments"),
          text: t(
            "{agents} Agenten in {departments} Abteilungen — von der Forschung bis zur IT-Sicherheit. Jeder Agent hat eine Rolle, eine Aufgabe und einen Platz im Verzeichnis.",
            "{agents} agents in {departments} departments — from research to information security. Every agent has a role, a task and a place in the directory.",
          ),
          link: { key: "agents", label: t("Zum Agentenverzeichnis", "View the agent directory") },
        },
        {
          icon: "board",
          title: t("Aufgaben & Board", "Tasks & board"),
          text: t(
            "Jede Aufgabe hat Status, Zuständigkeit und Ergebnis. Auf dem Board sehen Sie auf einen Blick, was läuft, was wartet und was stockt.",
            "Every task has a status, an owner and an outcome. The board shows at a glance what is moving, what is waiting and what is stuck.",
          ),
          link: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
        },
        {
          icon: "pulse",
          title: t("Heartbeats", "Heartbeats"),
          text: t(
            "Agenten wachen in festen Zyklen auf, prüfen ihre Aufgaben, führen Schritte aus und melden zurück. Auch dann, wenn niemand danebensitzt.",
            "Agents wake up in regular cycles, check their tasks, execute steps and report back. Even when nobody is sitting next to them.",
          ),
          link: { key: "paperclip", hash: "ablauf", label: t("So arbeitet Paperclip", "How Paperclip works") },
        },
        {
          icon: "lock",
          title: t("Freigaben & Protokoll", "Approvals & audit trail"),
          text: t(
            "Kritische Schritte warten auf einen Menschen. Jede Aktion bleibt nachvollziehbar: wer, was, wann und mit welchem Ergebnis.",
            "Critical steps wait for a person. Every action stays traceable: who did what, when and with what result.",
          ),
          link: { key: "security", label: t("Sicherheit ansehen", "View security") },
        },
      ],
    },
    useCases: {
      kicker: t("Einsatzgebiete", "Use cases"),
      title: t("Was Paperclip für Sie übernimmt.", "What Paperclip takes on for you."),
      intro: t(
        "Sechs Bereiche, in denen Agenten heute Arbeit abnehmen — mit klarer Grenze: Was das System tut und was bei Ihnen bleibt.",
        "Six areas where agents take work off your plate today — with a clear line: what the system does and what stays with you.",
      ),
      items: [
        {
          no: "01",
          title: t("Leadgenerierung & Vertrieb", "Lead generation & sales"),
          tag: t("Vom Lead zum Termin", "From lead to meeting"),
          system: t(
            "Recherchiert Unternehmen und Ansprechpartner, schreibt persönlich an, qualifiziert Antworten und schlägt Termine vor.",
            "Researches companies and contacts, writes personal outreach, qualifies replies and proposes meetings.",
          ),
          human: t(
            "Angebot, Preis und Abschluss bleiben bei Ihnen.",
            "Proposal, price and closing stay with you.",
          ),
          gain: t(
            "Aus Anfragen werden qualifizierte Termine.",
            "Inquiries turn into qualified meetings.",
          ),
        },
        {
          no: "02",
          title: t("Social Media & Marketing", "Social media & marketing"),
          tag: t("Redaktion & Kampagnen", "Editorial & campaigns"),
          system: t(
            "Plant Beiträge, schreibt Texte, erstellt Grafiken und bereitet Kampagnen und Themen aus Trends und Suchanfragen vor.",
            "Plans posts, writes copy, creates graphics and prepares campaigns and topics from trends and search queries.",
          ),
          human: t(
            "Veröffentlicht wird nach Ihrer Freigabe. Sprache, Marke und Grenzen legt Ihr Team fest.",
            "Publishing happens after your approval. Your team sets language, brand and boundaries.",
          ),
          gain: t(
            "Die Redaktion läuft weiter, ohne dass jede Aufgabe von Hand angestoßen wird.",
            "The editorial workflow keeps running without every task being kicked off by hand.",
          ),
        },
        {
          no: "03",
          title: t("Kundensupport", "Customer support"),
          tag: t("Telefon, Chat, E-Mail", "Phone, chat, email"),
          system: t(
            "Beantwortet wiederkehrende Fragen zu Bestellung, Lieferung, Retoure und Rechnung, prüft den Status im System und leitet Sonderfälle mit Kontext weiter.",
            "Answers recurring questions about orders, delivery, returns and invoices, checks status in your systems and hands over edge cases with full context.",
          ),
          human: t(
            "Erstattungen über einem Grenzwert und abweichende Fälle entscheidet ein Mensch.",
            "Refunds above a threshold and unusual cases are decided by a person.",
          ),
          gain: t(
            "Kürzere Wartezeiten und weniger Rückfragen im Tagesgeschäft.",
            "Shorter wait times and fewer follow-up questions in daily business.",
          ),
        },
        {
          no: "04",
          title: t("Buchhaltung & Controlling", "Accounting & controlling"),
          tag: t("Belege & Kennzahlen", "Receipts & metrics"),
          system: t(
            "Liest Belege und Rechnungen, ordnet sie zu, gleicht Zahlungen ab, erinnert an offene Posten und bereitet Kennzahlen und Abweichungen als Bericht vor.",
            "Reads receipts and invoices, files them, reconciles payments, follows up on open items and prepares metrics and variance reports.",
          ),
          human: t(
            "Buchungen und Freigaben prüft ein Mensch. Die Steuerberatung bleibt bei Ihrer Kanzlei.",
            "A person reviews postings and approvals. Tax advice stays with your tax advisor.",
          ),
          gain: t(
            "Belege und Zahlen sind aktuell, bevor der Monatsabschluss beginnt.",
            "Receipts and figures are up to date before month-end close begins.",
          ),
        },
        {
          no: "05",
          title: t("Telefonie & Termine", "Telephony & appointments"),
          tag: t("Anrufe & Buchung", "Calls & booking"),
          system: t(
            "Nimmt Anrufe an, beantwortet Fragen, vergibt, verschiebt und bestätigt Termine — auf Wunsch in mehreren Sprachen.",
            "Answers calls, responds to questions, books, reschedules and confirms appointments — in several languages if needed.",
          ),
          human: t(
            "Grenzen und Freigaben legen Sie fest; kritische Anliegen gehen mit Kontext an einen Menschen.",
            "You set boundaries and approvals; critical requests go to a person with full context.",
          ),
          gain: t(
            "Erreichbar auch außerhalb der Geschäftszeiten, ohne dass jemand danebensitzt.",
            "Reachable outside business hours without anyone sitting next to the phone.",
          ),
        },
        {
          no: "06",
          title: t("Recruiting & Verwaltung", "Recruiting & administration"),
          tag: t("Bewerbungen & Backoffice", "Applications & back office"),
          system: t(
            "Liest Bewerbungen, gleicht sie mit der Stelle ab, fordert fehlende Unterlagen an, koordiniert Gespräche und übernimmt wiederkehrende Verwaltungsaufgaben.",
            "Reads applications, matches them against the role, requests missing documents, coordinates interviews and handles recurring admin work.",
          ),
          human: t(
            "Einladung, Zusage und Absage kommen von Ihnen. Personalentscheidungen trifft ein Mensch.",
            "Invitations, offers and rejections come from you. Hiring decisions are made by a person.",
          ),
          gain: t(
            "Weniger Verwaltungsarbeit, ohne die Entscheidung abzugeben.",
            "Less admin work without giving up the decision.",
          ),
        },
      ],
      link: { key: "useCases", label: t("Alle Einsatzgebiete im Detail", "All use cases in detail") },
      proof: t(
        "<strong>Im eigenen Betrieb erprobt:</strong> TerminTelefon.de nimmt Anfragen an und vergibt Termine. Alles10Euro beantwortet Bestellstatus und Retouren.",
        "<strong>Proven in our own operations:</strong> TerminTelefon.de answers inquiries and books appointments. Alles10Euro handles order status and returns.",
      ),
    },
    zero: {
      kicker: t("Zero Human Company", "Zero Human Company"),
      title: t("Agenten arbeiten. Menschen entscheiden.", "Agents work. People decide."),
      text: t(
        "Zero Human Company heißt: Die operative Arbeit tragen KI-Agenten, die Verantwortung bleibt bei Menschen. Paperclip gibt diesem Betrieb die Struktur — Rollen, Rechte, Freigaben und Protokoll.",
        "Zero Human Company means: AI agents carry the operational work, while responsibility stays with people. Paperclip gives this operation its structure — roles, permissions, approvals and audit trails.",
      ),
      points: [
        {
          title: t("Klare Rollen", "Clear roles"),
          text: t(
            "Jeder Agent hat eine Abteilung, eine Ebene und eine Aufgabe.",
            "Every agent has a department, a level and a task.",
          ),
        },
        {
          title: t("Klare Grenzen", "Clear boundaries"),
          text: t(
            "Kritische Schritte warten auf Freigabe. Was Agenten dürfen, legen Sie fest.",
            "Critical steps wait for approval. You decide what agents are allowed to do.",
          ),
        },
        {
          title: t("Klare Ergebnisse", "Clear outcomes"),
          text: t(
            "Jede Aufgabe endet mit einem Ergebnis — oder mit einer Eskalation an einen Menschen.",
            "Every task ends with a result — or with an escalation to a person.",
          ),
        },
      ],
      link: { key: "about", label: t("Das Prinzip im Detail", "The principle in detail") },
    },
    steps: {
      kicker: t("Ablauf", "How it starts"),
      title: t("In vier Schritten in den Betrieb.", "Into operation in four steps."),
      intro: t(
        "Wir starten nicht mit einem großen Transformationsprogramm. Wir starten mit einem Ablauf, der sich messen lässt.",
        "We do not start with a big transformation programme. We start with one workflow that can be measured.",
      ),
      items: [
        {
          no: "01",
          title: t("Prozess verstehen", "Understand the process"),
          text: t(
            "Wir sehen uns einen Ablauf an, die Systeme dahinter, die Regeln und die Ausnahmen. Ergebnis: ein abgegrenzter Prozess mit klarer Messgröße.",
            "We look at one workflow, the systems behind it, the rules and the exceptions. Result: a scoped process with a clear success measure.",
          ),
        },
        {
          no: "02",
          title: t("Agenten-Team aufsetzen", "Set up the agent team"),
          text: t(
            "Wir richten Ihr Agenten-Team in Paperclip ein, klären Rechte und Freigaben und binden die nötigen Systeme an.",
            "We set up your agent team in Paperclip, agree permissions and approvals and connect the required systems.",
          ),
        },
        {
          no: "03",
          title: t("Betreiben", "Operate"),
          text: t(
            "Ihr Team arbeitet mit. Kritische Schritte laufen über Freigaben. Jede Aktion wird protokolliert.",
            "Your team works alongside. Critical steps go through approvals. Every action is logged.",
          ),
        },
        {
          no: "04",
          title: t("Messen & erweitern", "Measure & expand"),
          text: t(
            "Gemeinsam prüfen wir die Messgröße. Entscheidet sie für sich, wächst der nächste Prozess dazu.",
            "Together we review the success measure. If it proves itself, the next process is added.",
          ),
        },
      ],
      link: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
    },
    agents: {
      kicker: t("Das Verzeichnis", "The directory"),
      title: t("{agents} Agenten. {departments} Abteilungen. Fünf Ebenen.", "{agents} agents. {departments} departments. Five levels."),
      text: t(
        "Von der Geschäftsführung bis zur Ausführung: Jede Rolle ist im Agentenverzeichnis dokumentiert. Fällt ein Agent aus, übernimmt ein anderer aus seinem Bereich.",
        "From executive management to execution: every role is documented in the agent directory. If an agent fails, another from its department takes over.",
      ),
      moreLabel: t("Weitere Abteilungen im Verzeichnis", "More departments in the directory"),
      link: { key: "agents", label: t("Alle {agents} Agenten ansehen", "View all {agents} agents") },
    },
    security: {
      kicker: t("Kontrolle", "Control"),
      title: t("Vier Regeln für jeden Prozess.", "Four rules for every process."),
      intro: t(
        "Paperclip ist so gebaut, dass Agenten arbeiten können, ohne dass Sie die Kontrolle verlieren.",
        "Paperclip is built so that agents can work without you losing control.",
      ),
      rules: [
        {
          no: "01",
          title: t("Freigaben", "Approvals"),
          text: t(
            "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen Sie fest.",
            "Critical steps only run after human confirmation. You set the boundaries.",
          ),
        },
        {
          no: "02",
          title: t("Rechte", "Permissions"),
          text: t(
            "Agenten sehen und ändern nur, was für ihren Prozess freigegeben ist.",
            "Agents only see and change what is released for their process.",
          ),
        },
        {
          no: "03",
          title: t("Protokoll", "Audit trail"),
          text: t(
            "Jede Aktion bleibt nachvollziehbar: wer, was, wann, mit welchem Ergebnis.",
            "Every action stays traceable: who did what, when and with what result.",
          ),
        },
        {
          no: "04",
          title: t("Eskalation", "Escalation"),
          text: t(
            "Grenzfälle und Konflikte gehen mit Kontext an einen Menschen, nicht in eine Sackgasse.",
            "Edge cases and conflicts go to a person with context, not into a dead end.",
          ),
        },
      ],
      link: { key: "security", label: t("Sicherheit & Governance", "Security & governance") },
    },
    faq: {
      items: [
        {
          q: t("Was ist Paperclip?", "What is Paperclip?"),
          a: t(
            "Paperclip ist die Plattform von Zeronomy für KI-Agenten-Teams. Sie legen Aufgaben an, Agenten arbeiten daran, Sie sehen den Fortschritt und geben Ergebnisse frei.",
            "Paperclip is Zeronomy's platform for AI agent teams. You create tasks, agents work on them, you track progress and approve results.",
          ),
        },
        {
          q: t("Was bedeutet Zero Human Company?", "What does Zero Human Company mean?"),
          a: t(
            "Die operative Arbeit tragen KI-Agenten, die Entscheidungen bleiben bei Menschen. Zero Economy heißt: keine Stellen und keine Gehaltskosten für operative Arbeit.",
            "AI agents carry the operational work, decisions stay with people. Zero Economy means: no positions and no salary costs for operational work.",
          ),
        },
        {
          q: t("Ist Paperclip nur ein Chatbot?", "Is Paperclip just a chatbot?"),
          a: t(
            "Nein. Paperclip organisiert Aufgaben, Projekte, Ziele, Rollen, Freigaben und Protokolle. Agenten arbeiten in Heartbeats an Aufgaben — nicht nur auf eine Eingabe hin.",
            "No. Paperclip organises tasks, projects, goals, roles, approvals and audit trails. Agents work on tasks in heartbeats — not only in response to one input.",
          ),
        },
        {
          q: t("Was passiert bei Fehlern oder Grenzfällen?", "What happens on errors or edge cases?"),
          a: t(
            "Kritische Schritte laufen erst nach menschlicher Bestätigung. Jede Aktion wird protokolliert; Grenzfälle gehen mit Kontext an einen Menschen.",
            "Critical steps only run after human confirmation. Every action is logged; edge cases go to a person with context.",
          ),
        },
        {
          q: t("Wie startet man mit Paperclip?", "How do I get started with Paperclip?"),
          a: t(
            "Mit einem abgegrenzten Prozess: verstehen, aufsetzen, betreiben, messen. Danach entscheidet die Messung, ob erweitert wird.",
            "With a scoped process: understand, set up, operate, measure. The measurement then decides whether to expand.",
          ),
        },
        {
          q: t("Was kostet Paperclip?", "What does Paperclip cost?"),
          a: t(
            'Das hängt vom Umfang ab. Wir nennen Ihnen im Erstgespräch ein konkretes Angebot für Ihren Prozess. Mehr dazu auf der <a href="/preise/">Preisseite</a>.',
            'It depends on the scope. We give you a concrete proposal for your process in the intro call. More on the <a href="/en/pricing/">pricing page</a>.',
          ),
        },
      ],
      link: { key: "faq", label: t("Alle Fragen und Antworten", "All questions and answers") },
    },
  },

  // -------------------------------------------------------------------------
  // Produktseite Paperclip (analog zu einer Produktseite wie /meingpt-3)
  // -------------------------------------------------------------------------
  paperclip: {
    meta: {
      title: t(
        "Paperclip — die Plattform für KI-Agenten | Zeronomy",
        "Paperclip — the platform for AI agents | Zeronomy",
      ),
      description: t(
        "Paperclip ist die Kommandozentrale für KI-Agenten: Aufgaben, Projekte, Ziele, Heartbeats, Freigaben und Protokoll an einem Ort.",
        "Paperclip is the control centre for AI agents: tasks, projects, goals, heartbeats, approvals and audit trails in one place.",
      ),
    },
    hero: {
      kicker: t("Produkt · Paperclip", "Product · Paperclip"),
      titleHtml: t(
        "Die Kommandozentrale für Ihre <em>Agenten.</em>",
        "The control centre for your <em>agents.</em>",
      ),
      intro: t(
        "Paperclip ist die Plattform, auf der KI-Agenten wie ein Team arbeiten: Aufgaben werden zugewiesen, Fortschritt bleibt sichtbar, kritische Schritte warten auf Freigabe.",
        "Paperclip is the platform where AI agents work like a team: tasks are assigned, progress stays visible and critical steps wait for approval.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "useCases", label: t("Einsatzgebiete ansehen", "Explore use cases") },
      chips: [
        t("Aufgaben & Board", "Tasks & board"),
        t("Projekte & Ziele", "Projects & goals"),
        t("Heartbeats", "Heartbeats"),
        t("Freigaben", "Approvals"),
      ],
    },
    features: {
      kicker: t("Funktionen", "Features"),
      title: t("Was Paperclip kann.", "What Paperclip can do."),
      intro: t(
        "Acht Bausteine, die aus einzelnen Agenten einen Betrieb machen.",
        "Eight building blocks that turn individual agents into an operation.",
      ),
      items: [
        {
          icon: "board",
          title: t("Aufgaben & Board", "Tasks & board"),
          text: t(
            "Jede Aufgabe ist ein Issue mit Titel, Beschreibung, Status und Zuständigkeit. Das Board zeigt alle Aufgaben in Spalten von Backlog bis Done.",
            "Every task is an issue with a title, description, status and owner. The board shows all tasks in columns from backlog to done.",
          ),
        },
        {
          icon: "target",
          title: t("Projekte & Ziele", "Projects & goals"),
          text: t(
            "Projekte bündeln zusammengehörige Aufgaben. Ziele geben die Richtung vor: Unternehmen → Ziel → Projekt → Aufgabe.",
            "Projects group related tasks. Goals set the direction: company → goal → project → task.",
          ),
        },
        {
          icon: "users",
          title: t("Agenten & Rollen", "Agents & roles"),
          text: t(
            "Jeder Agent hat eine Rolle, eine Abteilung und eine Ebene. {agents} Agenten stehen im Verzeichnis bereit — vom C-Level bis zur Ausführung.",
            "Every agent has a role, a department and a level. {agents} agents are in the directory — from C-level to execution.",
          ),
        },
        {
          icon: "pulse",
          title: t("Heartbeats", "Heartbeats"),
          text: t(
            "Agenten arbeiten in kurzen Zyklen: aufwachen, analysieren, ausführen, melden, Status aktualisieren. Neue Aufgaben und Kommentare starten den nächsten Zyklus.",
            "Agents work in short cycles: wake up, analyse, execute, report, update status. New tasks and comments start the next cycle.",
          ),
        },
        {
          icon: "lock",
          title: t("Freigaben", "Approvals"),
          text: t(
            "In Review heißt: Ein Mensch entscheidet. Erst nach Freigabe wird eine Aktion verbindlich — vom Versand bis zur Veröffentlichung.",
            "In review means: a person decides. Only after approval does an action become binding — from sending to publishing.",
          ),
        },
        {
          icon: "key",
          title: t("Rechte & Zugriff", "Permissions & access"),
          text: t(
            "Agenten sehen und ändern nur, was für ihren Prozess freigegeben ist. Sie legen fest, was jeder Agent darf.",
            "Agents only see and change what is released for their process. You decide what each agent is allowed to do.",
          ),
        },
        {
          icon: "doc",
          title: t("Protokoll", "Audit trail"),
          text: t(
            "Jede Aktion bleibt nachvollziehbar: wer, was, wann und mit welchem Ergebnis. Auch Kommentare und Statuswechsel.",
            "Every action stays traceable: who did what, when and with what result. Comments and status changes included.",
          ),
        },
        {
          icon: "plug",
          title: t("Adapter & Modelle", "Adapters & models"),
          text: t(
            "Paperclip ist modellagnostisch. Adapter verbinden die Plattform mit der Agenten-Laufzeitumgebung — Sie bleiben flexibel bei der Modellwahl.",
            "Paperclip is model-agnostic. Adapters connect the platform to the agent runtime — you stay flexible in choosing models.",
          ),
        },
      ],
    },
    lifecycle: {
      kicker: t("Ablauf", "Workflow"),
      title: t("Eine Aufgabe von Anfang bis Ende.", "One task from start to finish."),
      intro: t(
        "Sechs Status, ein klarer Weg. Der letzte Schritt vor „Erledigt“ gehört immer einem Menschen.",
        "Six statuses, one clear path. The last step before “Done” always belongs to a person.",
      ),
      steps: [
        {
          status: "Backlog",
          desc: t("Idee erfasst, noch nicht priorisiert.", "Idea captured, not yet prioritised."),
        },
        {
          status: "Todo",
          desc: t("Priorisiert und bereit zur Bearbeitung.", "Prioritised and ready to be worked on."),
        },
        {
          status: "In Progress",
          desc: t("Ein Agent arbeitet aktiv daran.", "An agent is actively working on it."),
        },
        {
          status: "In Review",
          desc: t("Arbeit erledigt, wartet auf Freigabe.", "Work is done, waiting for approval."),
        },
        {
          status: "Done",
          desc: t("Abgeschlossen und freigegeben.", "Completed and approved."),
        },
      ],
      blocked: {
        status: "Blocked",
        desc: t(
          "Etwas steht im Weg — das Hindernis wird sichtbar und eskaliert.",
          "Something is in the way — the obstacle becomes visible and is escalated.",
        ),
      },
      play: t("Ablauf abspielen", "Play workflow"),
      again: t("Noch einmal", "Play again"),
      idle: t(
        "Fünf Status. Der vorletzte wartet auf einen Menschen.",
        "Five statuses. The second-to-last waits for a person.",
      ),
      asideTitle: t("Vom Ziel zur Aufgabe", "From goal to task"),
      aside: [
        { label: t("Unternehmen", "Company"), text: t("Der Rahmen: Rollen, Rechte, Abteilungen.", "The frame: roles, permissions, departments.") },
        { label: t("Ziel", "Goal"), text: t("Die Richtung, die das Team verfolgt.", "The direction the team is pursuing.") },
        { label: t("Projekt", "Project"), text: t("Bündelt Aufgaben, die zusammengehören.", "Groups tasks that belong together.") },
        { label: t("Aufgabe", "Task"), text: t("Ein Issue mit Status, Owner und Ergebnis.", "An issue with status, owner and result.") },
        { label: t("Agent", "Agent"), text: t("Führt aus, meldet zurück, wartet auf Freigabe.", "Executes, reports back, waits for approval.") },
      ],
    },
    compare: {
      kicker: t("Unterschied", "Difference"),
      title: t("Chatbot oder Betrieb?", "Chatbot or operation?"),
      intro: t(
        "Ein Chatbot liefert eine Antwort. Paperclip liefert Arbeit mit Status, Zuständigkeit und Freigabe.",
        "A chatbot delivers an answer. Paperclip delivers work with status, ownership and approval.",
      ),
      columns: {
        topic: t("Thema", "Topic"),
        chatbot: t("Chatbot", "Chatbot"),
        paperclip: t("Paperclip", "Paperclip"),
      },
      rows: [
        {
          topic: t("Ausgabe", "Output"),
          chatbot: t("Antwort im Chat", "An answer in the chat"),
          paperclip: t("Aufgabe mit Status und Ergebnis", "A task with status and result"),
        },
        {
          topic: t("Dauer", "Duration"),
          chatbot: t("Einmalig auf eine Eingabe", "One-off response to an input"),
          paperclip: t("Heartbeats arbeiten Aufgaben ab", "Heartbeats work through tasks"),
        },
        {
          topic: t("Struktur", "Structure"),
          chatbot: t("Ein Gesprächsverlauf", "A conversation thread"),
          paperclip: t("Projekte, Ziele, Abteilungen, Rollen", "Projects, goals, departments, roles"),
        },
        {
          topic: t("Kontrolle", "Control"),
          chatbot: t("Antwort nachträglich prüfen", "Review the answer afterwards"),
          paperclip: t("Rechte vorher festlegen, Freigabe vor kritischen Schritten", "Set permissions upfront, approve before critical steps"),
        },
        {
          topic: t("Nachvollziehbarkeit", "Traceability"),
          chatbot: t("Antwort im Gesprächsverlauf", "Answer buried in the thread"),
          paperclip: t("Protokoll je Aktion", "Audit trail for every action"),
        },
      ],
    },
    audience: {
      kicker: t("Für wen", "Who it is for"),
      title: t("Für Teams, die Ergebnisse brauchen.", "For teams that need results."),
      items: [
        {
          title: t("Geschäftsführung", "Executive management"),
          text: t(
            "Sie sehen, welche Arbeit läuft, was stockt und wo eine Entscheidung nötig ist.",
            "You see which work is moving, what is stuck and where a decision is needed.",
          ),
        },
        {
          title: t("Abteilungsleitung", "Department leads"),
          text: t(
            "Sie setzen Ziele, verteilen Aufgaben und geben Ergebnisse frei — ohne jedem Schritt hinterherzulaufen.",
            "You set goals, assign tasks and approve results — without chasing every step.",
          ),
        },
        {
          title: t("IT & Compliance", "IT & compliance"),
          text: t(
            "Rollen, Rechte, Protokoll und Eskalation sind Teil des Ablaufs — kein Nachgedanke.",
            "Roles, permissions, audit trail and escalation are part of the workflow — not an afterthought.",
          ),
        },
      ],
      link: { key: "security", label: t("Sicherheit & Governance ansehen", "View security & governance") },
    },
    faq: {
      items: [
        {
          q: t("Brauche ich Programmierkenntnisse?", "Do I need coding skills?"),
          a: t(
            "Nein. Aufgaben, Projekte und Freigaben laufen über die Oberfläche. Für Anbindungen an eigene Systeme klären wir im Erstgespräch, was nötig ist.",
            "No. Tasks, projects and approvals run through the interface. For connections to your own systems, we clarify what is needed in the intro call.",
          ),
        },
        {
          q: t("Welche Modelle nutzt Paperclip?", "Which models does Paperclip use?"),
          a: t(
            "Paperclip ist modellagnostisch. Welche Modelle und Laufzeiten zum Einsatz kommen, hängt vom Prozess ab und wird beim Aufsetzen festgelegt.",
            "Paperclip is model-agnostic. Which models and runtimes are used depends on the process and is agreed during setup.",
          ),
        },
        {
          q: t("Können mehrere Teams Paperclip nutzen?", "Can several teams use Paperclip?"),
          a: t(
            "Ja. Abteilungen, Rollen und Rechte trennen, wer was sieht und darf.",
            "Yes. Departments, roles and permissions separate who sees and may do what.",
          ),
        },
        {
          q: t("Was heißt In Review?", "What does In Review mean?"),
          a: t(
            "Ein Agent hat die Arbeit erledigt und wartet auf Freigabe. Erst ein Mensch entscheidet, ob sie erledigt ist.",
            "An agent has finished the work and is waiting for approval. A person decides whether it is done.",
          ),
        },
        {
          q: t("Wie lange dauert der Einstieg?", "How long does onboarding take?"),
          a: t(
            "Das hängt vom Prozess und den Systemen ab. Wir starten mit einem abgegrenzten Ablauf und einer klaren Messgröße.",
            "That depends on the process and the systems. We start with a scoped workflow and a clear success measure.",
          ),
        },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // Einsatzgebiete
  // -------------------------------------------------------------------------
  useCases: {
    meta: {
      title: t(
        "Einsatzgebiete — was Paperclip übernimmt | Zeronomy",
        "Use cases — what Paperclip takes on | Zeronomy",
      ),
      description: t(
        "Sechs Einsatzgebiete für KI-Agenten: Vertrieb, Marketing, Support, Buchhaltung, Telefonie und Recruiting — mit klarer Grenze zwischen System und Mensch.",
        "Six use cases for AI agents: sales, marketing, support, accounting, telephony and recruiting — with a clear line between system and human.",
      ),
    },
    hero: {
      kicker: t("Einsatzgebiete", "Use cases"),
      titleHtml: t(
        "Was Paperclip für Sie <em>übernimmt.</em>",
        "What Paperclip takes on <em>for you.</em>",
      ),
      intro: t(
        "Sechs Bereiche, in denen Agenten heute Arbeit abnehmen. Für jeden gilt: Das System tut, was es darf. Der Mensch entscheidet, was verbindlich wird.",
        "Six areas where agents take work off your plate today. For each one: the system does what it is allowed to do. A person decides what becomes binding.",
      ),
      primary: { key: "contact", label: t("Erstgespräch vereinbaren", "Book an intro call") },
      secondary: { key: "paperclip", label: t("Paperclip ansehen", "Explore Paperclip") },
    },
    items: [
      {
        no: "01",
        title: t("Leadgenerierung & Vertrieb", "Lead generation & sales"),
        tag: t("Vom Lead zum Termin", "From lead to meeting"),
        lead: t(
          "Aus einem Markt wird eine Liste qualifizierter Gespräche.",
          "A market turns into a list of qualified conversations.",
        ),
        system: t(
          "Agenten recherchieren passende Unternehmen und Ansprechpartner, schreiben sie persönlich an, qualifizieren Antworten und schlagen Termine vor. Jeder Schritt wird protokolliert.",
          "Agents research suitable companies and contacts, write personal outreach, qualify replies and propose meetings. Every step is logged.",
        ),
        human: t(
          "Angebot, Preis und Abschluss bleiben bei Ihnen. Was die Agenten zusagen dürfen, legen Sie vorher fest.",
          "Proposal, price and closing stay with you. You define upfront what agents are allowed to promise.",
        ),
        result: t(
          "Aus Anfragen werden qualifizierte Termine — nachvollziehbar dokumentiert.",
          "Inquiries become qualified meetings — documented end to end.",
        ),
        examples: [
          t("Recherche und Priorisierung von Zielkunden", "Research and prioritisation of target accounts"),
          t("Persönliche Erstansprache mit Quellen", "Personal first outreach with sources"),
          t("Terminvorschläge und Nachfassen", "Meeting proposals and follow-ups"),
        ],
      },
      {
        no: "02",
        title: t("Social Media & Marketing", "Social media & marketing"),
        tag: t("Redaktion & Kampagnen", "Editorial & campaigns"),
        lead: t(
          "Die Redaktion läuft weiter, ohne dass jede Aufgabe von Hand angestoßen wird.",
          "The editorial workflow keeps running without every task being kicked off by hand.",
        ),
        system: t(
          "Agenten planen Beiträge, schreiben Texte, erstellen Grafiken und bereiten Kampagnen und Themen aus Trends und Suchanfragen vor.",
          "Agents plan posts, write copy, create graphics and prepare campaigns and topics from trends and search queries.",
        ),
        human: t(
          "Veröffentlicht wird nach Ihrer Freigabe. Sprache, Marke und Grenzen legt Ihr Team fest.",
          "Publishing happens after your approval. Your team sets language, brand and boundaries.",
        ),
        result: t(
          "Ein vollständiger Redaktionsablauf — von der Idee bis zum freigegebenen Beitrag.",
          "A complete editorial workflow — from idea to approved post.",
        ),
        examples: [
          t("Redaktionsplan und Beitragsentwürfe", "Editorial calendar and post drafts"),
          t("Grafiken und Kampagnentexte", "Graphics and campaign copy"),
          t("Themenrecherche aus Trends und Suchanfragen", "Topic research from trends and search queries"),
        ],
      },
      {
        no: "03",
        title: t("Kundensupport", "Customer support"),
        tag: t("Telefon, Chat, E-Mail", "Phone, chat, email"),
        lead: t(
          "Kürzere Wartezeiten und weniger Rückfragen im Tagesgeschäft.",
          "Shorter wait times and fewer follow-up questions in daily business.",
        ),
        system: t(
          "Agenten beantworten wiederkehrende Fragen zu Bestellung, Lieferung, Retoure und Rechnung, prüfen den Status im System und leiten Sonderfälle mit Kontext weiter.",
          "Agents answer recurring questions about orders, delivery, returns and invoices, check status in your systems and hand over edge cases with full context.",
        ),
        human: t(
          "Erstattungen über einem Grenzwert und abweichende Fälle entscheidet ein Mensch.",
          "Refunds above a threshold and unusual cases are decided by a person.",
        ),
        result: t(
          "Standardfälle laufen durch, Sonderfälle landen mit Kontext bei Ihnen.",
          "Standard cases flow through, special cases arrive with context.",
        ),
        examples: [
          t("Bestellstatus und Lieferauskunft", "Order status and delivery information"),
          t("Retouren und Adressänderungen", "Returns and address changes"),
          t("Übergabe von Sonderfällen mit Verlauf", "Handover of special cases with history"),
        ],
      },
      {
        no: "04",
        title: t("Buchhaltung & Controlling", "Accounting & controlling"),
        tag: t("Belege & Kennzahlen", "Receipts & metrics"),
        lead: t(
          "Belege und Zahlen sind aktuell, bevor der Monatsabschluss beginnt.",
          "Receipts and figures are up to date before month-end close begins.",
        ),
        system: t(
          "Agenten lesen Belege und Rechnungen, ordnen sie zu, gleichen Zahlungen ab, erinnern an offene Posten und bereiten Kennzahlen und Abweichungen als Bericht vor.",
          "Agents read receipts and invoices, file them, reconcile payments, follow up on open items and prepare metrics and variance reports.",
        ),
        human: t(
          "Buchungen und Freigaben prüft ein Mensch. Die Steuerberatung bleibt bei Ihrer Kanzlei.",
          "A person reviews postings and approvals. Tax advice stays with your tax advisor.",
        ),
        result: t(
          "Weniger Routinearbeit bei Belegen, mehr Zeit für Entscheidungen.",
          "Less routine work on receipts, more time for decisions.",
        ),
        examples: [
          t("Belege lesen und zuordnen", "Read and file receipts"),
          t("Offene Posten und Zahlungsabgleich", "Open items and payment reconciliation"),
          t("Kennzahlen und Abweichungsberichte", "Metrics and variance reports"),
        ],
      },
      {
        no: "05",
        title: t("Telefonie & Termine", "Telephony & appointments"),
        tag: t("Anrufe & Buchung", "Calls & booking"),
        lead: t(
          "Erreichbar auch außerhalb der Geschäftszeiten, ohne dass jemand danebensitzt.",
          "Reachable outside business hours without anyone sitting next to the phone.",
        ),
        system: t(
          "Agenten nehmen Anrufe an, beantworten Fragen, vergeben, verschieben und bestätigen Termine — auf Wunsch in mehreren Sprachen.",
          "Agents answer calls, respond to questions, book, reschedule and confirm appointments — in several languages if needed.",
        ),
        human: t(
          "Grenzen und Freigaben legen Sie fest; kritische Anliegen gehen mit Kontext an einen Menschen.",
          "You set boundaries and approvals; critical requests go to a person with full context.",
        ),
        result: t(
          "Termine werden gebucht, bestätigt und nachgehalten.",
          "Appointments are booked, confirmed and followed up.",
        ),
        examples: [
          t("Anrufannahme und Anliegenerfassung", "Answering calls and capturing requests"),
          t("Terminvergabe und Bestätigung", "Booking and confirmation"),
          t("Weiterleitung kritischer Anliegen", "Escalation of critical requests"),
        ],
      },
      {
        no: "06",
        title: t("Recruiting & Verwaltung", "Recruiting & administration"),
        tag: t("Bewerbungen & Backoffice", "Applications & back office"),
        lead: t(
          "Weniger Verwaltungsarbeit, ohne die Entscheidung abzugeben.",
          "Less admin work without giving up the decision.",
        ),
        system: t(
          "Agenten lesen Bewerbungen, gleichen sie mit der Stelle ab, fordern fehlende Unterlagen an, koordinieren Gespräche und übernehmen wiederkehrende Verwaltungsaufgaben.",
          "Agents read applications, match them against the role, request missing documents, coordinate interviews and handle recurring admin work.",
        ),
        human: t(
          "Einladung, Zusage und Absage kommen von Ihnen. Personalentscheidungen trifft ein Mensch.",
          "Invitations, offers and rejections come from you. Hiring decisions are made by a person.",
        ),
        result: t(
          "Bewerbungen sind sortiert, Termine koordiniert, Unterlagen vollständig.",
          "Applications are sorted, interviews coordinated, documents complete.",
        ),
        examples: [
          t("Bewerbungen sichten und abgleichen", "Review and match applications"),
          t("Unterlagen nachfragen", "Request missing documents"),
          t("Gespräche koordinieren", "Coordinate interviews"),
        ],
      },
    ],
    proof: {
      kicker: t("Beleg", "Proof"),
      title: t("Im eigenen Betrieb erprobt.", "Proven in our own operations."),
      text: t(
        "Paperclip ist keine Theorie. Mit Paperclip betriebene Firmen der Gruppe nehmen Anfragen an, bearbeiten Support und führen Kampagnen — im laufenden Betrieb.",
        "Paperclip is not theory. Companies in the group that run on Paperclip answer inquiries, handle support and run campaigns — in live operations.",
      ),
      items: [
        {
          name: "TerminTelefon.de",
          field: t("KI-Telefonie", "AI telephony"),
          text: t(
            "Nimmt Anfragen an und vergibt Termine — auch ohne dass jemand danebensitzt.",
            "Answers inquiries and books appointments — without anyone sitting next to the phone.",
          ),
        },
        {
          name: "Alles10Euro",
          field: t("E-Commerce", "E-commerce"),
          text: t(
            "Beantwortet Bestellstatus und Retouren im laufenden Betrieb.",
            "Handles order status and returns in live operations.",
          ),
        },
        {
          name: t("Marketing & Kampagnen", "Marketing & campaigns"),
          field: t("Eigene Firmen", "Group companies"),
          text: t(
            "Social Media, Online-Marketing und SEO werden mit Agenten vorbereitet und nach Freigabe veröffentlicht.",
            "Social media, online marketing and SEO are prepared with agents and published after approval.",
          ),
        },
      ],
    },
  },
};
