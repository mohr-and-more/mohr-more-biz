/**
 * Zeronomy.tech — Seitengerüst, Navigation, Demo-Konsole, Kontakt, FAQ, Recht.
 *
 * Alle Texte stehen als Paar { de, en } vor. `scripts/build-zeronomy.mjs`
 * wählt beim Bauen die Sprache aus (localize). Zahlen wie {agents} oder
 * {departments} werden aus src/data/team-agents.ts eingesetzt.
 */
const t = (de, en) => ({ de, en });

export default {
  brandName: "Zeronomy",
  brandDomain: "Zeronomy.tech",
  productName: "Paperclip",
  meta: {
    siteName: t("Zeronomy.tech", "Zeronomy.tech"),
    themeColor: "#f4f1ea",
    defaultTitle: t(
      "Zeronomy — KI-Agenten-Plattform für Unternehmen | Paperclip",
      "Zeronomy — The AI agent platform for business | Paperclip",
    ),
    defaultDescription: t(
      "Zeronomy bündelt {agents} KI-Agenten in {departments} Abteilungen auf der Plattform Paperclip. Agenten erledigen die Arbeit, Menschen entscheiden.",
      "Zeronomy brings {agents} AI agents in {departments} departments onto the Paperclip platform. Agents do the work, people decide.",
    ),
    ogImageAlt: t("Zeronomy.tech — Paperclip", "Zeronomy.tech — Paperclip"),
  },

  header: {
    brandTitle: t("Zeronomy.tech — Paperclip", "Zeronomy.tech — Paperclip"),
    brandTag: "PAPERCLIP",
    skip: t("Zum Hauptinhalt springen", "Skip to main content"),
    menuOpen: t("Menü öffnen", "Open menu"),
    menuClose: t("Menü schließen", "Close menu"),
    navLabel: t("Hauptnavigation", "Main navigation"),
    cta: t("Erstgespräch", "Intro call"),
    langLabel: t("Sprache", "Language"),
    langCurrent: t("DE", "EN"),
    langOther: t("EN", "DE"),
    langOtherName: t("English", "Deutsch"),
  },

  nav: [
    { key: "paperclip", label: t("Plattform", "Platform") },
    { key: "useCases", label: t("Einsatzgebiete", "Use cases") },
    { key: "agents", label: t("Agenten", "Agents") },
    { key: "pricing", label: t("Preise", "Pricing") },
    { key: "security", label: t("Sicherheit", "Security") },
    { key: "about", label: t("Unternehmen", "Company") },
  ],

  footer: {
    blurb: t(
      "Die Plattform für die Zero Human Company. {agents} KI-Agenten in {departments} Abteilungen — mit Freigaben, Rechten und Protokoll.",
      "The platform for the Zero Human Company. {agents} AI agents in {departments} departments — with approvals, permissions and audit trails.",
    ),
    note: t(
      "Zeronomy.tech ist eine Marke von MOHR & MORE Business, Köln.",
      "Zeronomy.tech is a brand of MOHR & MORE Business, Cologne.",
    ),
    copyright: t("© 2026 Zeronomy.tech", "© 2026 Zeronomy.tech"),
    columns: [
      {
        title: t("Produkt", "Product"),
        links: [
          { key: "paperclip", label: t("Paperclip", "Paperclip") },
          { key: "useCases", label: t("Einsatzgebiete", "Use cases") },
          { key: "agents", label: t("Agenten", "Agents") },
          { key: "integrations", label: t("Integrationen", "Integrations") },
          { key: "security", label: t("Sicherheit", "Security") },
        ],
      },
      {
        title: t("Einstieg", "Get started"),
        links: [
          { key: "pricing", label: t("Preise", "Pricing") },
          { key: "faq", label: t("FAQ", "FAQ") },
          { key: "about", label: t("Über uns", "About us") },
          { key: "contact", label: t("Kontakt", "Contact") },
        ],
      },
      {
        title: t("Rechtliches", "Legal"),
        links: [
          { key: "impressum", label: t("Impressum", "Legal notice") },
          { key: "datenschutz", label: t("Datenschutz", "Privacy policy") },
        ],
      },
    ],
  },

  common: {
    learnMore: t("Mehr erfahren", "Learn more"),
    toContact: t("Erstgespräch vereinbaren", "Book an intro call"),
    toPaperclip: t("Paperclip ansehen", "Explore Paperclip"),
    toPricing: t("Preise ansehen", "View pricing"),
    emailLabel: t("E-Mail", "Email"),
    ctaBand: {
      kicker: t("Nächster Schritt", "Next step"),
      title: t("Sprechen wir über Ihren ersten Prozess.", "Let us talk about your first process."),
      text: t(
        "Erzählen Sie uns, welche Arbeit liegen bleibt. Wir zeigen Ihnen, welches Agenten-Team sie übernehmen kann — und wo Ihre Freigabe bleibt.",
        "Tell us which work keeps piling up. We will show you which agent team can take it on — and where your approval stays in the loop.",
      ),
      note: t("Antwort binnen 24 Stunden · Mo–Fr, 8–17 Uhr", "Reply within 24 hours · Mon–Fri, 8 am–5 pm"),
    },
    faqKicker: t("FAQ", "FAQ"),
    faqTitle: t("Häufige Fragen.", "Frequently asked questions."),
    faqAll: t("Alle Fragen und Antworten", "All questions and answers"),
  },

  // Beispielhafte Produktansicht im Hero (interaktiv, ohne echte Daten)
  console: {
    aria: t("Beispielhafte Ansicht der Plattform Paperclip", "Example view of the Paperclip platform"),
    bar: "paperclip · workspace",
    badge: t("Beispielansicht", "Example view"),
    tabsLabel: t("Bereiche der Beispielansicht", "Sections of the example view"),
    tabs: [
      { id: "tasks", label: t("Aufgaben", "Tasks") },
      { id: "agents", label: t("Abteilungen", "Departments") },
      { id: "approval", label: t("Freigaben", "Approvals") },
    ],
    tasksTitle: t("Aufgaben im Überblick", "Tasks at a glance"),
    tasksNote: t("Beispielhafte Aufgaben aus dem Betrieb.", "Example tasks from operations."),
    tasks: [
      {
        title: t("Recherche zu Zielkunden zusammenfassen", "Summarise target account research"),
        meta: t("Forschung & Wissenschaft · Sherlock Holmes", "Research & Science · Sherlock Holmes"),
        state: "progress",
        stateLabel: t("In Arbeit", "In progress"),
      },
      {
        title: t("Beitrag für nächste Woche entwerfen", "Draft next week's post"),
        meta: t("Marketing · DaVinci", "Marketing · DaVinci"),
        state: "progress",
        stateLabel: t("In Arbeit", "In progress"),
      },
      {
        title: t("Wochenreport prüfen", "Review weekly report"),
        meta: t("Qualitätssicherung · Batman", "Quality Assurance · Batman"),
        state: "review",
        stateLabel: t("In Review", "In review"),
      },
      {
        title: t("Anfrage beantworten und Termin vorschlagen", "Answer inquiry and propose a meeting"),
        meta: t("Betrieb · Care", "Operations · Care"),
        state: "done",
        stateLabel: t("Erledigt", "Done"),
      },
    ],
    tasksFoot: t(
      "Backlog → Todo → In Arbeit → In Review → Erledigt",
      "Backlog → Todo → In progress → In review → Done",
    ),
    agentsTitle: t("Abteilungen im Verzeichnis", "Departments in the directory"),
    agentsNote: t("Auszug aus dem Agentenverzeichnis.", "Excerpt from the agent directory."),
    agentsMore: t("Weitere Abteilungen im Verzeichnis", "More departments in the directory"),
    approvalTitle: t("Wartet auf Ihre Freigabe", "Waiting for your approval"),
    approvalBy: t("Vorbereitet von DaVinci · Marketing", "Prepared by DaVinci · Marketing"),
    approvalTask: t("LinkedIn-Beitrag mit Grafik und Quellenliste", "LinkedIn post with graphic and source list"),
    approvalBody: t(
      "Der Entwurf ist fertig. Nichts wird veröffentlicht, bis ein Mensch freigibt.",
      "The draft is ready. Nothing is published until a person approves it.",
    ),
    approve: t("Freigeben", "Approve"),
    reject: t("Ablehnen", "Reject"),
    reset: t("Zurücksetzen", "Reset"),
    approvedMsg: t(
      "Freigegeben. Die Aufgabe steht jetzt auf Erledigt.",
      "Approved. The task is now marked as done.",
    ),
    rejectedMsg: t(
      "Abgelehnt. Die Aufgabe geht mit Kommentar an den Agenten zurück.",
      "Rejected. The task goes back to the agent with a comment.",
    ),
    approvedChip: t("Freigegeben", "Approved"),
    rejectedChip: t("Abgelehnt", "Rejected"),
    demoNote: t(
      "Nur eine Demonstration. In Paperclip entscheidet immer ein Mensch.",
      "Demonstration only. In Paperclip, a person always decides.",
    ),
    foot: t("Human in the loop", "Human in the loop"),
    footRight: t("{agents} Agenten · {departments} Abteilungen", "{agents} agents · {departments} departments"),
    packages: {
      pilot: t("Anfrage: Paket Pilot", "Inquiry: Pilot package"),
      abteilung: t("Anfrage: Paket Abteilung", "Inquiry: Department package"),
      unternehmen: t("Anfrage: Paket Unternehmen", "Inquiry: Company package"),
    },
  },

  // Kontaktformular (gleiche Felder und API wie zuvor: /api/kontakt)
  form: {
    subject: t("Anfrage über zeronomy.tech", "Inquiry via zeronomy.tech"),
    nameLabel: t("Name *", "Name *"),
    companyLabel: t("Unternehmen", "Company"),
    optional: t("(optional)", "(optional)"),
    emailLabel: t("E-Mail *", "Email *"),
    messageLabel: t("Nachricht *", "Message *"),
    placeholder: t(
      "Worum geht es? Welcher Ablauf soll übernommen werden – und wo braucht es Freigaben?",
      "What is it about? Which process should be taken on — and where do you need approvals?",
    ),
    consentHtml: t(
      'Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert und verarbeitet werden. Hinweise in der <a href="/datenschutz/">Datenschutzerklärung</a>. *',
      'I agree that my details may be stored and processed to handle my inquiry. See the <a href="/en/privacy/">privacy policy</a>. *',
    ),
    privacyLink: t("/datenschutz/", "/en/privacy/"),
    hpLabel: t("Website", "Website"),
    submit: t("Anfrage senden", "Send inquiry"),
    note: t(
      "Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet.",
      "Your details are used only to handle your inquiry.",
    ),
    successTitle: t("Danke für Ihre Nachricht.", "Thank you for your message."),
    success: t(
      "Ihre Anfrage ist bei uns eingegangen. Wir antworten innerhalb von 24 Stunden.",
      "We have received your inquiry. We will reply within 24 hours.",
    ),
    again: t("Weitere Nachricht schreiben", "Send another message"),
    i18n: {
      submitting: t("Wird gesendet …", "Sending …"),
      errorRequired: t("Bitte füllen Sie die Pflichtfelder aus.", "Please fill in the required fields."),
      errorName: t("Bitte geben Sie Ihren Namen an (mindestens 2 Zeichen).", "Please enter your name (at least 2 characters)."),
      errorEmail: t("Bitte geben Sie eine gültige E-Mail-Adresse an.", "Please enter a valid email address."),
      errorMinLen: t("Bitte schreiben Sie eine Nachricht mit mindestens 20 Zeichen.", "Please write a message with at least 20 characters."),
      errorConsent: t("Bitte bestätigen Sie die Datenschutzhinweise.", "Please confirm the privacy notice."),
      errorRateLimit: t(
        "Zu viele Anfragen in kurzer Zeit. Bitte warten Sie {minutes} Minuten und versuchen Sie es erneut.",
        "Too many requests in a short time. Please wait {minutes} minutes and try again.",
      ),
      errorDelivery: t(
        "Der Versand hat nicht geklappt. Bitte senden Sie uns Ihre Anfrage direkt per E-Mail.",
        "The message could not be sent. Please send us your inquiry directly by email.",
      ),
      errorNetwork: t(
        "Verbindung fehlgeschlagen. Bitte prüfen Sie Ihre Internetverbindung oder senden Sie uns eine E-Mail.",
        "Connection failed. Please check your internet connection or send us an email.",
      ),
      errorGeneric: t(
        "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder senden Sie uns eine E-Mail.",
        "Something went wrong. Please try again or send us an email.",
      ),
      fallbackCta: t("Anfrage per E-Mail senden", "Send inquiry by email"),
      mailSubject: t("Anfrage über zeronomy.tech", "Inquiry via zeronomy.tech"),
    },
  },

  contactPage: {
    meta: {
      title: t("Kontakt — sprechen wir über Ihren ersten Prozess | Zeronomy", "Contact — let us talk about your first process | Zeronomy"),
      description: t(
        "Erzählen Sie uns, welche Arbeit liegen bleibt. Wir antworten binnen 24 Stunden und zeigen, welches Agenten-Team sie übernimmt.",
        "Tell us which work keeps piling up. We reply within 24 hours and show which agent team can take it on.",
      ),
    },
    kicker: t("Kontakt", "Contact"),
    title: t('Sprechen wir über Ihren <em>ersten Prozess.</em>', 'Let us talk about your <em>first process.</em>'),
    intro: t(
      "Erzählen Sie uns, welche Arbeit liegen bleibt und wo Ihre Freigabe bleiben muss. Wir melden uns binnen 24 Stunden.",
      "Tell us which work keeps piling up and where your approval must stay. We will get back to you within 24 hours.",
    ),
    formKicker: t("Anfrage", "Inquiry"),
    formTitle: t("Schreiben Sie uns.", "Write to us."),
    facts: [
      { key: t("E-Mail", "Email"), html: '<a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>' },
      { key: t("Antwort", "Reply"), html: t("binnen 24 Stunden", "within 24 hours") },
      { key: t("Zeiten", "Hours"), html: t("Mo–Fr, 8–17 Uhr", "Mon–Fri, 8 am–5 pm") },
      { key: t("Ort", "Location"), html: t("Köln, Deutschland", "Cologne, Germany") },
    ],
    stepsKicker: t("So geht es weiter", "What happens next"),
    stepsTitle: t("Drei Schritte bis zum Vorschlag.", "Three steps to a proposal."),
    steps: [
      {
        no: "01",
        title: t("Rückmeldung", "Reply"),
        text: t("Wir antworten binnen 24 Stunden mit ersten Fragen.", "We reply within 24 hours with our first questions."),
      },
      {
        no: "02",
        title: t("Erstgespräch", "Intro call"),
        text: t(
          "Wir klären Prozess, Systeme, Grenzen und Messgröße.",
          "We clarify process, systems, boundaries and success measure.",
        ),
      },
      {
        no: "03",
        title: t("Vorschlag", "Proposal"),
        text: t(
          "Sie bekommen einen konkreten Vorschlag für einen Pilot — mit Umfang, Messgröße und Preis.",
          "You receive a concrete proposal for a pilot — with scope, success measure and price.",
        ),
      },
    ],
  },

  faqPage: {
    meta: {
      title: t("Häufige Fragen zu Paperclip, Preisen und Sicherheit | Zeronomy", "FAQ on Paperclip, pricing and security | Zeronomy"),
      description: t(
        "Antworten auf die häufigsten Fragen: Was Paperclip ist, wie der Einstieg läuft, was es kostet und wie Menschen die Kontrolle behalten.",
        "Answers to the most common questions: what Paperclip is, how to get started, what it costs and how people stay in control.",
      ),
    },
    kicker: t("FAQ", "FAQ"),
    title: t("Häufige Fragen.", "Frequently asked questions."),
    intro: t(
      "Kurze Antworten zu Paperclip, Preisen und Sicherheit. Ihre Frage fehlt? Schreiben Sie uns.",
      "Short answers on Paperclip, pricing and security. Missing a question? Write to us.",
    ),
    groups: [
      {
        id: "paperclip",
        title: t("Paperclip", "Paperclip"),
        items: [
          {
            q: t("Was ist Paperclip?", "What is Paperclip?"),
            a: t(
              "Paperclip ist die Plattform von Zeronomy für KI-Agenten-Teams. Sie legen Aufgaben an, Agenten arbeiten daran, Sie sehen den Fortschritt und geben Ergebnisse frei.",
              "Paperclip is Zeronomy's platform for AI agent teams. You create tasks, agents work on them, you track progress and approve results.",
            ),
          },
          {
            q: t("Ist Paperclip nur ein Chatbot?", "Is Paperclip just a chatbot?"),
            a: t(
              "Nein. Paperclip organisiert Aufgaben, Projekte, Ziele, Rollen, Freigaben und Protokolle. Agenten arbeiten in Heartbeats an Aufgaben — nicht nur auf eine einzelne Eingabe hin.",
              "No. Paperclip organises tasks, projects, goals, roles, approvals and audit trails. Agents work on tasks in heartbeats — not only in response to a single input.",
            ),
          },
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
        ],
      },
      {
        id: "einstieg",
        title: t("Einstieg & Preise", "Getting started & pricing"),
        items: [
          {
            q: t("Wie startet man mit Paperclip?", "How do I get started with Paperclip?"),
            a: t(
              "Mit einem abgegrenzten Prozess: verstehen, aufsetzen, betreiben, messen. Danach entscheidet die Messung, ob erweitert wird.",
              "With a clearly scoped process: understand, set up, operate, measure. The measurement then decides whether to expand.",
            ),
          },
          {
            q: t("Was kostet Paperclip?", "What does Paperclip cost?"),
            a: t(
              'Das hängt vom Umfang ab. Wir nennen Ihnen im Erstgespräch ein konkretes Angebot für Ihren Prozess. Mehr dazu auf der <a href="/preise/">Preisseite</a>.',
              'It depends on the scope. We give you a concrete proposal for your process in the intro call. More on the <a href="/en/pricing/">pricing page</a>.',
            ),
          },
          {
            q: t("Wie lange dauert der Einstieg?", "How long does onboarding take?"),
            a: t(
              "Das hängt vom Prozess und den Systemen ab. Wir starten mit einem abgegrenzten Ablauf und einer klaren Messgröße.",
              "That depends on the process and the systems. We start with a scoped workflow and a clear success measure.",
            ),
          },
          {
            q: t("Kann ich Paperclip vorher testen?", "Can I try Paperclip first?"),
            a: t(
              "Wir starten bewusst mit einem abgegrenzten Pilot. Ob und in welchem Umfang, legen wir im Erstgespräch fest.",
              "We deliberately start with a scoped pilot. Whether and to what extent is agreed in the intro call.",
            ),
          },
        ],
      },
      {
        id: "agenten",
        title: t("Agenten", "Agents"),
        items: [
          {
            q: t("Wie viele Agenten gibt es?", "How many agents are there?"),
            a: t(
              'Es sind {agents} Agenten in {departments} Abteilungen und {levels} Ebenen. Das vollständige Verzeichnis steht unter <a href="/agenten/">Agenten</a>.',
              'There are {agents} agents in {departments} departments and {levels} levels. The full directory is on the <a href="/en/agents/">agents page</a>.',
            ),
          },
          {
            q: t("Was passiert, wenn ein Agent ausfällt?", "What happens if an agent fails?"),
            a: t(
              "Fällt ein Agent aus, übernimmt ein anderer aus dem Verzeichnis. Jede Abteilung hat mehr als eine Rolle und eine Eskalation.",
              "If an agent fails, another agent from the directory takes over. Every department has more than one role and an escalation path.",
            ),
          },
          {
            q: t("Werden Agenten als Mitarbeiter gezählt?", "Are agents counted as employees?"),
            a: t(
              "Nein. Agenten sind Software. Zero Economy heißt: keine Stellen und keine Gehaltskosten für operative Arbeit.",
              "No. Agents are software. Zero Economy means: no positions and no salary costs for operational work.",
            ),
          },
        ],
      },
      {
        id: "sicherheit",
        title: t("Sicherheit & Kontrolle", "Security & control"),
        items: [
          {
            q: t("Wer entscheidet, was Agenten tun?", "Who decides what agents do?"),
            a: t(
              "Sie. Die Grenzen legen Sie fest: Rechte, Freigaben und Eskalationen.",
              "You do. You set the boundaries: permissions, approvals and escalations.",
            ),
          },
          {
            q: t("Was passiert bei Fehlern oder Grenzfällen?", "What happens on errors or edge cases?"),
            a: t(
              "Kritische Schritte laufen erst nach menschlicher Bestätigung. Jede Aktion wird protokolliert; Grenzfälle und Konflikte gehen mit Kontext an einen Menschen.",
              "Critical steps only run after human confirmation. Every action is logged; edge cases and conflicts go to a person with full context.",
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
    ],
  },

  notFound: {
    metaTitle: t("Seite nicht gefunden — Zeronomy.tech", "Page not found — Zeronomy.tech"),
    kicker: "404",
    title: t("Seite nicht gefunden.", "Page not found."),
    text: t(
      "Diese Adresse gibt es nicht. Zurück zur Startseite oder direkt zum Erstgespräch.",
      "This address does not exist. Go back to the home page or straight to the intro call.",
    ),
    home: t("Zur Startseite", "Go to home page"),
    contact: t("Erstgespräch vereinbaren", "Book an intro call"),
  },

  legal: {
    impressum: {
      metaTitle: t("Impressum — Zeronomy.tech", "Legal notice — Zeronomy.tech"),
      metaDescription: t(
        "Impressum und rechtliche Angaben der Website zeronomy.tech.",
        "Legal notice and provider information for the website zeronomy.tech.",
      ),
      kicker: t("Rechtliches", "Legal"),
      title: t("Impressum", "Legal notice"),
      note: t("Angaben gemäß § 5 DDG", "Information pursuant to § 5 DDG (German Digital Services Act)"),
      crumbsHome: t("Startseite", "Home"),
      sections: [
        {
          id: "verantwortlicher",
          title: t("Verantwortlicher", "Provider"),
          html: t(
            '<div class="z-legal-card"><p class="z-legal-card__fact">MOHR &amp; MORE Business</p><p>Gunnar Mohr &amp; Gregor Mohr<br>Geschäftsführer</p><p>Köln, Deutschland</p></div>',
            '<div class="z-legal-card"><p class="z-legal-card__fact">MOHR &amp; MORE Business</p><p>Gunnar Mohr &amp; Gregor Mohr<br>Managing Directors</p><p>Cologne, Germany</p></div>',
          ),
        },
        {
          id: "kontakt",
          title: t("Kontakt", "Contact"),
          html: '<div class="z-legal-card"><p><strong>E-Mail:</strong> <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a></p><p><strong>Internet:</strong> <a href="https://zeronomy.tech/">https://zeronomy.tech</a></p></div>',
        },
        {
          id: "inhalt",
          title: t("Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV", "Responsible for the content pursuant to § 18 (2) MStV"),
          html: t("<p>Gunnar Mohr &amp; Gregor Mohr, Köln, Deutschland.</p>", "<p>Gunnar Mohr &amp; Gregor Mohr, Cologne, Germany.</p>"),
        },
        {
          id: "haftung-inhalte",
          title: t("Haftung für Inhalte", "Liability for content"),
          html: t(
            "<p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.</p>",
            "<p>The content of our pages was created with the greatest care. However, we cannot guarantee that the content is accurate, complete or up to date. As a service provider, we are responsible for our own content on these pages under the general laws pursuant to § 7 (1) DDG. Under §§ 8 to 10 DDG, however, we as a service provider are not obliged to monitor transmitted or stored third-party information or to investigate circumstances that indicate unlawful activity. Obligations to remove or block the use of information under the general laws remain unaffected. Liability in this regard is only possible from the point in time at which we become aware of a specific legal violation. If we become aware of corresponding legal violations, we will remove this content immediately.</p>",
          ),
        },
        {
          id: "haftung-links",
          title: t("Haftung für Links", "Liability for links"),
          html: t(
            "<p>Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.</p>",
            "<p>Our website contains links to external third-party websites over whose content we have no influence. Therefore, we cannot assume any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for their content. The linked pages were checked for possible legal violations at the time of linking. Unlawful content was not recognizable at the time of linking. Permanent monitoring of the linked pages is not reasonable without specific evidence of a legal violation. If we become aware of legal violations, we will remove such links immediately.</p>",
          ),
        },
        {
          id: "urheberrecht",
          title: t("Urheberrecht", "Copyright"),
          html: t(
            "<p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.</p>",
            "<p>The content and works on these pages created by the site operators are subject to German copyright law. Duplication, processing, distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator. Insofar as the content on this page was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such. Should you nevertheless become aware of a copyright infringement, please inform us. If we become aware of legal violations, we will remove such content immediately.</p>",
          ),
        },
        {
          id: "streitschlichtung",
          title: t("Streitschlichtung", "Dispute resolution"),
          html: t(
            "<p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>",
            "<p>We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.</p>",
          ),
        },
      ],
      back: t("← Startseite", "← Home"),
      counterpart: t("Datenschutzerklärung →", "Privacy policy →"),
    },

    datenschutz: {
      metaTitle: t("Datenschutzerklärung — Zeronomy.tech", "Privacy policy — Zeronomy.tech"),
      metaDescription: t(
        "Informationen gemäß DSGVO zur Verarbeitung personenbezogener Daten auf zeronomy.tech.",
        "Information pursuant to the GDPR on the processing of personal data on zeronomy.tech.",
      ),
      kicker: t("Rechtliches", "Legal"),
      title: t("Datenschutzerklärung", "Privacy policy"),
      note: t(
        "Informationen gemäß DSGVO zur Verarbeitung personenbezogener Daten · Stand: Dezember 2026",
        "Information pursuant to the GDPR on the processing of personal data · Status: December 2026",
      ),
      crumbsHome: t("Startseite", "Home"),
      tocTitle: t("Inhalt", "Contents"),
      sections: [
        {
          id: "verantwortlicher",
          title: t("1. Verantwortlicher", "1. Controller"),
          html: t(
            '<p>MOHR &amp; MORE Business, Gunnar Mohr &amp; Gregor Mohr, Geschäftsführer, Köln, Deutschland. E-Mail: <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>.</p><p>Da wir nach Art. 37 DSGVO nicht zur Benennung eines Datenschutzbeauftragten verpflichtet sind, bearbeiten wir datenschutzrechtliche Anfragen direkt über diese Kontaktdaten.</p>',
            '<p>MOHR &amp; MORE Business, Gunnar Mohr &amp; Gregor Mohr, Managing Directors, Cologne, Germany. Email: <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>.</p><p>As we are not obliged under Art. 37 GDPR to appoint a data protection officer, we handle data protection enquiries directly via these contact details.</p>',
          ),
        },
        {
          id: "hosting",
          title: t("2. Hosting und Server-Logfiles", "2. Hosting and server log files"),
          html: t(
            "<p>Diese Website wird bei Cloudflare Pages gehostet (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA). Beim Aufruf der Website verarbeitet der Anbieter technisch notwendige Zugriffsdaten, insbesondere IP-Adresse, Datum und Uhrzeit, die angeforderte Datei, die zuvor besuchte Seite (Referrer), Browsertyp und Betriebssystem.</p><p>Die Verarbeitung dient der sicheren und stabilen Bereitstellung der Website. Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Cloudflare kann Daten auch außerhalb der EU verarbeiten. Die Übermittlung stützt sich auf die Standardvertragsklauseln der EU-Kommission und, soweit anwendbar, auf das EU-US Data Privacy Framework.</p>",
            "<p>This website is hosted on Cloudflare Pages (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA). When you visit the website, the provider processes technically necessary access data, in particular IP address, date and time, the requested file, the previously visited page (referrer), browser type and operating system.</p><p>The processing serves to provide the website securely and reliably. The legal basis is our legitimate interest under Art. 6 (1) (f) GDPR. Cloudflare may also process data outside the EU. The transfer is based on the EU Commission's Standard Contractual Clauses and, where applicable, the EU-US Data Privacy Framework.</p>",
          ),
        },
        {
          id: "kontaktformular",
          title: t("3. Kontaktformular und E-Mail", "3. Contact form and email"),
          html: t(
            '<p>Wenn Sie uns über das Kontaktformular oder per E-Mail schreiben, verarbeiten wir Ihren Namen, gegebenenfalls Ihr Unternehmen, Ihre E-Mail-Adresse, Ihre Nachricht und den Zeitpunkt der Anfrage. Die Angaben nutzen wir ausschließlich zur Bearbeitung Ihrer Anfrage.</p><p>Das Formular wird über eine Funktion von Cloudflare Pages verarbeitet und per E-Mail an info@mohr-more.biz zugestellt; dabei kommt Cloudflare Email Sending zum Einsatz. Schlägt die Zustellung fehl, bietet das Formular einen vorausgefüllten E-Mail-Link an. Ihre Angaben bleiben bei uns, bis die Anfrage abschließend bearbeitet ist; gesetzliche Aufbewahrungspflichten bleiben unberührt.</p><p>Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Soweit sich Ihre Anfrage auf einen Vertrag oder die Vorbereitung eines Vertrags bezieht, ist Art. 6 Abs. 1 lit. b DSGVO Rechtsgrundlage. Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.</p>',
            '<p>If you write to us via the contact form or by email, we process your name, your company if provided, your email address, your message and the time of the request. We use this information solely to handle your request.</p><p>The form is processed by a Cloudflare Pages function and delivered by email to info@mohr-more.biz; Cloudflare Email Sending is used for this. If delivery fails, the form offers a pre-filled email link. Your details remain with us until the request has been fully processed; statutory retention obligations remain unaffected.</p><p>The legal basis is your consent under Art. 6 (1) (a) GDPR. Insofar as your request relates to a contract or the preparation of a contract, Art. 6 (1) (b) GDPR is the legal basis. You can withdraw your consent at any time with effect for the future.</p>',
          ),
        },
        {
          id: "schriften",
          title: t("4. Schriftarten", "4. Fonts"),
          html: t(
            "<p>Diese Website lädt Schriftarten von Google Fonts (Google Ireland Limited, Irland; Google LLC, USA). Dabei wird Ihre IP-Adresse an den Anbieter übertragen. Die Nutzung erfolgt auf Grundlage unseres berechtigten Interesses an einer einheitlichen und lesbaren Darstellung der Website nach Art. 6 Abs. 1 lit. f DSGVO.</p>",
            "<p>This website loads fonts from Google Fonts (Google Ireland Limited, Ireland; Google LLC, USA). Your IP address is transmitted to the provider. This use is based on our legitimate interest in a consistent and readable presentation of the website under Art. 6 (1) (f) GDPR.</p>",
          ),
        },
        {
          id: "cookies",
          title: t("5. Cookies, Tracking und Analyse", "5. Cookies, tracking and analytics"),
          html: t(
            "<p>Diese Website setzt keine Cookies. Der Seitenbetreiber nutzt Cloudflare Web Analytics zur cookielosen Reichweitenmessung; dabei werden keine Cookies gesetzt und keine Nutzerprofile gebildet. Cloudflare liefert dafür ein Skript von static.cloudflareinsights.com aus. Weitere Analyse- oder Tracking-Dienste verwenden wir nicht.</p>",
            "<p>This website does not set cookies. The site operator uses Cloudflare Web Analytics for cookieless audience measurement; it sets no cookies and creates no user profiles. Cloudflare delivers a script from static.cloudflareinsights.com for this purpose. We do not use any other analytics or tracking services.</p>",
          ),
        },
        {
          id: "links",
          title: t("6. Externe Links", "6. External links"),
          html: t(
            "<p>Auf dieser Website verlinken wir auf externe Websites Dritter, darunter Websites von Firmen der Gruppe. Beim Anklicken eines Links gelten die Datenschutzbestimmungen des jeweiligen Anbieters. Eine Datenübertragung findet erst mit dem Klick statt.</p>",
            "<p>On this website we link to external third-party websites, including websites of group companies. When you click a link, the privacy policy of the respective provider applies. Data is transferred only when you click.</p>",
          ),
        },
        {
          id: "rechte",
          title: t("7. Ihre Rechte", "7. Your rights"),
          html: t(
            '<p>Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:</p><ul><li>Recht auf Auskunft (Art. 15 DSGVO)</li><li>Recht auf Berichtigung (Art. 16 DSGVO)</li><li>Recht auf Löschung (Art. 17 DSGVO)</li><li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li><li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li><li>Widerspruchsrecht gegen die Verarbeitung (Art. 21 DSGVO)</li><li>Recht auf Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li><li>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li></ul><p>Zuständige Aufsichtsbehörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102 Düsseldorf, Telefon: 0211/38424-0, E-Mail: info@ldi.nrw.de.</p>',
            '<p>You have the following rights regarding your personal data:</p><ul><li>Right of access (Art. 15 GDPR)</li><li>Right to rectification (Art. 16 GDPR)</li><li>Right to erasure (Art. 17 GDPR)</li><li>Right to restriction of processing (Art. 18 GDPR)</li><li>Right to data portability (Art. 20 GDPR)</li><li>Right to object to processing (Art. 21 GDPR)</li><li>Right to withdraw a given consent (Art. 7 (3) GDPR)</li><li>Right to lodge a complaint with a supervisory authority (Art. 77 GDPR)</li></ul><p>Competent supervisory authority: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102 Düsseldorf, Germany, phone: +49 211 38424-0, email: info@ldi.nrw.de.</p>',
          ),
        },
        {
          id: "aenderungen",
          title: t("8. Änderungen dieser Datenschutzerklärung", "8. Changes to this privacy policy"),
          html: t(
            "<p>Wir passen diese Datenschutzerklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die jeweils hier veröffentlichte Fassung mit dem angegebenen Stand.</p>",
            "<p>We update this privacy policy when the website or the legal situation changes. The version published here with the stated status applies.</p>",
          ),
        },
      ],
      back: t("← Startseite", "← Home"),
      counterpart: t("Impressum →", "Legal notice →"),
    },
  },
};
