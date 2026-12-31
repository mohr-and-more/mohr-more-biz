/**
 * Inhalte der Zeronomy-Website (Deutsch).
 *
 * Quelle der Fakten: MOHR & MORE (src/data/team-agents.ts, src/components/stage-data.ts,
 * src/components/stage-home-page.tsx, stage-zero-humans-page.tsx, blog-articles.ts).
 * Zahlen wie {agents}, {departments}, {levels}, {firms} und {securityAgents} setzt
 * `scripts/build-zeronomy.mjs` aus diesen Quellen ein. Keine erfundenen Kennzahlen,
 * keine Preise, keine Kundenstimmen.
 */
const de = {
  lang: "de",
  htmlLang: "de",
  ogLocale: "de_DE",
  ogLocaleAlt: "en_US",

  meta: {
    title: "Zeronomy.tech — Zero Human Company",
    description:
      "Zeronomy.tech ist die Firma hinter der Zero Human Company: KI-Agenten übernehmen die operative Arbeit, Menschen entscheiden. {agents} Agenten in {departments} Abteilungen.",
    siteName: "Zeronomy.tech",
    themeColor: "#0b0e0f",
  },

  header: {
    brandTitle: "Zeronomy.tech — Zero Human Company",
    brandName: "ZERONOMY",
    brandTagline: "ZERO HUMAN COMPANY",
    skip: "Zum Hauptinhalt springen",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    navLabel: "Seitenabschnitte",
    cta: "Erstgespräch",
    langLabel: "Sprache",
  },

  nav: [
    { href: "#prinzip", label: "Prinzip" },
    { href: "#system", label: "System" },
    { href: "#einsatzgebiete", label: "Einsatzgebiete" },
    { href: "#ablauf", label: "Ablauf" },
    { href: "#beleg", label: "Beleg" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    label: "Zero Human Company // Rahmen von Zeronomy.tech",
    titleHtml:
      'Agenten arbeiten.<br>Menschen <span class="stage-page-title__accent">entscheiden.</span>',
    intro:
      "Zeronomy.tech ist die Firma hinter der Zero Human Company: ein Rahmen für Unternehmen, in denen KI-Agenten die operative Arbeit tragen. Menschen setzen die Ziele, prüfen die Ergebnisse und geben kritische Schritte frei.",
    primary: { href: "#kontakt", label: "Erstgespräch vereinbaren" },
    secondary: { href: "#prinzip", label: "Das Prinzip ansehen" },
    stats: [
      { value: "{agents}", label: "KI-Agenten" },
      { value: "{departments}", label: "Abteilungen" },
      { value: "{levels}", label: "Ebenen" },
      { value: "{firms}", label: "Eigene Firmen" },
    ],
    note: "Für einen einzelnen Prozess startet ein kleines Agententeam. Es wächst mit der Aufgabe und mit der Messung — der Rest des Systems bleibt im Hintergrund.",
  },

  demo: {
    aria: "Beispielhafter Ablauf im Agentensystem",
    bar: "zero human company · ablauf",
    barEnd: "Beispiel",
    prompt: "anfrage --ablauf",
    tabsLabel: "Beispielanfragen aus den Einsatzgebieten",
    tabs: [
      {
        label: "Vertrieb",
        request:
          "Passende Unternehmen recherchieren, Erstansprache schreiben und einen Termin vorschlagen.",
      },
      {
        label: "Kundensupport",
        request:
          "Bestellstatus prüfen, Retoure bearbeiten und einen Sonderfall mit Kontext an den Menschen übergeben.",
      },
      {
        label: "Telefonie",
        request: "Anruf annehmen, Anliegen erfassen, Termin vergeben und bestätigen.",
      },
    ],
    requestLabel: "Anfrage",
    stepsLabel: "Schritte im Ablauf",
    steps: [
      { label: "Anfrage", text: "Anfrage kommt an: Aufgabe, Regeln und Grenzen sind festgelegt." },
      { label: "Verstehen", text: "Der Agent ordnet die Anfrage ein, prüft die Regeln und wählt den passenden Ablauf." },
      { label: "Ausführen", text: "Der Agent erledigt die Schritte, für die er Rechte hat. Jeder Schritt wird protokolliert." },
      { label: "Prüfen", text: "Das Ergebnis wird gegen Regeln und Messgröße geprüft. Abteilungen kontrollieren einander." },
      { label: "Freigabe", text: "Kritische Schritte warten auf einen Menschen. Erst nach Freigabe wird die Aktion verbindlich." },
    ],
    replay: "Ablauf abspielen",
    replayAgain: "Noch einmal",
    idleStatus: "Fünf Schritte. Der letzte gehört einem Menschen.",
    foot: 'kontrolle: <span class="stage-term__ok">human in the loop</span>',
  },

  principle: {
    kicker: "Das Prinzip",
    title: "Drei Rollen. Ein Betrieb.",
    intro:
      "Zero Human Company trennt drei Dinge, die klassisch im selben Stellenplan stecken: die Arbeit, die Entscheidung und die Regeln dazwischen.",
    columns: [
      {
        label: "Der Mensch",
        word: "Mensch.",
        text: "Setzt die Ziele, prüft die Ergebnisse und trägt die Verantwortung. Kritische Schritte laufen erst nach menschlicher Bestätigung — die Grenzen legen die Unternehmer fest.",
      },
      {
        label: "Die Agenten",
        word: "Agenten.",
        text: "Übernehmen die operative Arbeit: Recherche, Reporting, Angebotsvorbereitung, Kundenkommunikation, Monitoring. Sie arbeiten im Dauerbetrieb — auch ohne Feierabend.",
      },
      {
        label: "Der Rahmen",
        word: "Rahmen.",
        text: "Zeronomy.tech gibt dem Zusammenspiel Struktur: Rollen, Abteilungen, Rechte, Protokoll und Eskalation. So wird aus Agenten ein Betrieb.",
      },
    ],
    band: {
      kicker: "Zero Economy",
      title: "Keine Stellen, keine Gehaltskosten für operative Arbeit.",
      text: "Zero Economy heißt: Die Arbeit machen KI-Agenten, die Verantwortung bleibt bei Menschen. Das System skaliert mit Aufgaben und Messung — nicht mit Neueinstellungen.",
      points: [
        { title: "Betrieb ohne Feierabend", text: "Das System nimmt Anfragen an, vergibt Termine und bestätigt — ohne dass jemand danebensitzt." },
        { title: "Wissen bleibt im System", text: "Rollen, Aufgaben und Abteilungen stehen im Agentenverzeichnis — nachvollziehbar dokumentiert." },
        { title: "Wächst mit der Aufgabe", text: "Für einen Prozess startet ein kleines Agententeam. Es wächst mit der Messung, nicht mit dem Katalog." },
      ],
    },
  },

  system: {
    kicker: "Das System",
    title: "Was den Rahmen ausmacht.",
    intro:
      "Kein einzelner Bot, sondern ein Betrieb: {agents} KI-Agenten in {departments} Abteilungen für Vertrieb, Marketing, Support und Backoffice. Jede Abteilung hat Aufgaben, Zuständigkeiten und eine Eskalation.",
    pillars: [
      { icon: "🛡", title: "Redundanz eingebaut", text: "{agents} Agenten in {departments} Abteilungen. Fällt ein Agent aus, übernimmt ein anderer aus dem Verzeichnis." },
      { icon: "🧬", title: "Wissen im System", text: "Rollen, Aufgaben und Abteilungen stehen im Agentenverzeichnis — nachvollziehbar dokumentiert." },
      { icon: "🎯", title: "Human in the loop", text: "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen die Unternehmer fest." },
      { icon: "🔐", title: "Selbstsichernd", text: "{securityAgents} Agenten in der Abteilung IT-Sicherheit — mit Penetration Testing, Threat Intelligence, Forensik und SOC." },
      { icon: "🕐", title: "Immer erreichbar", text: "Das System nimmt Anfragen an, vergibt Termine und bestätigt — auch ohne dass jemand danebensitzt." },
      { icon: "📈", title: "Wächst mit der Aufgabe", text: "Für einen Prozess startet ein kleines Agententeam. Es wächst mit der Messung, nicht mit dem Katalog." },
      { icon: "🔄", title: "Selbstverbessernd", text: "Abteilungen beliefern, prüfen und korrigieren einander — wie in einem gewachsenen Unternehmen." },
      { icon: "🏢", title: "Eigene Firmen als Beleg", text: "{firms} eigene Firmen der Gruppe arbeiten mit dem Rahmen — darunter TerminTelefon.de, VOcura.me™ und Trabusco." },
    ],
    deptsTitle: "Abteilungen im Verzeichnis",
    deptsNote:
      "Auszug aus dem Agentenverzeichnis von MOHR & MORE — dieselbe Quelle wie die Team-Seite. Ebenen: {levelsList}.",
  },

  useCases: {
    kicker: "Einsatzgebiete",
    title: "Was das System übernimmt.",
    intro:
      "Sechs Aufgaben, die das System für ein Unternehmen übernehmen kann — mit dem, was das System tut, und dem, was beim Menschen bleibt.",
    systemLabel: "Das System",
    humanLabel: "Der Mensch",
    items: [
      {
        no: "01",
        title: "Leadgenerierung & Vertrieb",
        tag: "Vom Lead zum Termin",
        system: "Recherchiert passende Unternehmen und Ansprechpartner, schreibt sie persönlich an, qualifiziert Antworten und schlägt Termine vor. Jeder Schritt wird protokolliert.",
        human: "Angebot, Preis und Abschluss bleiben bei Ihnen. Was das System zusagen darf, legen Sie vorher fest.",
        gain: "Aus Anfragen werden qualifizierte Termine — nachvollziehbar dokumentiert.",
      },
      {
        no: "02",
        title: "Social Media & Marketing",
        tag: "Redaktion & Kampagnen",
        system: "Plant Beiträge, schreibt Texte, erstellt Grafiken und bereitet Kampagnen und Themen aus Trends und Suchanfragen vor.",
        human: "Veröffentlicht wird nach Ihrer Freigabe. Sprache, Marke und Grenzen legt Ihr Team fest.",
        gain: "Die Redaktion läuft weiter, ohne dass jede Aufgabe von Hand angestoßen wird.",
      },
      {
        no: "03",
        title: "Kundensupport",
        tag: "Telefon, Chat, E-Mail",
        system: "Beantwortet wiederkehrende Fragen zu Bestellung, Lieferung, Retoure und Rechnung, prüft den Status im System und leitet Sonderfälle mit Kontext weiter.",
        human: "Erstattungen über einem Grenzwert und abweichende Fälle entscheidet ein Mensch.",
        gain: "Kürzere Wartezeiten und weniger Rückfragen im Tagesgeschäft.",
      },
      {
        no: "04",
        title: "Buchhaltung & Controlling",
        tag: "Belege & Kennzahlen",
        system: "Liest Belege und Rechnungen, ordnet sie zu, gleicht Zahlungen ab, erinnert an offene Posten und bereitet Kennzahlen und Abweichungen als Bericht vor.",
        human: "Buchungen und Freigaben prüft ein Mensch. Die Steuerberatung bleibt bei Ihrer Kanzlei.",
        gain: "Belege und Zahlen sind aktuell, bevor der Monatsabschluss beginnt.",
      },
      {
        no: "05",
        title: "Telefonie & Termine",
        tag: "Anrufe & Buchung",
        system: "Nimmt Anrufe an, beantwortet Fragen, vergibt, verschiebt und bestätigt Termine — auf Wunsch in mehreren Sprachen.",
        human: "Grenzen und Freigaben legen Sie fest; kritische Anliegen gehen mit Kontext an einen Menschen.",
        gain: "Erreichbar auch außerhalb der Geschäftszeiten, ohne dass jemand danebensitzt.",
      },
      {
        no: "06",
        title: "Recruiting & Verwaltung",
        tag: "Bewerbungen & Backoffice",
        system: "Liest Bewerbungen, gleicht sie mit der Stelle ab, fordert fehlende Unterlagen an, koordiniert Gespräche und übernimmt wiederkehrende Verwaltungsaufgaben.",
        human: "Einladung, Zusage und Absage kommen von Ihnen. Personalentscheidungen trifft ein Mensch.",
        gain: "Weniger Verwaltungsarbeit, ohne die Entscheidung abzugeben.",
      },
    ],
    proofHtml:
      '<strong>Im eigenen Betrieb belegt:</strong> <a class="stage-inline-link" href="https://termintelefon.de" target="_blank" rel="noopener noreferrer">TerminTelefon.de</a> nimmt Anfragen an und vergibt Termine. Alles10Euro beantwortet Bestellstatus und Retouren. MOHR &amp; MORE fährt Social Media, Online-Marketing und SEO.',
  },

  process: {
    kicker: "Ablauf",
    title: "Verstehen. Pilotieren. Betreiben.",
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
    queue: {
      aria: "Prinzipskizze: vom Eingang über das Agentensystem zur Freigabe",
      bar: "prinzipskizze · ablauf",
      barEnd: "Beispiel",
      prompt: "pilot --ablauf",
      inputsLabel: "Eingang",
      inputs: ["Systeme", "Regeln", "Rollen", "Aufgaben"],
      hub: "ZERONOMY",
      hubSub: "Agentensystem",
      queueLabel: "Ausgang · Freigabe",
      jobs: [
        { title: "Anfrage qualifiziert", state: "done", stateLabel: "erledigt" },
        { title: "Angebotsentwurf", state: "wait", stateLabel: "wartet auf Freigabe" },
        { title: "Ticket beantwortet", state: "done", stateLabel: "freigegeben" },
        { title: "Bericht erstellt", state: "done", stateLabel: "erledigt" },
      ],
      note: "Prinzipskizze, kein Live-Betrieb. Jeder Schritt wird protokolliert; kritische Schritte warten auf Freigabe.",
    },
    rulesKicker: "Kontrolle",
    rulesTitle: "Vier Regeln für jeden Prozess.",
    rules: [
      { no: "01", title: "Freigaben", text: "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen Sie fest." },
      { no: "02", title: "Rechte", text: "Agenten sehen und ändern nur, was für ihren Prozess freigegeben ist." },
      { no: "03", title: "Protokoll", text: "Jede Aktion bleibt nachvollziehbar: wer, was, wann, mit welchem Ergebnis." },
      { no: "04", title: "Eskalation", text: "Grenzfälle und Konflikte gehen mit Kontext an einen Menschen, nicht in eine Sackgasse." },
    ],
  },

  proof: {
    kicker: "Beleg",
    title: "Bei uns läuft es schon.",
    intro:
      "Der Rahmen ist keine Theorie. MOHR & MORE arbeitet mit ihm — mit {agents} KI-Agenten im laufenden Betrieb der eigenen Firmen.",
    copy: {
      kicker: "Die Gruppe",
      title: "Zwei Unternehmer. {firms} Firmen. Ein Rahmen.",
      p1: "MOHR & MORE ist das Dach, unter dem die eigenen Firmen geführt werden. Möglich macht das die <strong>Zero Human Company</strong>: ein Rahmen, in dem KI-Agenten die laufende Arbeit übernehmen. <strong>Zero Economy</strong> heißt das Prinzip — keine Mitarbeiter und keine Gehaltskosten für das Tagesgeschäft. Die Entscheidungen bleiben bei den Menschen.",
      p2: "Hinter dem Rahmen steht <strong>Zeronomy.tech</strong> — die Firma hinter der Zero Human Company. MOHR & MORE arbeitet mit diesem Rahmen: {agents} KI-Agenten in {departments} Abteilungen führen den laufenden Betrieb der eigenen Firmen. Kritische Schritte laufen erst nach Freigabe.",
      primary: { href: "https://mohr-more.biz/zero-humans", label: "Zero Humans ansehen ↗" },
      secondary: { href: "https://mohr-more.biz/zero-humans/team", label: "KI-Team ansehen ↗" },
    },
    term: {
      aria: "Systemstatus des Agentensystems von MOHR & MORE",
      bar: "system · beleg",
      barEnd: "{agents}",
      prompt: "root@mohr-more:~$ system --status",
      rows: [
        ["agenten", "{agents} [ im Verzeichnis ]"],
        ["abteilungen", "{departments}"],
        ["ebenen", "{levels} — Geschäftsführung bis Ausführung"],
        ["firmen", "{firms} — eigene Firmen der Gruppe"],
        ["unternehmer", "2 — Geschäftsführung"],
        ["freigabe", "human in the loop [ mensch ]"],
      ],
      foot: 'kontrolle: <span class="stage-term__ok">human in the loop</span>',
    },
    firmsTitle: "Eigene Firmen der Gruppe",
    firmsNote:
      "Jede Firma ist ein eigenes Unternehmen — keine Marke, keine Abteilung. Was sie verbindet, ist die Zusammenarbeit unter dem Dach von MOHR & MORE und der Rahmen von Zeronomy.tech.",
    moreAbout: { href: "https://mohr-more.biz/ueber-uns", label: "Mehr über MOHR & MORE ↗" },
  },

  faq: {
    kicker: "FAQ",
    title: "Häufige Fragen.",
    intro: "Kurze Antworten auf die Fragen, die im ersten Gespräch am häufigsten kommen.",
    items: [
      {
        q: "Was ist die Zero Human Company?",
        a: "Ein Rahmen für Unternehmen, in dem KI-Agenten die operative Arbeit übernehmen und die Entscheidungen bei Menschen bleiben. Zeronomy.tech ist die Firma hinter diesem Rahmen.",
      },
      {
        q: "Ist Zeronomy dasselbe wie MOHR & MORE?",
        a: 'Nein. Zeronomy.tech ist die Firma hinter der Zero Human Company. MOHR & MORE ist eine Gruppe eigener Firmen, die mit diesem Rahmen arbeitet — und damit der Beleg aus dem laufenden Betrieb. Mehr dazu auf <a href="https://mohr-more.biz/zero-humans" target="_blank" rel="noopener noreferrer">mohr-more.biz/zero-humans</a>.',
      },
      {
        q: "Arbeitet dort niemand mehr?",
        a: "Die operative Arbeit tragen KI-Agenten. Menschen setzen die Ziele, prüfen Ergebnisse und übernehmen kritische Freigaben. Jede Abteilung hat Zuständigkeiten und eine Eskalation an Menschen.",
      },
      {
        q: "Was passiert bei Fehlern oder Grenzfällen?",
        a: "Kritische Schritte laufen erst nach menschlicher Bestätigung. Jede Aktion wird protokolliert; Grenzfälle und Konflikte gehen mit Kontext an einen Menschen. Die Grenzen legen die Unternehmer fest.",
      },
      {
        q: "Wie startet man mit dem Rahmen?",
        a: "Mit einem abgegrenzten Prozess: Prozess verstehen, Pilot definieren, in die eigenen Systeme integrieren und betreiben. Danach entscheidet die Messung, ob erweitert wird.",
      },
      {
        q: "Ersetzt der Rahmen Mitarbeiter?",
        a: "Für den Mittelstand heißt das nicht weniger Menschen. Es heißt weniger Reibung zwischen den Menschen, die Entscheidungen treffen. Zero Economy heißt: keine Stellen und keine Gehaltskosten für operative Arbeit.",
      },
      {
        q: "Woher kommen die Zahlen {agents} Agenten und {departments} Abteilungen?",
        a: "Aus dem Agentenverzeichnis von MOHR & MORE. Dieselbe Quelle speist die Team-Seite unter mohr-more.biz/zero-humans/team.",
      },
    ],
  },

  contact: {
    kicker: "Kontakt",
    title: "Sprechen Sie mit uns.",
    text: "Erzählen Sie uns von einem Ablauf, der sich lohnt: Wir sehen uns an, was das System übernimmt, welche Systeme angebunden werden und wo die Entscheidung bei Ihnen bleibt.",
    facts: [
      { key: "E-Mail", html: '<a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>' },
      { key: "Antwort", html: "binnen 24 Stunden" },
      { key: "Zeiten", html: "Mo–Fr, 8–17 Uhr" },
      { key: "Ort", html: "Köln, Deutschland" },
    ],
    form: {
      subject: "Erstgespräch Zero Human Company",
      nameLabel: "Name *",
      companyLabel: "Unternehmen",
      optional: "(optional)",
      emailLabel: "E-Mail *",
      messageLabel: "Nachricht *",
      placeholder: "Worum geht es? Welcher Ablauf soll übernommen werden und wo braucht es Freigaben?",
      consentHtml:
        'Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert und verarbeitet werden. Hinweise in der <a href="/datenschutz">Datenschutzerklärung</a>. *',
      hpLabel: "Website",
      submit: "Anfrage senden",
      submitting: "Wird gesendet …",
      successTitle: "Danke für Ihre Nachricht.",
      success: "Ihre Anfrage ist bei uns eingegangen. Wir antworten innerhalb von 24 Stunden.",
      again: "Weitere Nachricht schreiben",
      i18n: {
        errorRequired: "Bitte füllen Sie die Pflichtfelder aus.",
        errorName: "Bitte geben Sie Ihren Namen an (mindestens 2 Zeichen).",
        errorEmail: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        errorMinLen: "Bitte schreiben Sie eine Nachricht mit mindestens 20 Zeichen.",
        errorConsent: "Bitte bestätigen Sie die Datenschutzhinweise.",
        errorRateLimit: "Zu viele Anfragen in kurzer Zeit. Bitte warten Sie {seconds} Sekunden und versuchen Sie es erneut.",
        errorDelivery: "Der Versand hat nicht geklappt. Bitte senden Sie uns Ihre Anfrage direkt per E-Mail.",
        errorNetwork: "Verbindung fehlgeschlagen. Bitte prüfen Sie Ihre Internetverbindung oder senden Sie uns eine E-Mail.",
        errorGeneric: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder senden Sie uns eine E-Mail.",
        fallbackCta: "Anfrage per E-Mail senden",
        mailSubject: "Anfrage über zeronomy.tech",
      },
    },
  },

  footer: {
    copyright: "© 2026 Zeronomy.tech",
    note: "Zero Human Company · ein Rahmen von Zeronomy.tech",
    navLabel: "Seitenabschnitte",
    legalLabel: "Rechtliches",
    legal: [
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ],
    groupLink: { href: "https://mohr-more.biz", label: "MOHR & MORE ↗" },
  },

  legal: {
    impressum: {
      metaTitle: "Impressum — Zeronomy.tech",
      metaDescription: "Impressum und rechtliche Angaben der Website zeronomy.tech.",
      kicker: "Rechtliches",
      title: "Impressum",
      note: "Angaben gemäß § 5 DDG",
      crumbsHome: "Startseite",
      sections: [
        {
          id: "verantwortlicher",
          title: "Verantwortlicher",
          html: '<div class="stage-glass stage-card zn-legal-card"><p class="stage-subpage__fact">MOHR &amp; MORE Business</p><p>Gunnar Mohr &amp; Gregor Mohr<br>Geschäftsführer</p><p>Köln, Deutschland</p></div>',
        },
        {
          id: "kontakt",
          title: "Kontakt",
          html: '<div class="stage-glass stage-card zn-legal-card"><p><strong>E-Mail:</strong> <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a></p><p><strong>Internet:</strong> <a href="https://zeronomy.tech">https://zeronomy.tech</a></p></div>',
        },
        {
          id: "inhalt",
          title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
          html: "<p>Gunnar Mohr &amp; Gregor Mohr, Köln, Deutschland.</p>",
        },
        {
          id: "haftung-inhalte",
          title: "Haftung für Inhalte",
          html: "<p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.</p>",
        },
        {
          id: "haftung-links",
          title: "Haftung für Links",
          html: "<p>Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.</p>",
        },
        {
          id: "urheberrecht",
          title: "Urheberrecht",
          html: "<p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.</p>",
        },
        {
          id: "streitschlichtung",
          title: "Streitschlichtung",
          html: "<p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>",
        },
      ],
      back: "← Startseite",
      counterpart: "Datenschutzerklärung →",
    },

    datenschutz: {
      metaTitle: "Datenschutzerklärung — Zeronomy.tech",
      metaDescription:
        "Informationen gemäß DSGVO zur Verarbeitung personenbezogener Daten auf zeronomy.tech.",
      kicker: "Rechtliches",
      title: "Datenschutzerklärung",
      note: "Informationen gemäß DSGVO zur Verarbeitung personenbezogener Daten · Stand: Dezember 2026",
      crumbsHome: "Startseite",
      tocTitle: "Inhalt",
      sections: [
        {
          id: "verantwortlicher",
          title: "1. Verantwortlicher",
          html: '<p>MOHR &amp; MORE Business, Gunnar Mohr &amp; Gregor Mohr, Geschäftsführer, Köln, Deutschland. E-Mail: <a href="mailto:info@mohr-more.biz">info@mohr-more.biz</a>.</p><p>Da wir nach Art. 37 DSGVO nicht zur Benennung eines Datenschutzbeauftragten verpflichtet sind, bearbeiten wir datenschutzrechtliche Anfragen direkt über diese Kontaktdaten.</p>',
        },
        {
          id: "hosting",
          title: "2. Hosting und Server-Logfiles",
          html: "<p>Diese Website wird bei Cloudflare Pages gehostet (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA). Beim Aufruf der Website verarbeitet der Anbieter technisch notwendige Zugriffsdaten, insbesondere IP-Adresse, Datum und Uhrzeit, die angeforderte Datei, die zuvor besuchte Seite (Referrer), Browsertyp und Betriebssystem.</p><p>Die Verarbeitung dient der sicheren und stabilen Bereitstellung der Website. Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Cloudflare kann Daten auch außerhalb der EU verarbeiten. Die Übermittlung stützt sich auf die Standardvertragsklauseln der EU-Kommission und, soweit anwendbar, auf das EU-US Data Privacy Framework.</p>",
        },
        {
          id: "kontaktformular",
          title: "3. Kontaktformular und E-Mail",
          html: '<p>Wenn Sie uns über das Kontaktformular oder per E-Mail schreiben, verarbeiten wir Ihren Namen, gegebenenfalls Ihr Unternehmen, Ihre E-Mail-Adresse, Ihre Nachricht und den Zeitpunkt der Anfrage. Die Angaben nutzen wir ausschließlich zur Bearbeitung Ihrer Anfrage.</p><p>Das Formular wird über eine Funktion von Cloudflare Pages verarbeitet und per E-Mail an info@mohr-more.biz zugestellt; dabei kommt Cloudflare Email Sending zum Einsatz. Schlägt die Zustellung fehl, bietet das Formular einen vorausgefüllten E-Mail-Link an. Ihre Angaben bleiben bei uns, bis die Anfrage abschließend bearbeitet ist; gesetzliche Aufbewahrungspflichten bleiben unberührt.</p><p>Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Soweit sich Ihre Anfrage auf einen Vertrag oder die Vorbereitung eines Vertrags bezieht, ist Art. 6 Abs. 1 lit. b DSGVO Rechtsgrundlage. Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.</p>',
        },
        {
          id: "schriften",
          title: "4. Schriftarten",
          html: "<p>Diese Website lädt Schriftarten von Fontshare (Indian Type Foundry, Indien) und Google Fonts (Google Ireland Limited, Irland; Google LLC, USA). Dabei wird Ihre IP-Adresse an den jeweiligen Anbieter übertragen. Die Nutzung erfolgt auf Grundlage unseres berechtigten Interesses an einer einheitlichen und lesbaren Darstellung der Website nach Art. 6 Abs. 1 lit. f DSGVO.</p>",
        },
        {
          id: "cookies",
          title: "5. Cookies, Tracking und Analyse",
          html: "<p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste. Es werden keine Nutzerprofile gebildet.</p>",
        },
        {
          id: "links",
          title: "6. Externe Links",
          html: "<p>Auf dieser Website verlinken wir auf die Seiten unserer Gruppe (mohr-more.biz) und auf Websites weiterer Firmen. Beim Anklicken eines Links gelten die Datenschutzbestimmungen des jeweiligen Anbieters. Eine Datenübertragung findet erst mit dem Klick statt.</p>",
        },
        {
          id: "rechte",
          title: "7. Ihre Rechte",
          html: '<p>Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:</p><ul><li>Recht auf Auskunft (Art. 15 DSGVO)</li><li>Recht auf Berichtigung (Art. 16 DSGVO)</li><li>Recht auf Löschung (Art. 17 DSGVO)</li><li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li><li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li><li>Widerspruchsrecht gegen die Verarbeitung (Art. 21 DSGVO)</li><li>Recht auf Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li><li>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li></ul><p>Zuständige Aufsichtsbehörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102 Düsseldorf, Telefon: 0211/38424-0, E-Mail: info@ldi.nrw.de.</p>',
        },
        {
          id: "aenderungen",
          title: "8. Änderungen dieser Datenschutzerklärung",
          html: "<p>Wir passen diese Datenschutzerklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die jeweils hier veröffentlichte Fassung mit dem angegebenen Stand.</p>",
        },
      ],
      back: "← Startseite",
      counterpart: "Impressum →",
    },
  },

  notFound: {
    metaTitle: "Seite nicht gefunden — Zeronomy.tech",
    kicker: "404",
    title: "Seite nicht gefunden.",
    text: "Diese Adresse gibt es nicht. Zurück zur Startseite oder direkt zum Erstgespräch.",
    home: { href: "/", label: "Zur Startseite" },
    contact: { href: "/#kontakt", label: "Erstgespräch vereinbaren" },
  },
};

export default de;
