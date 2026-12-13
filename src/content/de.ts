import { site } from "@/lib/site";
import type { FlowItem, IconItem, LegalSection, Mark, Package, Reference, Service, Testimonial, TitledText } from "./types";

const services: Service[] = [
  {
    slug: "web",
    number: "01",
    title: "Webentwicklung",
    heroTitle: "Webseiten,\n*die performen.*",
    short: "Massgeschneiderte Webseiten und Web-Apps mit React und Next.js: schnell, sicher und auf jedem Gerät makellos.",
    intro:
      "Von der Landing Page bis zum komplexen Portal: Wir entwickeln Webseiten und Web-Applikationen mit sauberem Code, kurzen Ladezeiten und einem Design, das zu Ihrer Marke passt. Keine Baukasten-Lösung, sondern Handarbeit mit modernsten Frameworks.",
    price: "ab CHF 1’500",
    tags: ["React", "Next.js", "TypeScript", "E-Commerce"],
    image: "laptopCode",
    imageAlt: "Laptop mit Programmcode auf einem hellen Schreibtisch",
    image2: "devMonitors",
    image2Alt: "Entwickler arbeitet an mehreren Bildschirmen",
    items: [
      { title: "Landing Pages & Firmenwebseiten", text: "Klar strukturierte Auftritte, die überzeugen und aus Besuchern Anfragen machen." },
      { title: "Web-Applikationen & Portale", text: "Buchungssysteme, Kundenportale und interne Tools, genau auf Ihre Abläufe zugeschnitten." },
      { title: "E-Commerce & Webshops", text: "Produkte, Warenkorb, Zahlung mit TWINT und Karte sowie Bestellverwaltung aus einer Hand." },
      { title: "Progressive Web Apps (PWA)", text: "Webseiten, die sich wie Apps anfühlen: installierbar, schnell und auch offline nutzbar." },
      { title: "CMS: Inhalte selbst pflegen", text: "Texte, Bilder und News ändern Sie selbst, ganz ohne Programmierkenntnisse." },
      { title: "Performance & Barrierefreiheit", text: "Optimiert auf Core Web Vitals und zugänglich für alle Menschen." },
    ],
    benefits: [
      "Festpreis ohne versteckte Stunden",
      "Perfekt auf Smartphone, Tablet und Desktop",
      "Kurze Ladezeiten und eine solide SEO-Basis",
      "Datenschutzkonform nach revDSG und DSGVO",
    ],
    tools: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Vite", "PostgreSQL", "Stripe"],
    metaDescription:
      "Webentwicklung von hed-it aus Seengen (AG): massgeschneiderte Webseiten, Web-Apps und Webshops mit React und Next.js. Festpreise ab CHF 1’500.",
  },
  {
    slug: "cloud",
    number: "02",
    title: "Cloud & Hosting",
    heroTitle: "Ihre Infrastruktur.\n*Sorgenfrei betrieben.*",
    short: "Managed Hosting auf Hetzner, Microsoft 365 und E-Mail: eingerichtet, überwacht und gesichert.",
    intro:
      "Skalierbare Infrastruktur auf Servern in der Schweiz und in Deutschland. Wir richten ein, überwachen und halten Ihre Cloud am Laufen, damit Sie sich nicht darum kümmern müssen.",
    price: "ab CHF 189 / Jahr",
    tags: ["Hetzner", "Microsoft 365", "Backups", "Monitoring"],
    image: "serverRack",
    imageAlt: "Server-Rack mit sauber geführten Netzwerkkabeln",
    image2: "serverWalk",
    image2Alt: "Zwei Technikerinnen mit Laptop im Rechenzentrum",
    items: [
      { title: "Managed Hosting auf Hetzner", text: "ISO-zertifizierte Rechenzentren, Updates und Wartung inklusive." },
      { title: "Microsoft 365 Migration & Setup", text: "Postfächer, Teams und SharePoint nahtlos eingerichtet oder umgezogen." },
      { title: "SSL, Backups & Monitoring", text: "Automatische Zertifikate, tägliche Sicherungen und Überwachung rund um die Uhr." },
      { title: "Domain & E-Mail-Management", text: "Domains, DNS und E-Mail-Adressen, sauber verwaltet und dokumentiert." },
      { title: "Cloud-Migration", text: "Wir ziehen Ihre bestehende Infrastruktur ohne Ausfall in die Cloud um." },
      { title: "Deployment & Automatisierung", text: "Docker, CI/CD mit GitHub Actions und reproduzierbare Server-Setups." },
    ],
    benefits: [
      "Daten in ISO-zertifizierten Rechenzentren",
      "Ausfälle erkennen, bevor Ihre Kunden es tun",
      "Tägliche Backups mit schneller Wiederherstellung",
      "Ein Ansprechpartner für Server, Domain und E-Mail",
    ],
    tools: ["Hetzner Cloud", "Microsoft 365", "Docker", "Caddy", "Linux", "GitHub Actions", "PostgreSQL", "Let’s Encrypt"],
    metaDescription:
      "Cloud & Hosting von hed-it: Managed Hosting auf Hetzner, Microsoft 365 Migration, SSL, Backups und Monitoring. Ab CHF 189 pro Jahr.",
  },
  {
    slug: "seo",
    number: "03",
    title: "SEO & Sichtbarkeit",
    heroTitle: "Gefunden werden.\n*Von den Richtigen.*",
    short: "Technisches SEO, Inhalte und Core Web Vitals, damit Sie bei Google gefunden werden.",
    intro:
      "Was nützt die schönste Webseite, wenn niemand sie findet? Wir sorgen dafür, dass Sie bei Google sichtbar sind, technisch und inhaltlich, und zeigen Ihnen jeden Monat, was es bringt.",
    price: "ab CHF 800",
    tags: ["Technical SEO", "Keywords", "Core Web Vitals", "Local SEO"],
    image: "analytics",
    imageAlt: "Laptop mit geöffnetem Analytics-Dashboard",
    image2: "meetingDuo",
    image2Alt: "Zwei Frauen besprechen Ergebnisse an einem Laptop",
    items: [
      { title: "Technical SEO & On-Page", text: "Saubere Struktur, Meta-Daten, interne Verlinkung und schnelle Ladezeiten." },
      { title: "Keyword-Recherche & Strategie", text: "Wir finden heraus, wonach Ihre Kunden wirklich suchen." },
      { title: "Core Web Vitals", text: "Messbar schnellere Seiten, die Google und Besucher gleichermassen lieben." },
      { title: "Local SEO", text: "Sichtbar in Ihrer Region, inklusive Google-Unternehmensprofil." },
      { title: "Strukturierte Daten", text: "Schema.org und Sitemaps, damit Google Ihre Inhalte versteht." },
      { title: "Monatliche Reports", text: "Verständliche Auswertungen statt Fachchinesisch." },
    ],
    benefits: [
      "Mehr qualifizierte Anfragen über Google",
      "Messbare Resultate in klaren Reports",
      "Nachhaltige Rankings statt kurzfristiger Tricks",
      "Sichtbarkeit in Ihrer Region",
    ],
    tools: ["Google Search Console", "Google Analytics 4", "PageSpeed Insights", "Lighthouse", "Schema.org", "Google Business Profile"],
    metaDescription:
      "SEO & Sichtbarkeit von hed-it: Technical SEO, Keyword-Strategie, Core Web Vitals und Local SEO für Schweizer KMU. Ab CHF 800.",
  },
  {
    slug: "security",
    number: "04",
    title: "IT-Security",
    heroTitle: "Sicherheit,\n*bevor etwas passiert.*",
    short: "Audits, Zugriffsschutz, Monitoring und revDSG-Compliance: Wir schliessen Lücken, bevor sie jemand findet.",
    intro:
      "Cyberangriffe treffen auch KMU. Wir analysieren Ihre digitalen Werte, schliessen Lücken und richten Monitoring ein, bevor etwas passiert. Verständlich erklärt und pragmatisch umgesetzt.",
    price: "auf Anfrage",
    tags: ["Audits", "Firewall", "Monitoring", "revDSG"],
    image: "securityLaptop",
    imageAlt: "Person arbeitet an einem Laptop mit Sicherheits-Hinweis auf dem Bildschirm",
    image2: "network",
    image2Alt: "Netzwerk-Switch mit blauen Kabeln",
    items: [
      { title: "Security-Audits & Pentesting", text: "Wir prüfen Webseiten, Server und Konten auf Schwachstellen." },
      { title: "Firewall & Zugriffsschutz", text: "Nur wer darf, kommt rein: Firewalls, VPN und klare Berechtigungen." },
      { title: "24/7 Monitoring & Alerting", text: "Auffälligkeiten werden sofort erkannt und gemeldet." },
      { title: "Backup- & Notfallkonzept", text: "Damit Sie nach einem Vorfall schnell wieder arbeiten können." },
      { title: "Zwei-Faktor & Passwortrichtlinien", text: "Einfache Massnahmen mit grosser Wirkung für das ganze Team." },
      { title: "DSGVO / revDSG Compliance", text: "Datenschutz, der rechtlich und technisch sauber umgesetzt ist." },
    ],
    benefits: [
      "Lücken schliessen, bevor sie ausgenutzt werden",
      "Klare Prioritäten statt Panikmache",
      "Rechtssicher nach revDSG und DSGVO",
      "Ruhig schlafen dank Monitoring rund um die Uhr",
    ],
    tools: ["Microsoft Defender", "Entra ID", "MFA / 2FA", "WireGuard VPN", "Uptime-Monitoring", "Let’s Encrypt"],
    metaDescription:
      "IT-Security von hed-it: Security-Audits, Firewall, Zugriffsschutz, 24/7 Monitoring und revDSG-Compliance für KMU in der Schweiz.",
  },
  {
    slug: "support",
    number: "05",
    title: "IT-Beratung & Support",
    heroTitle: "Persönlich beraten.\n*Schnell geholfen.*",
    short: "IT-Strategie, Software-Auswahl, Schulungen und Support per Ticket, ohne Agentur-Overhead.",
    intro:
      "Persönliche IT-Beratung ohne Agentur-Overhead. Sie bekommen direkte Antworten, einen klaren Plan und jemanden, der auch nach dem Projekt erreichbar ist, mit einer Reaktionszeit von unter vier Stunden.",
    price: "ab CHF 150 / Std.",
    tags: ["Strategie", "Schulungen", "Tickets", "Wartung"],
    image: "consultation",
    imageAlt: "Beratungsgespräch an einem Tisch mit Laptop",
    image2: "headset",
    image2Alt: "Support-Mitarbeiter mit Headset am Computer",
    items: [
      { title: "IT-Strategie & Roadmap", text: "Wo stehen Sie, wohin wollen Sie und was ist der sinnvollste nächste Schritt?" },
      { title: "Software-Auswahl & Einführung", text: "Die richtige Lösung finden, einrichten und sauber einführen." },
      { title: "Mitarbeiterschulungen", text: "Verständliche Schulungen, damit Ihr Team sicher und effizient arbeitet." },
      { title: "Support per Ticket", text: "Anliegen im Kundenportal erfassen und den Status jederzeit verfolgen." },
      { title: "Remote & vor Ort", text: "Schnelle Hilfe per Fernwartung oder persönlich vor Ort im Aargau und Umgebung." },
      { title: "Wartungsverträge", text: "Planbare Kosten für Updates, Anpassungen und Monitoring." },
    ],
    benefits: [
      "Reaktionszeit unter 4 Stunden",
      "Ein fester Ansprechpartner",
      "Transparente Abrechnung ohne Überraschungen",
      "Hilfe, die auch nach dem Projekt bleibt",
    ],
    tools: ["Microsoft 365", "Teams", "SharePoint", "Kundenportal", "Fernwartung", "Dokumentation"],
    metaDescription:
      "IT-Beratung & Support von hed-it in Seengen (AG): IT-Strategie, Software-Einführung, Schulungen und Support per Ticket. Reaktionszeit unter 4 Stunden.",
  },
  {
    slug: "apps",
    number: "06",
    title: "Mobile & Apps",
    heroTitle: "Apps, die sich\n*nativ anfühlen.*",
    short: "Apps für iOS und Android mit React Native: eine Codebasis, zwei Plattformen.",
    intro:
      "Mobile first ist kein Trend mehr, sondern Standard. Wir entwickeln Apps für iOS und Android, die sich anfühlen wie native Anwendungen, und begleiten Sie bis in den App Store.",
    price: "ab CHF 8’000",
    tags: ["React Native", "iOS", "Android", "Push"],
    image: "mobileApp",
    imageAlt: "Hand hält ein Smartphone mit einer App, im Hintergrund ein Laptop",
    image2: "appDesign",
    image2Alt: "Smartphone mit App-Entwurf über einem Laptop",
    items: [
      { title: "React Native Cross-Platform", text: "Eine Codebasis für iOS und Android spart Zeit und Kosten." },
      { title: "App Store & Google Play", text: "Wir übernehmen Einreichung, Freigabe und Updates." },
      { title: "Push-Benachrichtigungen", text: "Ihre Kunden zur richtigen Zeit erreichen." },
      { title: "API-Integration & Backend", text: "Anbindung an Ihre bestehenden Systeme oder ein neues Backend." },
      { title: "Offline-Funktionen", text: "Die App funktioniert auch ohne Empfang zuverlässig." },
      { title: "Wartung & Weiterentwicklung", text: "Neue Funktionen und Updates für neue Betriebssystem-Versionen." },
    ],
    benefits: [
      "Eine Codebasis für iOS und Android",
      "Native Performance und Bedienung",
      "Begleitung bis in den App Store",
      "Erweiterbar, wenn Ihr Unternehmen wächst",
    ],
    tools: ["React Native", "Expo", "TypeScript", "Node.js", "REST APIs", "JWT Auth"],
    metaDescription:
      "App-Entwicklung von hed-it: Apps für iOS und Android mit React Native, inklusive Backend, Push-Benachrichtigungen und App-Store-Einreichung.",
  },
];

const flow: FlowItem[] = [
  { title: "Erstgespräch", text: "Kostenlos und unverbindlich: Ziele und Anforderungen klären.", image: "consultation", alt: "Beratungsgespräch an einem Tisch mit Laptop" },
  { title: "Konzept", text: "Struktur, Funktionen und ein klarer Festpreis.", image: "presenting", alt: "Präsentation eines Konzepts vor dem Team" },
  { title: "Design", text: "Ein Auftritt, der zu Ihrer Marke passt.", image: "productScreens", alt: "Monitor mit Entwürfen digitaler Produkte" },
  { title: "Entwicklung", text: "Sauberer Code mit regelmässigen Zwischenständen.", image: "devMonitors", alt: "Entwickler an mehreren Bildschirmen" },
  { title: "Infrastruktur", text: "Hosting, Backups und Monitoring, sicher eingerichtet.", image: "serverWalk", alt: "Technikerinnen mit Laptop im Rechenzentrum" },
  { title: "Launch", text: "Live auf allen Geräten, mit Dokumentation und Übergabe.", image: "laptopCode", alt: "Laptop mit Programmcode" },
  { title: "Seengen, Aargau", text: "Unsere Basis am Hallwilersee.", image: "hallwilLake", alt: "Bootshaus und Hafen am Hallwilersee" },
];

const why: IconItem[] = [
  { icon: "user", title: "Persönlicher Ansprechpartner", text: "Sie sprechen immer mit der Person, die Ihr Projekt umsetzt. Kein Weiterreichen, keine Callcenter." },
  { icon: "tag", title: "Festpreisgarantie", text: "Was in der Offerte steht, gilt. Keine versteckten Stunden, keine Nachforderungen." },
  { icon: "clock", title: "Reaktionszeit unter 4 Stunden", text: "Schnelle Hilfe, wenn es darauf ankommt, per Ticket, E-Mail oder Telefon." },
  { icon: "shield", title: "Schweizer Qualität", text: "Sorgfalt, Verlässlichkeit und Datenschutz nach Schweizer Standard." },
  { icon: "layers", title: "Alles aus einer Hand", text: "Webseite, Hosting, E-Mail und Support von einem Partner, perfekt aufeinander abgestimmt." },
  { icon: "headset", title: "Langzeit-Support inklusive", text: "Auch nach dem Launch sind wir für Sie da, mit Wartung und Kundenportal." },
];

const comparisonRows: { label: string; marks: Mark[] }[] = [
  { label: "Persönlicher Ansprechpartner", marks: ["yes", "partial", "no"] },
  { label: "Schweizer Qualitätsstandards", marks: ["yes", "partial", "no"] },
  { label: "Faire, transparente Preise", marks: ["yes", "no", "yes"] },
  { label: "100 % Individuallösung", marks: ["yes", "yes", "no"] },
  { label: "Reaktionszeit unter 4 Stunden", marks: ["yes", "no", "partial"] },
  { label: "Langzeit-Support inklusive", marks: ["yes", "partial", "no"] },
  { label: "Kein Agentur-Overhead", marks: ["yes", "no", "partial"] },
];

const references: Reference[] = [
  {
    slug: "vierkorken",
    client: "Vierkorken",
    title: "Exklusiver Online-Weinshop",
    text: "Individueller E-Commerce-Shop mit Fokus auf Premium-Weine, Loyalty Club, Events und automatisierter Lagerverwaltung.",
    industry: "Weinhandel",
    tags: ["Webdesign", "React", "E-Commerce", "Kundenkonto"],
    url: "https://vierkorken.ch/",
    image: "refVierkorken",
  },
  {
    slug: "metallwerk",
    client: "Metallwerk Swiss",
    title: "Moderne Metallbau-Präsenz",
    text: "Präsentation anspruchsvoller Metallbau-Projekte mit Fokus auf Design, Referenzen und technische Exzellenz.",
    industry: "Metallbau",
    tags: ["Webdesign", "Portfolio", "SEO"],
    url: "https://gygmor.github.io/Metallwerk/",
    image: "refMetallwerk",
  },
  {
    slug: "kaeserei",
    client: "Käserei Seetal",
    title: "Traditionelle Handwerkskunst",
    text: "Digitale Präsenz für eine traditionelle Schweizer Käserei, die regionale Produkte und den Online-Shop in Szene setzt.",
    industry: "Lebensmittel",
    tags: ["Webentwicklung", "Local SEO", "CMS"],
    url: "https://gygmor.github.io/kaeserei-seetal/",
    image: "refKaeserei",
  },
  {
    slug: "cleanflow",
    client: "Baumann Reinigungssysteme",
    title: "Professionelle Reinigungssysteme",
    text: "Moderne Webseite für einen Reinigungsbetrieb mit interaktivem Anfrageformular und klarer Leistungsübersicht.",
    industry: "Dienstleistung",
    tags: ["Frontend", "UX/UI", "Service-App"],
    url: "https://gygmor.github.io/clean-flow/",
    image: "refCleanflow",
  },
];

const testimonials: Testimonial[] = [
  {
    quote: "Joel hat unsere gesamte Webpräsenz von Grund auf neu aufgebaut. Die Seite läuft schnell, sieht professionell aus und unsere Kunden lieben sie.",
    name: "Vierkorken GmbH",
    role: "Gastronomie & Weinhandel",
    initials: "VK",
  },
  {
    quote: "Unkomplizierte Zusammenarbeit, schnelle Umsetzung und immer erreichbar. Unsere neue Webseite hat die Anfragen spürbar erhöht.",
    name: "Metallwerk Swiss",
    role: "Metallverarbeitung & Industrie",
    initials: "MS",
  },
  {
    quote: "Einfach top. Joel hat genau verstanden, was wir wollen, und es perfekt umgesetzt. Sehr empfehlenswert!",
    name: "Bäckerei Bamann",
    role: "Traditionelle Bäckerei",
    initials: "BB",
  },
];

const packages: Package[] = [
  {
    name: "Starter",
    price: "CHF 1’500",
    note: "Festpreis, einmalig",
    text: "Für Selbständige und kleine Unternehmen",
    features: ["Landing Page (1–3 Seiten)", "Responsives Design", "Kontaktformular", "SSL-Zertifikat", "Google-ready (Basis-SEO)"],
    cta: "Starter wählen",
  },
  {
    name: "Business",
    price: "CHF 3’500",
    note: "Festpreis, einmalig",
    text: "Für wachsende KMU mit mehr Ansprüchen",
    features: ["Firmenwebseite (5–15 Seiten)", "CMS: Inhalte selbst pflegen", "SEO Pro", "Hosting CHF 189 / Jahr", "Wartung Basic CHF 49 / Mt."],
    cta: "Business wählen",
    highlight: "Empfohlen",
  },
  {
    name: "Enterprise",
    price: "ab CHF 8’000",
    note: "Festpreis nach Konzept",
    text: "Für komplexe Projekte und Web-Applikationen",
    features: ["Web-App / Portal nach Mass", "API-Anbindung an Drittsysteme", "Custom Design & Animationen", "Dedizierter Support", "Reaktionszeit unter 4 Stunden"],
    cta: "Anfragen",
  },
];

const imprint: LegalSection[] = [
  {
    title: "Unternehmensangaben",
    paragraphs: [
      `${site.name}<br/>Inhaber: ${site.owner}<br/>${site.address.street ? `${site.address.street}<br/>` : ""}${site.address.zip} ${site.address.city}, Kanton ${site.address.cantonName}<br/>Schweiz`,
      `E-Mail: <a href="mailto:${site.email}">${site.email}</a>${site.phone ? `<br/>Telefon: <a href="tel:${site.phone.replace(/\s/g, "")}">${site.phone}</a>` : ""}<br/>Web: <a href="${site.url}">${site.domain}</a>`,
    ],
  },
  {
    title: "Verantwortlich für den Inhalt",
    paragraphs: [`${site.owner} (Inhaber)<br/>E-Mail: <a href="mailto:${site.email}">${site.email}</a>`],
  },
  {
    title: "Haftungsausschluss",
    paragraphs: [
      `${site.name} übernimmt keinerlei Gewähr für die Aktualität, Korrektheit, Vollständigkeit oder Qualität der bereitgestellten Informationen. Haftungsansprüche gegen ${site.name}, die sich auf Schäden materieller oder ideeller Art beziehen, welche durch die Nutzung oder Nichtnutzung der dargebotenen Informationen verursacht wurden, sind grundsätzlich ausgeschlossen.`,
      "Alle Angebote sind unverbindlich. Wir behalten uns ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.",
    ],
  },
  {
    title: "Externe Links",
    paragraphs: [
      "Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstösse überprüft; rechtswidrige Inhalte waren nicht erkennbar.",
    ],
  },
  {
    title: "Urheberrecht",
    paragraphs: [
      `Die durch ${site.name} erstellten Inhalte und Werke auf diesen Seiten unterliegen dem schweizerischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung ausserhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.`,
    ],
  },
  {
    title: "Bildnachweis",
    paragraphs: [
      'Fotos: <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a> (Unsplash-Lizenz). Referenz-Abbildungen: Screenshots der jeweiligen Kundenwebseiten.',
    ],
  },
  {
    title: "Anwendbares Recht und Gerichtsstand",
    paragraphs: [`Es gilt ausschliesslich schweizerisches Recht. Gerichtsstand ist ${site.address.city}, Kanton ${site.address.cantonName}, Schweiz.`],
  },
];

const privacy: LegalSection[] = [
  {
    title: "1. Verantwortliche Stelle",
    paragraphs: [
      `Verantwortlich für die Datenbearbeitung auf dieser Website ist:<br/>${site.name}, ${site.owner}, ${site.address.street ? `${site.address.street}, ` : ""}${site.address.zip} ${site.address.city}, Schweiz<br/>E-Mail: <a href="mailto:${site.email}">${site.email}</a>`,
      "Diese Datenschutzerklärung richtet sich nach dem Schweizer Bundesgesetz über den Datenschutz (revDSG) und, soweit anwendbar, nach der EU-Datenschutz-Grundverordnung (DSGVO).",
    ],
  },
  {
    title: "2. Grundsätze",
    paragraphs: [
      "Wir bearbeiten Personendaten nur im Rahmen des geltenden Rechts, so wenig wie möglich und nur so lange, wie es für den jeweiligen Zweck nötig ist. Wir verkaufen keine Personendaten.",
    ],
  },
  {
    title: "3. Besuch der Website (Server-Logfiles)",
    paragraphs: ["Beim Aufruf unserer Website speichert unser Hosting-Anbieter automatisch technische Informationen, die Ihr Browser übermittelt. Dazu gehören:"],
    list: ["IP-Adresse des anfragenden Geräts", "Datum und Uhrzeit des Zugriffs", "aufgerufene Seite bzw. Datei", "Browsertyp, Betriebssystem und Referrer-URL"],
  },
  {
    title: "",
    paragraphs: [
      "Diese Daten werden ausschliesslich benötigt, um die Website sicher und stabil zu betreiben. Sie werden nicht mit anderen Datenquellen zusammengeführt und nach einer kurzen Frist gelöscht.",
    ],
  },
  {
    title: "4. Kontaktaufnahme und Kalkulator",
    paragraphs: [
      "Wenn Sie uns per E-Mail, Telefon oder über das Kontaktformular kontaktieren, bearbeiten wir Ihre Angaben (z. B. Name, Firma, E-Mail-Adresse, Telefonnummer und Nachricht), um Ihre Anfrage zu beantworten und allenfalls eine Offerte zu erstellen. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.",
      "Die Konfiguration im Festpreis-Kalkulator wird nur lokal in Ihrem Browser gespeichert und erst übermittelt, wenn Sie aktiv ein Angebot anfordern.",
    ],
  },
  {
    title: "5. Kundenportal",
    paragraphs: [
      "Für die Nutzung des Kundenportals bearbeiten wir die Angaben Ihres Kundenkontos (Name, Firma, E-Mail-Adresse, Rechnungsadresse), Ihre Offerten, Verträge, Rechnungen und Support-Tickets sowie technische Anmeldedaten. Die Anmeldung erfolgt verschlüsselt; auf Wunsch schützen Sie Ihr Konto zusätzlich mit Zwei-Faktor-Authentifizierung.",
      "Online-Zahlungen von Rechnungen werden über Stripe (Stripe Payments Europe Ltd., Irland) abgewickelt. Ihre Zahlungsdaten werden direkt von Stripe bearbeitet und nicht auf unseren Servern gespeichert.",
    ],
  },
  {
    title: "6. Cookies und lokale Speicherung",
    paragraphs: [
      "Diese Website verwendet keine Tracking- oder Marketing-Cookies und keine Analyse-Tools. Sollte sich dies ändern, passen wir diese Datenschutzerklärung an und holen, wo nötig, Ihre Einwilligung ein.",
      "Ihre Wahl der Darstellung (Hell/Dunkel), die Kalkulator-Konfiguration sowie im Kundenportal Ihr Anmelde-Token werden ausschliesslich lokal in Ihrem Browser gespeichert (Local bzw. Session Storage).",
    ],
  },
  {
    title: "7. Externe Inhalte und Dienste",
    paragraphs: [
      "Einige Bilder werden über das Content-Delivery-Network von Unsplash (Unsplash Inc., USA) geladen. Dabei wird Ihre IP-Adresse an Unsplash übermittelt, damit die Bilder an Ihren Browser ausgeliefert werden können.",
      "Schriften werden lokal von unserem Server ausgeliefert. Es findet keine Verbindung zu Google Fonts statt.",
      "Wenn Sie auf den Link zu Google Maps klicken, verlassen Sie unsere Website. Es gelten dann die Datenschutzbestimmungen von Google.",
      "Website-Check: Wenn Sie diese Funktion nutzen, wird die von Ihnen eingegebene Web-Adresse an die Schnittstelle «PageSpeed Insights» von Google (Google LLC, USA) übermittelt, welche die Seite analysiert. Dabei wird auch Ihre IP-Adresse an Google übertragen.",
      "Terminbuchung: Ein Buchungskalender (z. B. Cal.com, Cal.com, Inc., USA) wird erst geladen, wenn Sie aktiv auf «Kalender laden» klicken. Ihre Angaben bei einer Buchung werden dann vom jeweiligen Anbieter bearbeitet.",
    ],
  },
  {
    title: "8. Datensicherheit",
    paragraphs: [
      "Wir treffen angemessene technische und organisatorische Massnahmen, um Ihre Daten vor Verlust, Missbrauch und unbefugtem Zugriff zu schützen. Die Übertragung der Website erfolgt verschlüsselt (HTTPS). Unsere Server stehen in ISO-zertifizierten Rechenzentren in der Schweiz und in Deutschland.",
    ],
  },
  {
    title: "9. Ihre Rechte",
    paragraphs: ["Sie haben im Rahmen des anwendbaren Datenschutzrechts insbesondere das Recht auf:"],
    list: [
      "Auskunft über die zu Ihrer Person bearbeiteten Daten",
      "Berichtigung unrichtiger Daten",
      "Löschung oder Einschränkung der Bearbeitung",
      "Herausgabe bzw. Übertragung Ihrer Daten",
      "Widerruf einer erteilten Einwilligung",
    ],
  },
  {
    title: "",
    paragraphs: [
      `Wenden Sie sich dazu an <a href="mailto:${site.email}">${site.email}</a>. Zudem haben Sie das Recht, sich beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) zu beschweren.`,
    ],
  },
  {
    title: "10. Änderungen",
    paragraphs: ["Wir können diese Datenschutzerklärung jederzeit anpassen. Es gilt die jeweils auf dieser Website veröffentlichte Fassung."],
  },
];

const agb: LegalSection[] = [
  {
    title: "1. Geltungsbereich und Vertragspartner",
    paragraphs: [
      `Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen<br/>${site.name}, ${site.owner}, ${site.address.street ? `${site.address.street}, ` : ""}${site.address.zip} ${site.address.city}, Kanton ${site.address.cantonName}, Schweiz, E-Mail: <a href="mailto:${site.email}">${site.email}</a><br/>und den Kunden (natürliche oder juristische Personen), die IT-Dienstleistungen, Webentwicklung, Cloud-Lösungen oder sonstige Leistungen von ${site.name} beziehen.`,
      `Abweichende, entgegenstehende oder ergänzende AGB des Kunden werden nicht Vertragsbestandteil, es sei denn, ${site.name} stimmt ihrer Geltung ausdrücklich schriftlich zu.`,
    ],
  },
  {
    title: "2. Leistungen",
    paragraphs: [`${site.name} erbringt IT-Dienstleistungen, insbesondere:`],
    list: [
      "Konzeption, Design und Entwicklung von Websites und Web-Applikationen",
      "Cloud-Migration und Infrastruktur-Setup (Hetzner, Microsoft 365)",
      "IT-Support, Wartung und Monitoring",
      "Beratungsleistungen im IT-Bereich",
      "Hosting und Betrieb von Web-Applikationen",
    ],
  },
  {
    title: "",
    paragraphs: [
      `Der genaue Leistungsumfang ergibt sich aus dem individuellen Angebot bzw. der Offerte. ${site.name} kann Teilleistungen an qualifizierte Subunternehmer delegieren, bleibt aber gegenüber dem Kunden verantwortlich.`,
    ],
  },
  {
    title: "3. Angebote und Vertragsabschluss",
    paragraphs: [
      `Offerten und Angebote von ${site.name} sind freibleibend und unverbindlich, sofern nicht ausdrücklich anders angegeben. Eine Offerte gilt für 30 Tage ab Ausstellungsdatum, sofern keine andere Frist angegeben ist.`,
      "Der Vertrag kommt zustande durch:",
    ],
    list: [
      `schriftliche oder elektronische Auftragsbestätigung durch ${site.name},`,
      "digitale Unterzeichnung der Offerte durch den Kunden (z. B. im Kundenportal) oder",
      `Aufnahme der Leistungserbringung durch ${site.name} nach Auftrag des Kunden.`,
    ],
  },
  {
    title: "4. Preise und Zahlungsbedingungen",
    paragraphs: [
      "Alle Preise verstehen sich in Schweizer Franken (CHF) zuzüglich der gesetzlichen Mehrwertsteuer, sofern nicht ausdrücklich als Bruttopreise ausgewiesen.",
      "Zahlungsfristen:",
    ],
    list: [
      "Rechnungen sind innert 30 Tagen ab Rechnungsdatum ohne Abzug zu begleichen.",
      `Bei Projekten über CHF 5’000 kann ${site.name} eine Anzahlung von bis zu 50 % verlangen.`,
      "Bei Zahlungsverzug werden Verzugszinsen von 5 % p. a. in Rechnung gestellt.",
    ],
  },
  {
    title: "",
    paragraphs: ["Einmalige Leistungen werden nach Abschluss, wiederkehrende Leistungen (Hosting, Wartung) monatlich oder jährlich im Voraus in Rechnung gestellt."],
  },
  {
    title: "5. Lieferung, Abnahme und Mängelrüge",
    paragraphs: [
      `Lieferzeitpunkte und -fristen gelten als verbindlich, wenn sie schriftlich als solche bezeichnet wurden. ${site.name} ist berechtigt, Teillieferungen vorzunehmen.`,
      "Nach Ablieferung hat der Kunde 10 Werktage Zeit, das Werk zu prüfen und allfällige Mängel schriftlich zu rügen. Offensichtliche Mängel, die bei sorgfältiger Prüfung erkennbar sind, müssen sofort, spätestens 5 Werktage nach Lieferung gerügt werden. Verspätete Rügen sind ausgeschlossen.",
      "Das Werk gilt als abgenommen, wenn der Kunde es produktiv nutzt oder die Rügefrist ungenutzt verstreicht.",
    ],
  },
  {
    title: "6. Mitwirkungspflichten des Kunden",
    paragraphs: [
      `Der Kunde stellt ${site.name} rechtzeitig alle benötigten Unterlagen, Zugangsdaten, Inhalte und Informationen zur Verfügung. Verzögerungen durch fehlende Mitwirkung des Kunden verlängern vereinbarte Fristen entsprechend; allfällige Mehrkosten gehen zu Lasten des Kunden.`,
    ],
  },
  {
    title: "7. Geistiges Eigentum und Nutzungsrechte",
    paragraphs: [
      `Mit vollständiger Bezahlung des vereinbarten Entgelts überträgt ${site.name} dem Kunden ein nicht exklusives, zeitlich unbefristetes Nutzungsrecht an den speziell für ihn erstellten Werken.`,
      `Folgendes verbleibt im Eigentum von ${site.name} oder Dritten:`,
    ],
    list: ["wiederverwendbare Code-Bibliotheken, Frameworks und Templates", "intern entwickelte Tools und Prozesse", "Open-Source-Komponenten (unterliegen eigenen Lizenzen)"],
  },
  {
    title: "",
    paragraphs: [
      `Der Kunde gewährleistet, dass von ihm bereitgestellte Inhalte (Texte, Bilder, Logos) frei von Rechten Dritter sind, und hält ${site.name} von diesbezüglichen Ansprüchen schadlos.`,
    ],
  },
  {
    title: "8. Gewährleistung",
    paragraphs: [
      `${site.name} gewährleistet, dass erbrachte Leistungen der vereinbarten Spezifikation entsprechen. Die Gewährleistungsfrist beträgt 12 Monate ab Abnahme. Nicht als Mängel gelten Beeinträchtigungen durch unsachgemässe Nutzung, Änderungen durch den Kunden oder durch Software Dritter verursachte Probleme.`,
      "Die Gewährleistung beschränkt sich auf Nachbesserung. Schlägt die Nachbesserung zweimal fehl, kann der Kunde Preisminderung oder Rücktritt verlangen.",
    ],
  },
  {
    title: "9. Haftungsbeschränkung",
    paragraphs: [
      `${site.name} haftet für direkte Schäden, die aus einer schuldhaften Verletzung wesentlicher Vertragspflichten entstehen, begrenzt auf den vertragstypisch vorhersehbaren Schaden und höchstens auf den Rechnungswert der jeweiligen Leistung.`,
      "Jegliche Haftung für die folgenden Schäden ist ausgeschlossen, soweit dies gesetzlich zulässig ist:",
    ],
    list: [
      "indirekte Schäden, Folgeschäden, entgangener Gewinn",
      "Datenverlust (der Kunde ist für regelmässige Backups verantwortlich, sofern kein Backup-Service vereinbart wurde)",
      "Schäden durch höhere Gewalt sowie Hackerangriffe trotz angemessener Sicherheitsmassnahmen",
      "Schäden durch fehlerhafte Drittprodukte oder Open-Source-Software",
    ],
  },
  {
    title: "",
    paragraphs: ["Die vorstehende Haftungsbeschränkung gilt nicht bei Vorsatz oder grober Fahrlässigkeit."],
  },
  {
    title: "10. Vertragsdauer und Kündigung",
    paragraphs: [
      "Projektverträge enden mit der Abnahme der vereinbarten Leistung.",
      "Dauerverträge (Hosting, Wartung, Support) laufen auf die vereinbarte Laufzeit und verlängern sich danach automatisch um die gleiche Dauer, sofern sie nicht mit einer Frist von 30 Tagen vor Ende der Laufzeit schriftlich gekündigt werden.",
      "Eine ausserordentliche Kündigung aus wichtigem Grund ist für beide Parteien jederzeit möglich. Als wichtiger Grund gelten insbesondere ein Zahlungsverzug von mehr als 60 Tagen, eine schwerwiegende Vertragsverletzung oder die Insolvenz einer Partei.",
    ],
  },
  {
    title: "11. Vertraulichkeit",
    paragraphs: [
      "Beide Parteien verpflichten sich, vertrauliche Informationen der jeweils anderen Partei, insbesondere Geschäftsgeheimnisse, technische Daten und Kundendaten, vertraulich zu behandeln und nicht an Dritte weiterzugeben. Diese Verpflichtung gilt über das Vertragsende hinaus.",
    ],
  },
  {
    title: "12. Datenschutz",
    paragraphs: [
      "Die Bearbeitung von Personendaten erfolgt gemäss unserer Datenschutzerklärung, dem schweizerischen Datenschutzgesetz (revDSG) sowie, soweit anwendbar, der DSGVO. Beide Parteien verpflichten sich zur Einhaltung der anwendbaren Datenschutzgesetze.",
    ],
  },
  {
    title: "13. Anwendbares Recht und Gerichtsstand",
    paragraphs: [
      "Diese AGB sowie alle zwischen den Parteien geschlossenen Verträge unterliegen ausschliesslich schweizerischem Recht unter Ausschluss der Bestimmungen des internationalen Privatrechts und des UN-Kaufrechts (CISG).",
      `Ausschliesslicher Gerichtsstand ist ${site.address.city}, Kanton ${site.address.cantonName}, Schweiz. ${site.name} ist berechtigt, den Kunden auch an dessen Wohnsitz oder Geschäftssitz zu belangen.`,
    ],
  },
  {
    title: "14. Salvatorische Klausel und Änderungen",
    paragraphs: [
      "Sollten einzelne Bestimmungen dieser AGB unwirksam oder undurchführbar sein oder werden, bleiben die übrigen Bestimmungen davon unberührt. An die Stelle der unwirksamen Bestimmung tritt eine wirksame Bestimmung, die dem wirtschaftlichen Zweck der unwirksamen Bestimmung am nächsten kommt.",
      `${site.name} behält sich das Recht vor, diese AGB jederzeit zu ändern. Änderungen werden dem Kunden mit einer Frist von 30 Tagen schriftlich oder per E-Mail mitgeteilt. Widerspricht der Kunde nicht innerhalb von 14 Tagen, gelten die geänderten AGB als angenommen.`,
    ],
  },
];

const de = {
  meta: {
    siteTitle: "hed-it – Webentwicklung, Cloud & IT-Support aus Seengen (AG)",
    siteDescription:
      "hed-it aus Seengen im Kanton Aargau: massgeschneiderte Webseiten und Web-Apps, Cloud & Hosting, SEO, IT-Security und persönlicher IT-Support. Festpreise, Schweizer Qualität.",
    servicesTitle: "Leistungen",
    servicesDescription:
      "Webentwicklung, Cloud & Hosting, SEO, IT-Security, IT-Beratung & Support sowie Mobile Apps: alle Leistungen und Festpreise von hed-it im Überblick.",
    referencesTitle: "Referenzen",
    referencesDescription: "Ausgewählte Projekte von hed-it: Webshops, Firmenwebseiten und Web-Apps für Schweizer Unternehmen.",
    aboutTitle: "Über uns",
    aboutDescription: "hed-it ist ein inhabergeführtes IT-Unternehmen aus Seengen im Kanton Aargau. Persönlich, lokal, schweizweit.",
    contactTitle: "Kontakt",
    contactDescription: "Kostenloses Erstgespräch mit hed-it in Seengen (AG): Erzählen Sie uns von Ihrem Projekt. Wir melden uns persönlich bei Ihnen.",
    imprintTitle: "Impressum",
    privacyTitle: "Datenschutz",
    agbTitle: "AGB",
    agbDescription: "Allgemeine Geschäftsbedingungen von hed-it.",
    estimatorTitle: "Festpreis-Kalkulator",
    estimatorDescription: "Konfigurieren Sie Ihr Webprojekt und sehen Sie den Festpreis live: Webseite, Webshop oder Web-App inklusive Hosting und Wartung.",
    checkTitle: "Website-Check",
    checkDescription: "Kostenloser Website-Check: Ladezeit, Mobile-Tauglichkeit, SEO und Barrierefreiheit Ihrer Website in Sekunden prüfen.",
  },
  nav: {
    home: "Start",
    services: "Leistungen",
    references: "Referenzen",
    about: "Über uns",
    contact: "Kontakt",
    cta: "Projekt starten",
    login: "Login",
    portal: "Kundenportal",
    menu: "Menü",
    close: "Schliessen",
    language: "Sprache",
    switchTo: "English",
    skip: "Zum Inhalt springen",
    homeLabel: "hed-it – zur Startseite",
    servicesOverview: "Alle Leistungen ansehen",
    reachUs: "Schreiben Sie uns",
    estimator: "Kalkulator",
    check: "Website-Check",
  },
  theme: { label: "Darstellung", light: "Hell", dark: "Dunkel", system: "Auto" },
  brand: {
    slogan: "Innovative IT Solutions",
    label: "Unser Zeichen",
    title: "Ein Pfeil.\n*Ein Ziel.*",
    text: "Unser Zeichen ist ein Pfeil aus Leiterbahnen. Er steht für das, was wir tun: Technik und Erfahrung bündeln und Sie auf direktem Weg ans Ziel bringen.",
    parts: [
      { title: "Erfahrung", text: "Die Befiederung gibt Richtung und Stabilität: über fünf Jahre Praxis in Web und IT." },
      { title: "Technik", text: "Leiterbahnen mit Knotenpunkten: moderne Technologien, sauber verbunden." },
      { title: "Fokus", text: "Der Schaft hält Kurs: klare Pläne statt Umwege." },
      { title: "Ihr Ziel", text: "Die Spitze zeigt nach vorne: Lösungen, die wirklich funktionieren." },
    ] as TitledText[],
  },
  common: {
    learnMore: "Mehr erfahren",
    allServices: "Alle Leistungen",
    contactUs: "Kontakt aufnehmen",
    backHome: "Zur Startseite",
    scroll: "Scrollen",
    of: "von",
    view: "Ansehen",
    visit: "Besuchen",
    available: "Aktuell verfügbar für neue Projekte",
  },
  home: {
    hero: {
      meta: ["IT-Partner für KMU", "Seengen, Kanton Aargau"],
      title: "IT, die einfach\n*funktioniert.*",
      srTitle: "hed-it – Webentwicklung, Cloud und IT-Support aus Seengen: ",
      text: "Herausragende Webentwicklung, skalierbare Cloud-Lösungen und erstklassiger Support. Wir begleiten Sie von der ersten Idee bis zum stabilen Betrieb, persönlich und zum Festpreis.",
      primary: "Projekt kalkulieren",
      secondary: "Unsere Leistungen",
      imageAlt: "Zwei Entwickler arbeiten konzentriert an Computern in einem hellen Büro",
      cards: {
        monitorTitle: "Monitoring",
        monitorStatus: "Alle Systeme online",
        monitorMetric: "Verfügbarkeit der letzten 90 Tage",
        ticketTitle: "Ticket #1048 gelöst",
        ticketText: "Kundenportal · vor 12 Minuten",
      },
    },
    marquee: ["React", "TypeScript", "Next.js", "Node.js", "Docker", "Hetzner Cloud", "Microsoft 365", "PostgreSQL", "Tailwind", "GitHub Actions", "Linux", "Stripe"],
    intro: {
      label: "Hinter den Kulissen",
      text: "Als inhabergeführtes Unternehmen stehen wir mit unserem Namen für die Qualität jedes Projekts. IT ist für uns kein Kostenfaktor, sondern Ihr Wettbewerbsvorteil.",
      link: "Mehr über uns",
    },
    services: {
      label: "Leistungen",
      title: "Alles aus einer Hand.\n*Von der Idee bis zum Betrieb.*",
      text: "Wir kombinieren strategisches Denken mit technischer Exzellenz, um Lösungen zu schaffen, die wirklich funktionieren.",
    },
    flow: {
      label: "Einblicke",
      title: "Wie ein Projekt\n*entsteht.*",
      text: "Transparent, strukturiert und immer im Dialog mit Ihnen. Sieben Stationen, vom Erstgespräch bis zum stabilen Betrieb.",
      endTitle: "Ihr Projekt ist das nächste.",
      endButton: "Projekt starten",
      items: flow,
    },
    showcase: {
      label: "Live-Showcase",
      title: "Was wir\n*für Sie bauen.*",
      steps: [
        { title: "Webseiten, die performen.", text: "Schnell, perfekt auf dem Smartphone und gestaltet für Ihre Marke, damit aus Besuchern Kunden werden." },
        { title: "Webshops, die verkaufen.", text: "Produkte, Warenkorb und Zahlung mit TWINT oder Karte: ein Einkaufserlebnis ohne Reibung." },
        { title: "Cloud, die einfach läuft.", text: "Hosting, Backups und Monitoring rund um die Uhr. Ausfälle erkennen wir, bevor Ihre Kunden es tun." },
        { title: "Support, der antwortet.", text: "Anliegen im Kundenportal erfassen und den Status live verfolgen, mit Antwort in unter vier Stunden." },
      ] as TitledText[],
    },
    references: {
      label: "Referenzen",
      title: "Echte Projekte.\n*Echte Ergebnisse.*",
      text: "Eine Auswahl unserer neuesten Arbeiten für Unternehmen aus der ganzen Schweiz.",
      all: "Alle Referenzen",
    },
    tools: {
      label: "Gratis-Tools",
      title: "Probieren Sie es\n*gleich selbst aus.*",
      text: "Zwei Werkzeuge, die Ihnen in wenigen Sekunden Klarheit verschaffen. Kostenlos und unverbindlich.",
      estimatorTitle: "Festpreis-Kalkulator",
      estimatorText: "Konfigurieren Sie Ihr Projekt und sehen Sie den Preis live. Keine versteckten Kosten.",
      estimatorButton: "Jetzt kalkulieren",
      checkTitle: "Website-Check",
      checkText: "Wie schnell und gut auffindbar ist Ihre Website? Finden Sie es sofort heraus.",
      checkButton: "Website prüfen",
      chips: ["Landing Page", "Webseite", "Webshop", "Hosting", "Wartung"],
    },
  },
  process: {
    label: "Ablauf",
    aside: "4 Schritte",
    title: "So arbeiten wir.\n*Transparent.*",
    text: "Transparent, strukturiert und immer im Dialog mit Ihnen. Sie wissen jederzeit, wo Ihr Projekt steht.",
    steps: [
      { title: "Beratung", text: "Kostenloses Erstgespräch: Wir analysieren Ihre Anforderungen und Ziele, ohne Druck." },
      { title: "Konzept & Offerte", text: "Detaillierter Projektplan mit klaren Meilensteinen und transparentem Festpreis." },
      { title: "Entwicklung", text: "Agile Umsetzung mit regelmässigen Updates: Sie sehen den Fortschritt in Echtzeit." },
      { title: "Launch & Support", text: "Professionelles Deployment, Übergabe mit Dokumentation und langfristige Betreuung." },
    ] as TitledText[],
  },
  why: {
    label: "Warum hed-it",
    aside: "Was Sie erwarten können",
    title: "Worauf Sie sich\n*verlassen können.*",
    text: "Warum immer mehr Schweizer KMU auf hed-it setzen.",
    items: why,
    stats: [
      { value: 25, suffix: "+", label: "Projekte abgeschlossen" },
      { value: 100, suffix: "%", label: "Kundenzufriedenheit" },
      { value: 24, suffix: "/7", label: "Support & Monitoring" },
      { value: 5, suffix: "+", label: "Jahre Erfahrung" },
    ],
  },
  comparison: {
    label: "Vergleich",
    title: "hed-it im\n*direkten Vergleich.*",
    text: "Warum immer mehr Schweizer KMU auf hed-it setzen.",
    feature: "Merkmal",
    columns: ["hed-it", "Grosse Agentur", "Freelancer-Plattform"],
    rows: comparisonRows,
    legend: { yes: "Erfüllt", partial: "Je nach Anbieter", no: "Nicht erfüllt" } as Record<Mark, string>,
  },
  testimonials: {
    label: "Kundenstimmen",
    title: "Was unsere\n*Kunden sagen.*",
    text: "Echte Projekte, echte Ergebnisse, von Unternehmen aus der ganzen Schweiz.",
    items: testimonials,
  },
  pricing: {
    label: "Preispakete",
    title: "Transparent. Festpreis.\n*Klar.*",
    text: "Alle Preise sind Festpreise: keine versteckten Stunden, keine Nachforderungen.",
    packages,
    footnote: "Alle Preise in CHF. Nicht MWST-pflichtig. Individuelle Konfiguration im Kalkulator.",
  },
  cta: {
    label: "Kontakt",
    title: "Bereit für\n*Ihr Projekt?*",
    text: "Kostenloses Erstgespräch: unverbindlich, direkt und ohne Agentur-Overhead.",
    button: "Kontakt aufnehmen",
    secondary: "Jetzt kalkulieren",
    or: "Oder schreiben Sie an",
  },
  faq: {
    label: "FAQ",
    aside: "FAQ",
    title: "Häufige\n*Fragen.*",
    text: "Alles, was Sie wissen müssen, ehrlich und direkt.",
    items: [
      {
        title: "Was kostet eine professionelle Webseite?",
        text: "Das hängt vom Umfang ab: Eine Landing Page startet bei CHF 1’500, eine Firmenwebseite bei CHF 3’500 und Web-Applikationen ab CHF 8’000. Mit unserem Kalkulator sehen Sie den Festpreis sofort. Alle Preise sind Festpreise, ohne versteckte Kosten.",
      },
      {
        title: "Wie lange dauert ein Webprojekt?",
        text: "Eine einfache Webseite ist in 2–3 Wochen fertig. Grössere Projekte mit individuellen Funktionen dauern typischerweise 4–8 Wochen. Nach dem Erstgespräch erhalten Sie einen detaillierten Zeitplan.",
      },
      {
        title: "Bieten Sie Hosting an?",
        text: "Ja. Wir hosten auf Hetzner Cloud in ISO-zertifizierten Rechenzentren (DSGVO-konform). Managed Hosting inklusive SSL, Backups, Monitoring, CH-Domain und E-Mail-Adressen kostet CHF 189 pro Jahr.",
      },
      {
        title: "Was passiert nach dem Launch?",
        text: "Wir übergeben alles mit Dokumentation und Zugangsdaten. Danach bieten wir Wartungsverträge und Support-Tickets über das Kundenportal und sind jederzeit für Änderungen da.",
      },
      {
        title: "Kann ich meine Webseite danach selbst bearbeiten?",
        text: "Auf Wunsch integrieren wir ein CMS. Damit ändern Sie Texte, Bilder und Inhalte selbst, ganz ohne Programmierkenntnisse. Wir schulen Sie in der Nutzung.",
      },
      {
        title: "Arbeiten Sie auch für kleine Unternehmen und Start-ups?",
        text: "Absolut. Viele unserer Kunden sind KMU, Einzelunternehmen und Start-ups. Vereine erhalten 25 %, Privatpersonen 50 % Rabatt. Sie zahlen genau für das, was Sie brauchen.",
      },
    ] as TitledText[],
  },
  services: {
    page: {
      eyebrow: "Alles aus einer Hand",
      title: "Unsere\n*Dienstleistungen.*",
      text: "Von der ersten Idee bis zum laufenden Betrieb: digitale Exzellenz für Schweizer Unternehmen.",
      combineLabel: "Zusammenspiel",
      combineTitle: "Stärker\n*im Zusammenspiel.*",
      combineText:
        "Jede Leistung wirkt für sich. Richtig stark wird es, wenn alles ineinandergreift: Die Webseite läuft auf unserer Cloud, wird bei Google gefunden, ist abgesichert und Sie haben einen Ansprechpartner für alles.",
      combineSteps: ["Webseite", "Cloud", "Sichtbarkeit", "Support"],
      price: "Preis",
    },
    detail: {
      eyebrow: "Leistung",
      included: "Leistungen im Detail",
      includedTitle: "Was wir für Sie\n*umsetzen.*",
      benefits: "Ihr Nutzen",
      benefitsTitle: "Was Sie\n*davon haben.*",
      tools: "Technologien & Plattformen",
      others: "Weitere Leistungen",
      back: "Alle Leistungen",
      price: "Preis",
      calculate: "Kalkulieren",
    },
    list: services,
  },
  references: {
    page: {
      eyebrow: "Portfolio",
      title: "Unsere\n*Referenzen.*",
      text: "Wir verwandeln Visionen in digitale Realität. Entdecken Sie eine Auswahl unserer neuesten Projekte.",
    },
    client: "Kunde",
    visit: "Webseite besuchen",
    list: references,
  },
  about: {
    hero: {
      eyebrow: "Über uns",
      title: "Inhabergeführt.\n*Persönlich.*",
      text: "hed-it ist ein IT-Unternehmen aus Seengen im Kanton Aargau. Wir begleiten Unternehmen, Vereine und Privatpersonen von der ersten Idee bis zum stabilen Betrieb: persönlich, lokal und schweizweit.",
      imageAlt: "Team arbeitet gemeinsam an einem Computer in einem hellen Büro",
    },
    story: {
      label: "Hinter den Kulissen",
      title: "Echte Expertise\n*ist persönlich.*",
      paragraphs: [
        "Als inhabergeführtes Unternehmen stehe ich mit meinem Namen für die Qualität jedes Projekts. Wir verstehen IT nicht als reinen Kostenfaktor, sondern als strategischen Wettbewerbsvorteil.",
        "Statt Agentur-Overhead bekommen Sie direkte Antworten, einen klaren Plan und einen festen Ansprechpartner, der auch nach dem Projekt erreichbar ist. Persönliche Betreuung auf Augenhöhe ist bei uns Standard.",
      ],
      quote: "IT ist kein Kostenfaktor. Sie ist Ihr Wettbewerbsvorteil.",
      quoteBy: "Inhaber",
      badges: ["Zertifizierte Partner von Hetzner & Microsoft", "100 % Individualität statt Standardlösungen"],
    },
    values: {
      label: "Werte",
      title: "Vier\n*Grundsätze.*",
      items: [
        { title: "Persönlich", text: "Ein fester Ansprechpartner, der Ihr Unternehmen kennt und mitdenkt." },
        { title: "Qualität", text: "Sauberer Code, durchdachte Infrastruktur und Sorgfalt bis ins Detail." },
        { title: "Transparenz", text: "Festpreise, klare Pläne und ehrliche Empfehlungen, auch wenn sie unbequem sind." },
        { title: "Verlässlichkeit", text: "Reaktionszeit unter vier Stunden und Support, der bleibt." },
      ] as TitledText[],
    },
    facts: {
      label: "Auf einen Blick",
      items: [
        { key: "Inhaber", value: site.owner },
        { key: "Sitz", value: "Seengen, Kanton Aargau" },
        { key: "Erfahrung", value: "5+ Jahre" },
        { key: "Reaktionszeit", value: "< 4 Stunden" },
      ],
    },
    location: {
      label: "Standort",
      title: "Zuhause in Seengen.\n*Für Sie in der ganzen Schweiz.*",
      text: "Unsere Basis liegt in Seengen am Hallwilersee im Kanton Aargau, zwischen Aarau, Zürich und Luzern. Wir treffen Sie gerne persönlich oder per Video-Call.",
      button: "Route planen",
      imageAlt: "Bootshaus und Hafen am Hallwilersee",
    },
  },
  contact: {
    booking: {
      title: "Lieber direkt einen Termin?",
      text: "Buchen Sie ein kostenloses Erstgespräch von 30 Minuten, per Video-Call oder persönlich in Seengen.",
      load: "Kalender laden",
      consent: "Beim Laden wird ein externer Buchungskalender eingebunden.",
      mail: "Termin per E-Mail vorschlagen",
      mailSubject: "Terminanfrage Erstgespräch",
    },
    hero: {
      eyebrow: "Kontakt",
      title: "Kontaktieren\n*Sie uns.*",
      text: "Wir freuen uns darauf, von Ihrem Projekt zu hören. Ob erste Idee oder konkretes Vorhaben: Wir melden uns persönlich bei Ihnen.",
    },
    info: {
      email: "E-Mail",
      phone: "Telefon",
      address: "Standort",
      map: "In Google Maps öffnen",
      portal: "Bestehende Kunden",
      portalText: "Support-Tickets im Kundenportal erfassen",
      nextTitle: "So geht es weiter",
      next: [
        "Wir lesen Ihre Nachricht und melden uns innerhalb von 24 Stunden persönlich bei Ihnen.",
        "Im kostenlosen Erstgespräch klären wir Ziele und Anforderungen.",
        "Sie erhalten eine transparente Offerte mit verbindlichem Festpreis.",
      ],
    },
    form: {
      title: "Schreiben Sie uns",
      name: "Name",
      company: "Firma",
      email: "E-Mail",
      phone: "Telefon",
      optional: "optional",
      interests: "Wofür interessieren Sie sich?",
      interestOptions: ["Webseite", "Webshop", "Web-App", "Cloud & Hosting", "SEO", "IT-Security", "IT-Support", "Mobile App", "Etwas anderes"],
      budget: "Budgetrahmen",
      budgetOptions: ["Noch offen", "bis CHF 3’000", "CHF 3’000 – 8’000", "CHF 8’000 – 20’000", "über CHF 20’000"],
      message: "Ihre Nachricht",
      messagePlaceholder: "Worum geht es? Was möchten Sie erreichen?",
      privacyBefore: "Ich habe die",
      privacyLink: "Datenschutzerklärung",
      privacyAfter: "gelesen und bin mit der Bearbeitung meiner Angaben einverstanden.",
      submit: "Nachricht senden",
      sending: "Wird gesendet …",
      successTitle: "Vielen Dank!",
      successText: "Ihre Anfrage ist bei uns angekommen. Wir melden uns innerhalb von 24 Stunden bei Ihnen.",
      mailtoTitle: "Fast geschafft!",
      mailtoText: "Ihr E-Mail-Programm wurde mit Ihrer Anfrage geöffnet. Bitte senden Sie die vorbereitete Nachricht noch ab.",
      again: "Neue Anfrage",
      mailSubject: "Projektanfrage über hed-it.ch",
      errors: {
        required: "Bitte füllen Sie dieses Feld aus.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        privacy: "Bitte bestätigen Sie die Datenschutzerklärung.",
        send: "Leider ist etwas schiefgelaufen. Bitte schreiben Sie uns direkt an",
      },
    },
  },
  legal: {
    imprint: { eyebrow: "Rechtliches", title: "Impressum", updated: "Angaben gemäss Art. 3 Abs. 1 lit. s UWG · Stand: Dezember 2026", sections: imprint },
    privacy: { eyebrow: "Rechtliches", title: "Datenschutz­erklärung", updated: "Stand: Dezember 2026", sections: privacy },
    agb: { eyebrow: "Rechtliches", title: "Allgemeine Geschäfts­bedingungen", updated: "Gültig ab 1. Januar 2025 · Stand: Dezember 2026 · Schweizer Recht", sections: agb },
  },
  estimator: {
    eyebrow: "Kostenlos & unverbindlich",
    title: "Ihr Festpreis-\n*Kalkulator.*",
    text: "Konfigurieren Sie Ihr Projekt, der Preis wird live berechnet. Keine versteckten Kosten, mit Festpreisgarantie.",
    sections: {
      client: "Sind Sie …",
      site: "Welche Art von Webseite?",
      languages: "Wie viele Sprachen?",
      extras: "Zusatzleistungen",
      hosting: "Hosting",
      care: "Wartung",
    },
    clients: {
      company: { title: "Unternehmen / KMU", text: "Firma, Einzelunternehmen, GmbH, AG usw." },
      association: { title: "Verein / Organisation", text: "Verein, Stiftung, Genossenschaft, NGO." },
      private: { title: "Privatperson", text: "Persönliches Projekt, Portfolio, Blog." },
    },
    standard: "Standard",
    sites: {
      landing: { title: "Landing Page", text: "1–3 Seiten · Fokus auf eine Aktion (Termin, Anfrage, Verkauf)." },
      business: { title: "Firmenwebseite", text: "5–15 Seiten · Über uns, Leistungen, Referenzen, Kontakt usw." },
      webapp: { title: "Web-Applikation", text: "Massgeschneidert: Portal, Buchung, internes Tool usw." },
      shop: { title: "E-Commerce / Webshop", text: "Inklusive Produkte, Warenkorb, Zahlung und Bestellverwaltung." },
    },
    languagesHint: "Erste Sprache inklusive · jede weitere + {price}",
    languageOne: "Sprache",
    languageMany: "Sprachen",
    fewer: "Eine Sprache weniger",
    more: "Eine Sprache mehr",
    extrasHint: "Mehrfachauswahl möglich",
    extras: {
      logo: { title: "Logo-Design", text: "Professionelles Logo inklusive verschiedener Formate." },
      texts: { title: "Professionelle Texte", text: "Packende, zielgruppengerechte Texterstellung." },
      photos: { title: "Professionelle Fotos", text: "Fotoshooting vor Ort inklusive Bildbearbeitung." },
      drone: { title: "Drohnenaufnahmen", text: "Beeindruckende Luftaufnahmen (Foto/Video)." },
      cms: { title: "CMS: Inhalte selbst pflegen", text: "Sie ändern Texte, Bilder und News selbst." },
      animations: { title: "Custom-Animationen", text: "Bewegtbild, Scroll-Effekte, individuelle Hover-Zustände." },
      seo: { title: "SEO Pro: sichtbar bei Google", text: "Keyword-Recherche, On-Page-SEO, Schema.org, Sitemap." },
      api: { title: "API-Anbindung an Drittsystem", text: "CRM, Buchhaltung, Newsletter-Tool usw." },
      cookies: { title: "Cookie-Banner & revDSG/DSGVO", text: "Konformes Consent-Tool inklusive Datenschutzerklärung." },
      legal: { title: "Impressum & Datenschutz", text: "Rechtssichere Erstellung der Rechtstexte (Schweiz & EU)." },
    },
    hosting: {
      none: { title: "Kein Hosting", text: "Sie hosten selbst." },
      hosting: { title: "Hosting", text: "Inklusive Node.js, Backup, SSL, CH-Domain und E-Mail-Adressen." },
    },
    care: {
      none: { title: "Kein Wartungsvertrag", text: "Updates auf Anfrage." },
      basic: { title: "Basic", text: "Kleine Anpassungen (15 Min./Mt.), Verfügbarkeits-Monitoring." },
      pro: { title: "Pro", text: "Anpassungen (2 Std./Mt.), Performance- und Verfügbarkeits-Monitoring, Reaktionszeit 4 Std." },
    },
    perYear: "/ Jahr",
    perMonth: "/ Mt.",
    from: "ab",
    resultLabel: "Ihr Festpreis",
    lines: { base: "Grundpaket", languages: "Zusätzliche Sprachen", discount: "Rabatt", hosting: "Hosting", care: "Wartung" },
    duration: "Umsetzung",
    weeks: "Wochen",
    send: "Festpreis-Angebot anfordern",
    pdf: "Als PDF speichern",
    call: "Lieber telefonieren?",
    guaranteeTitle: "Festpreisgarantie:",
    guarantee: "Was hier steht, gilt. Keine versteckten Stunden, keine Nachforderungen. Das Erstgespräch ist immer kostenlos.",
    note: "Alle Preise in CHF. Nicht MWST-pflichtig.",
    showSummary: "Details",
    prefillIntro: "Konfiguration aus dem Festpreis-Kalkulator:",
    pdfTitle: "Ihre Festpreis-Konfiguration",
    pdfDate: "Erstellt am",
  },
  check: {
    eyebrow: "Website-Check",
    title: "Wie gut ist\n*Ihre Website?*",
    text: "Geben Sie Ihre Web-Adresse ein. Wir messen Ladezeit, Mobile-Tauglichkeit, SEO und Barrierefreiheit mit den Werkzeugen von Google.",
    placeholder: "ihre-firma.ch",
    button: "Jetzt prüfen",
    mobile: "Smartphone",
    desktop: "Desktop",
    loading: ["Seite wird aufgerufen …", "Ladezeit wird gemessen …", "SEO wird geprüft …", "Barrierefreiheit wird analysiert …", "Ergebnis wird erstellt …"],
    duration: "Das dauert meist 15 bis 30 Sekunden.",
    categories: { performance: "Ladezeit", seo: "SEO", accessibility: "Barrierefreiheit", "best-practices": "Technik" },
    metrics: "Messwerte",
    metricNames: { lcp: "Grösster Inhalt sichtbar", fcp: "Erster Inhalt sichtbar", cls: "Layout-Stabilität", tbt: "Blockierzeit" },
    good: "Sehr gut",
    ok: "Ausbaufähig",
    bad: "Kritisch",
    verdictGood: "Starke Basis. Mit gezieltem Feinschliff holen wir noch mehr heraus.",
    verdictOk: "Hier steckt Potenzial: Mit einigen Optimierungen wird Ihre Website spürbar schneller und besser gefunden.",
    verdictBad: "Ihre Website verschenkt Kunden. Wir zeigen Ihnen gerne, wie sich das schnell ändern lässt.",
    cta: "Ergebnis mit uns besprechen",
    again: "Andere Website prüfen",
    errorInvalid: "Bitte geben Sie eine gültige Web-Adresse ein.",
    errorFetch: "Die Prüfung ist gerade nicht möglich (z. B. zu viele Anfragen oder Website nicht erreichbar). Bitte versuchen Sie es in einer Minute erneut.",
    privacy: "Die eingegebene Adresse wird zur Analyse an Google PageSpeed Insights übermittelt.",
    prefillIntro: "Ergebnis aus dem Website-Check für",
  },
  footer: {
    ctaTitle: "Bereit für Ihr Projekt?",
    tagline: "Spezialisiert auf High-End-Webentwicklung, Cloud-Migrationen und moderne Infrastruktur in der Schweiz.",
    services: "Leistungen",
    company: "Unternehmen",
    contact: "Kontakt",
    legal: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    agb: "AGB",
    portal: "Kundenportal",
    rights: "Alle Rechte vorbehalten.",
    localTime: "Ortszeit Seengen",
    country: "Schweiz",
  },
  notFound: {
    title: "Seite\n*nicht gefunden.*",
    text: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    button: "Zur Startseite",
  },
};

export type Dictionary = typeof de;
export default de;
