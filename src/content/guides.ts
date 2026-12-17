import type { Locale } from "@/lib/i18n";
import type { PhotoKey } from "@/lib/images";
import type { ServiceSlug } from "./types";

/**
 * Ratgeber-Artikel (nur Deutsch – Zielgruppe Schweizer KMU).
 * Jeder Artikel beantwortet eine Frage, die Kundinnen und Kunden vor dem Kauf googeln.
 */
export type GuideBlock = {
  h2: string;
  p?: string[];
  list?: string[];
  steps?: { title: string; text: string }[];
  table?: { head: string[]; rows: string[][]; note?: string };
  tip?: string;
};

export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  published: string;
  modified: string;
  readMinutes: number;
  image: PhotoKey;
  imageAlt: string;
  intro: string;
  blocks: GuideBlock[];
  cta: { title: string; text: string; button: string; href: "estimator" | "contact" | "website-check" | "services/seo" };
  service: ServiceSlug;
};

export const guides: Guide[] = [
  {
    slug: "was-kostet-eine-webseite",
    title: "Was kostet eine Webseite in der Schweiz?",
    seoTitle: "Was kostet eine Webseite in der Schweiz? Preise 2026",
    description:
      "Webseite erstellen lassen: Was kostet eine Landing Page, Firmenwebseite oder ein Webshop in der Schweiz? Konkrete CHF-Preise, laufende Kosten und Rechenbeispiel.",
    eyebrow: "Webseite Kosten · Preise 2026",
    published: "2026-12-17",
    modified: "2026-12-17",
    readMinutes: 7,
    image: "webDesk",
    imageAlt: "Heller Arbeitsplatz mit Laptop und Monitor, auf dem eine Webseite gestaltet wird",
    intro:
      "«Was kostet eine Webseite?» ist die häufigste Frage, die uns KMU stellen – und die Antwort lautet leider oft «kommt darauf an». Das stimmt zwar, hilft aber niemandem. Darum zeigen wir hier konkrete Preise in Schweizer Franken, erklären, was den Preis treibt, und rechnen ein typisches Beispiel durch.",
    blocks: [
      {
        h2: "Kurz beantwortet: Preise im Überblick",
        p: ["Die wichtigste Grösse ist der Umfang. Eine einfache Seite mit einem klaren Ziel kostet deutlich weniger als ein mehrsprachiger Auftritt mit Shop. Unsere Festpreise als Orientierung:"],
        table: {
          head: ["Art der Webseite", "Umfang", "Festpreis", "Umsetzung"],
          rows: [
            ["Landing Page", "1–3 Seiten, ein Ziel (z. B. Anfrage)", "CHF 1’500", "2–3 Wochen"],
            ["Firmenwebseite", "5–15 Seiten (Leistungen, Team, Kontakt …)", "CHF 3’500", "3–5 Wochen"],
            ["Web-Applikation", "Portal, Buchung, internes Tool", "ab CHF 8’000", "6–10 Wochen"],
            ["Webshop", "Produkte, Warenkorb, Zahlung, Bestellungen", "CHF 12’000", "6–10 Wochen"],
          ],
          note: "Preise von hed-it, Stand 2026. Festpreise, nicht MWST-pflichtig. Vereine erhalten 25 %, Privatpersonen 50 % Rabatt.",
        },
        tip: "Grosse Agenturen verlangen für eine KMU-Webseite oft deutlich mehr, weil Projektleitung, Konzeption und Abstimmungsrunden mitbezahlt werden. Bei einem kleinen Team mit direktem Draht zum Entwickler fällt dieser Overhead weg.",
      },
      {
        h2: "Was den Preis einer Webseite bestimmt",
        p: ["Neben der Anzahl Seiten machen vor allem diese Punkte den Unterschied – mit den Aufpreisen, die wir dafür verrechnen:"],
        list: [
          "Mehrsprachigkeit: Jede weitere Sprache kostet CHF 600 (Übersetzung durch Sie oder einen Übersetzungsdienst).",
          "Inhalte: Professionelle Texte CHF 400, Fotoshooting vor Ort CHF 900, Drohnenaufnahmen CHF 650, Logo-Design CHF 800.",
          "Selbst pflegen: Ein CMS, mit dem Sie Texte, Bilder und News selbst ändern, kostet CHF 1’400.",
          "Schnittstellen: Anbindung an CRM, Buchhaltung oder Newsletter-Tool ab CHF 1’500.",
          "Sichtbarkeit: SEO Pro mit Keyword-Recherche, strukturierten Daten und Sitemap CHF 800.",
          "Rechtliches: Impressum und Datenschutzerklärung CHF 250, Cookie-Banner nach revDSG/DSGVO CHF 150.",
          "Design: Individuelle Animationen und Scroll-Effekte CHF 350.",
        ],
      },
      {
        h2: "Laufende Kosten nach dem Launch",
        p: [
          "Eine Webseite ist kein einmaliger Kauf, sondern braucht ein Zuhause und etwas Pflege. Rechnen Sie mit diesen wiederkehrenden Kosten:",
        ],
        table: {
          head: ["Posten", "Was enthalten ist", "Preis"],
          rows: [
            ["Hosting", "Server, SSL-Zertifikat, Backups, CH-Domain, E-Mail-Adressen", "CHF 189 / Jahr"],
            ["Wartung Basic", "Updates, kleine Anpassungen (15 Min./Mt.), Verfügbarkeits-Monitoring", "CHF 49 / Monat"],
            ["Wartung Pro", "Anpassungen (2 Std./Mt.), Performance-Monitoring, Reaktionszeit 4 Std.", "CHF 210 / Monat"],
          ],
        },
        tip: "Wartung ist optional, aber sinnvoll: Veraltete Software ist das häufigste Einfallstor für Angriffe, und eine Webseite, die tagelang offline ist, kostet Anfragen.",
      },
      {
        h2: "Rechenbeispiel: Firmenwebseite für ein KMU im Aargau",
        p: [
          "Ein Handwerksbetrieb aus dem Seetal möchte eine neue Firmenwebseite auf Deutsch und Englisch, will News selbst veröffentlichen und bei Google gefunden werden:",
        ],
        table: {
          head: ["Position", "Preis"],
          rows: [
            ["Firmenwebseite (5–15 Seiten)", "CHF 3’500"],
            ["Zweite Sprache (Englisch)", "CHF 600"],
            ["CMS: Inhalte selbst pflegen", "CHF 1’400"],
            ["SEO Pro", "CHF 800"],
            ["Impressum & Datenschutzerklärung", "CHF 250"],
            ["Total einmalig", "CHF 6’550"],
            ["Hosting + Wartung Basic", "CHF 189 / Jahr + CHF 49 / Monat"],
          ],
          note: "Als Verein würde dasselbe Projekt CHF 4’912.50 kosten (25 % Rabatt).",
        },
      },
      {
        h2: "Baukasten, Freelancer oder Webagentur?",
        steps: [
          {
            title: "Baukasten (z. B. Wix, Jimdo)",
            text: "Günstig im Einstieg, aber Sie bauen selbst, sind an die Plattform gebunden und bezahlen laufend Abo-Gebühren. Für ein Hobbyprojekt ok, für ein KMU, das bei Google gefunden werden will, meist zu limitiert.",
          },
          {
            title: "Freelancer-Plattform",
            text: "Oft der tiefste Preis, dafür wechselnde Qualität, Sprachbarrieren und niemand, der nach dem Projekt noch erreichbar ist.",
          },
          {
            title: "Grosse Agentur",
            text: "Viel Know-how, aber hohe Preise, mehrere Ansprechpartner und lange Abstimmungswege – für ein KMU oft überdimensioniert.",
          },
          {
            title: "Inhabergeführter IT-Partner",
            text: "Individuelle Lösung zum Festpreis, ein fester Ansprechpartner und Betreuung über den Launch hinaus. Das ist der Weg, den wir mit hed-it gehen.",
          },
        ],
      },
      {
        h2: "Checkliste: So vermeiden Sie versteckte Kosten",
        list: [
          "Lassen Sie sich einen schriftlichen Festpreis geben, nicht nur einen Stundensatz.",
          "Klären Sie, wer Texte und Bilder liefert – und was es kostet, wenn sie fehlen.",
          "Achten Sie darauf, dass Domain und Hosting auf Ihren Namen laufen.",
          "Fragen Sie nach den Nutzungsrechten am Design und am Code.",
          "Prüfen Sie, ob Impressum, Datenschutzerklärung und SSL im Preis enthalten sind.",
          "Vereinbaren Sie, wie Änderungswünsche nach dem Launch verrechnet werden.",
        ],
      },
      {
        h2: "Fazit",
        p: [
          "Eine professionelle Webseite für ein Schweizer KMU kostet bei uns zwischen CHF 1’500 und CHF 12’000, je nach Umfang, plus rund CHF 189 pro Jahr für das Hosting. Entscheidend ist nicht der tiefste Preis, sondern dass die Webseite schnell lädt, bei Google gefunden wird und Ihnen Anfragen bringt.",
          "Den genauen Preis für Ihr Projekt sehen Sie in zwei Minuten in unserem Festpreis-Rechner – unverbindlich und ohne Anmeldung.",
        ],
      },
    ],
    cta: {
      title: "Ihren Festpreis jetzt berechnen",
      text: "Webseite konfigurieren und den Preis live sehen – inklusive Hosting und Wartung.",
      button: "Zum Festpreis-Rechner",
      href: "estimator",
    },
    service: "web",
  },
  {
    slug: "revdsg-webseite-checkliste",
    title: "Webseite und revDSG: Checkliste für Schweizer KMU",
    seoTitle: "revDSG-Checkliste: Das muss Ihre Webseite erfüllen",
    description:
      "Was verlangt das neue Datenschutzgesetz (revDSG) von Ihrer Webseite? Impressum, Datenschutzerklärung, Cookies, Google Fonts & Co. – die Checkliste für Schweizer KMU.",
    eyebrow: "Datenschutz · revDSG-Checkliste",
    published: "2026-12-17",
    modified: "2026-12-17",
    readMinutes: 6,
    image: "securityLaptop",
    imageAlt: "Person arbeitet an einem Laptop mit Sicherheits-Hinweis auf dem Bildschirm",
    intro:
      "Seit dem 1. September 2023 gilt in der Schweiz das revidierte Datenschutzgesetz (revDSG). Es betrifft praktisch jede Firmenwebseite, denn schon ein Kontaktformular, eine eingebundene Karte oder ein Analyse-Tool bearbeitet Personendaten. Mit dieser Checkliste prüfen Sie Ihre Webseite in wenigen Minuten.",
    blocks: [
      {
        h2: "Warum das revDSG auch kleine Webseiten betrifft",
        p: [
          "Das Gesetz gilt unabhängig von der Firmengrösse. Wer Personendaten bearbeitet – also etwa Namen und E-Mail-Adressen aus einem Kontaktformular oder IP-Adressen in Server-Logs –, muss die betroffenen Personen informieren und die Daten angemessen schützen.",
          "Neu ist vor allem, dass bei vorsätzlichen Verstössen gegen bestimmte Pflichten, zum Beispiel die Informationspflicht, Bussen von bis zu CHF 250’000 möglich sind. Gebüsst wird dabei die verantwortliche Person, nicht das Unternehmen.",
        ],
      },
      {
        h2: "Die Checkliste für Ihre Webseite",
        steps: [
          {
            title: "1. Vollständiges Impressum",
            text: "Wer online Waren oder Dienstleistungen anbietet, muss klar angeben, wer dahintersteht: Firmenname, Adresse und eine E-Mail-Adresse (UWG Art. 3 Abs. 1 lit. s). Falls vorhanden gehört auch die UID dazu.",
          },
          {
            title: "2. Aktuelle Datenschutzerklärung",
            text: "Sie muss leicht auffindbar sein und mindestens nennen: wer verantwortlich ist und wie man ihn erreicht, welche Daten zu welchem Zweck bearbeitet werden, an wen Daten weitergegeben werden und ob Daten ins Ausland gehen (inkl. Staaten).",
          },
          {
            title: "3. Verschlüsselung überall (HTTPS)",
            text: "Jede Seite und jedes Formular muss über HTTPS laufen. Ein SSL-Zertifikat ist heute kostenlos verfügbar und gehört zur angemessenen Datensicherheit.",
          },
          {
            title: "4. Cookies und Tracking transparent machen",
            text: "Nach Schweizer Recht müssen Besucher über Cookies und deren Zweck informiert werden und sie ablehnen können (Fernmeldegesetz Art. 45c). Richtet sich Ihre Webseite auch an Personen in der EU, verlangt die DSGVO für nicht notwendige Cookies eine vorgängige Einwilligung.",
          },
          {
            title: "5. Drittanbieter prüfen",
            text: "Google Fonts, YouTube-Videos, Google Maps oder Analyse-Tools übermitteln oft Daten in die USA. Schriften lokal einbinden, Videos und Karten erst nach einem Klick laden und Analyse-Tools sparsam einsetzen.",
          },
          {
            title: "6. Formulare auf das Nötige beschränken",
            text: "Fragen Sie nur ab, was Sie wirklich brauchen, und erklären Sie, wofür. Pflichtfelder wie Geburtsdatum für eine einfache Anfrage sind unnötig.",
          },
          {
            title: "7. Verträge mit Dienstleistern",
            text: "Hosting-Anbieter, Newsletter-Tool oder Buchungssystem bearbeiten Daten in Ihrem Auftrag. Dafür braucht es einen Vertrag zur Auftragsbearbeitung (revDSG Art. 9).",
          },
          {
            title: "8. Datenübermittlung ins Ausland",
            text: "Gehen Daten in die USA, sollte der Anbieter unter dem Swiss-U.S. Data Privacy Framework zertifiziert sein – oder es braucht andere Garantien wie Standardvertragsklauseln.",
          },
          {
            title: "9. Plan für Datenpannen",
            text: "Führt eine Datenpanne voraussichtlich zu einem hohen Risiko für die Betroffenen, muss sie dem EDÖB so rasch als möglich gemeldet werden (revDSG Art. 24). Legen Sie fest, wer im Ernstfall was tut.",
          },
          {
            title: "10. Updates und Backups",
            text: "Veraltete Systeme und Plugins sind die häufigste Ursache für Datenlecks. Regelmässige Updates und getestete Backups gehören zur Datensicherheit nach revDSG Art. 8.",
          },
        ],
      },
      {
        h2: "Häufige Fehler, die wir bei Webseiten sehen",
        list: [
          "Die Datenschutzerklärung stammt aus einem Generator von 2018 und nennt das neue Gesetz nicht.",
          "Google Fonts werden direkt von Google geladen statt vom eigenen Server.",
          "Das Kontaktformular verschickt Anfragen unverschlüsselt per E-Mail.",
          "Im Cookie-Banner gibt es nur den Knopf «Akzeptieren».",
          "Backups oder Datenbank-Exporte liegen öffentlich abrufbar auf dem Webserver.",
          "Niemand weiss, welche externen Dienste eingebunden sind.",
        ],
      },
      {
        h2: "Brauchen KMU ein Verzeichnis der Bearbeitungstätigkeiten?",
        p: [
          "Unternehmen mit weniger als 250 Mitarbeitenden sind von der Pflicht befreit, solange sie keine besonders schützenswerten Personendaten in grossem Umfang bearbeiten und kein Profiling mit hohem Risiko betreiben. Für die meisten KMU-Webseiten entfällt das Verzeichnis also – die Informations- und Sicherheitspflichten gelten trotzdem.",
        ],
      },
      {
        h2: "Fazit",
        p: [
          "Ein revDSG-konformer Webauftritt ist kein Hexenwerk: vollständiges Impressum, aktuelle Datenschutzerklärung, HTTPS, transparente Cookies, geprüfte Drittanbieter und regelmässige Updates. Wer das sauber umsetzt, schützt nicht nur sich selbst, sondern schafft auch Vertrauen bei seinen Kunden.",
          "Hinweis: Dieser Artikel ersetzt keine Rechtsberatung. Bei besonderen Konstellationen lohnt sich die Prüfung durch eine Fachperson.",
        ],
      },
    ],
    cta: {
      title: "Ist Ihre Webseite revDSG-konform?",
      text: "Wir prüfen Ihren Webauftritt auf Datenschutz, Sicherheit und Ladezeit und zeigen Ihnen, was zu tun ist.",
      button: "Kostenlosen Website-Check starten",
      href: "website-check",
    },
    service: "security",
  },
  {
    slug: "google-unternehmensprofil",
    title: "Google Unternehmensprofil: So findet man Ihr KMU auf Google Maps",
    seoTitle: "Google Unternehmensprofil einrichten: Anleitung",
    description:
      "Schritt für Schritt: Google Unternehmensprofil einrichten, verifizieren und optimieren – plus Apple Maps, Bing und local.ch. So wird Ihr KMU lokal gefunden.",
    eyebrow: "Lokale SEO · Google Maps",
    published: "2026-12-17",
    modified: "2026-12-17",
    readMinutes: 7,
    image: "analytics",
    imageAlt: "Laptop mit geöffnetem Analytics-Dashboard",
    intro:
      "Wer «Webdesign Lenzburg», «Elektriker Seetal» oder «Coiffeur in der Nähe» sucht, sieht zuerst eine Karte mit drei Unternehmen – noch vor den normalen Suchresultaten. Wer dort erscheint, bekommt die Anrufe. Die Grundlage dafür ist ein kostenloses Google Unternehmensprofil. So richten Sie es richtig ein.",
    blocks: [
      {
        h2: "Wie Google die Karte sortiert",
        p: [
          "Google nennt selbst drei Faktoren für lokale Suchergebnisse: Relevanz (passt Ihr Profil zur Suche?), Entfernung (wie nah sind Sie am Suchenden?) und Bekanntheit (wie bekannt und gut bewertet ist Ihr Unternehmen, auch im restlichen Web?).",
          "Auf die Entfernung haben Sie keinen Einfluss – auf Relevanz und Bekanntheit sehr wohl. Genau dort setzen die folgenden Schritte an.",
        ],
      },
      {
        h2: "Schritt für Schritt zum Google Unternehmensprofil",
        steps: [
          {
            title: "1. Profil anlegen",
            text: "Auf google.com/business mit einem Google-Konto anmelden, den Firmennamen suchen und – falls es noch keinen Eintrag gibt – neu erstellen. Existiert bereits ein Eintrag, können Sie die Inhaberschaft beantragen.",
          },
          {
            title: "2. Den echten Firmennamen verwenden",
            text: "Tragen Sie den Namen genau so ein, wie er auf Schild, Rechnung und Webseite steht. Zusätzliche Keywords wie «Webdesign Aargau» im Namen verstossen gegen die Richtlinien und können zur Sperrung führen.",
          },
          {
            title: "3. Die richtige Hauptkategorie wählen",
            text: "Die Hauptkategorie ist einer der stärksten Rankingfaktoren. Wählen Sie die präziseste Kategorie (z. B. «Webdesigner» statt «Unternehmen») und ergänzen Sie passende Nebenkategorien.",
          },
          {
            title: "4. Adresse oder Einzugsgebiet angeben",
            text: "Empfangen Sie Kunden vor Ort, geben Sie die Adresse an. Arbeiten Sie hauptsächlich beim Kunden, können Sie die Adresse ausblenden und stattdessen ein Einzugsgebiet mit Gemeinden und Regionen festlegen.",
          },
          {
            title: "5. Verifizieren",
            text: "Google bestätigt, dass es Ihr Unternehmen wirklich gibt – je nach Fall per Video, Telefon, SMS, E-Mail oder Postkarte. Halten Sie für eine Video-Verifizierung Firmenschild, Fahrzeug, Werkzeug oder Geschäftsunterlagen bereit.",
          },
          {
            title: "6. Profil vollständig ausfüllen",
            text: "Öffnungszeiten, Telefonnummer, Webseite, Leistungen mit Beschreibung und eine Unternehmensbeschreibung (bis 750 Zeichen) – vollständige Profile erscheinen nachweislich häufiger.",
          },
          {
            title: "7. Echte Fotos hochladen",
            text: "Logo, Titelbild, Team, Arbeitsplatz, Projekte. Echte Bilder schaffen Vertrauen und werden häufiger angeklickt als Stockfotos.",
          },
          {
            title: "8. Bewertungen sammeln – und beantworten",
            text: "Bitten Sie zufriedene Kunden aktiv um eine Bewertung, am einfachsten mit dem Bewertungslink aus dem Profil. Beantworten Sie jede Bewertung, auch die kritischen, sachlich und freundlich.",
          },
        ],
      },
      {
        h2: "Nicht nur Google: Apple Maps, Bing und Schweizer Verzeichnisse",
        p: ["Viele Menschen suchen auf dem iPhone über Apple Karten oder Siri, andere über Bing oder Schweizer Telefonbücher. Diese Einträge sind ebenfalls kostenlos:"],
        list: [
          "Apple Business Connect (businessconnect.apple.com): Eintrag für Apple Karten, Siri und Spotlight.",
          "Bing Places (bingplaces.com): kann Daten direkt aus dem Google-Profil übernehmen.",
          "local.ch und search.ch: die grossen Schweizer Verzeichnisse, die bei lokalen Suchen oft selbst weit oben erscheinen.",
          "Branchenverbände und Gewerbevereine: Ein Eintrag mit Link auf Ihre Webseite stärkt die lokale Bekanntheit.",
        ],
        tip: "Achten Sie darauf, dass Name, Adresse und Telefonnummer überall exakt gleich geschrieben sind. Widersprüchliche Angaben verunsichern Suchmaschinen und kosten Rankings.",
      },
      {
        h2: "Wie lange dauert es, bis man gefunden wird?",
        p: [
          "Die Verifizierung dauert meist einige Tage bis zwei Wochen. Danach erscheint das Profil bei Suchen nach dem Firmennamen in der Regel schnell. Für umkämpfte Suchbegriffe wie «Webdesign» plus Ortsname braucht es mehrere Wochen bis Monate – abhängig von Konkurrenz, Bewertungen und der Stärke Ihrer Webseite.",
          "Wichtig: Das Profil und die Webseite verstärken sich gegenseitig. Eine schnelle, gut strukturierte Webseite mit klaren Ortsangaben ist für Google ein starkes Signal, dass Ihr Unternehmen relevant ist.",
        ],
      },
      {
        h2: "Die häufigsten Fehler",
        list: [
          "Keywords im Firmennamen – führt im schlimmsten Fall zur Sperrung.",
          "Falsche oder fehlende Öffnungszeiten, vor allem an Feiertagen.",
          "Mehrere Profile für dasselbe Unternehmen.",
          "Unbeantwortete Bewertungen und Fragen.",
          "Eine Webseite ohne Adresse, Telefonnummer und Ortsbezug.",
        ],
      },
      {
        h2: "Fazit",
        p: [
          "Ein gepflegtes Google Unternehmensprofil ist für lokale KMU der schnellste Weg zu mehr Anfragen – kostenlos und in wenigen Stunden eingerichtet. Zusammen mit Apple Business Connect, Bing Places, Einträgen in Schweizer Verzeichnissen und einer schnellen Webseite legen Sie das Fundament, um in Ihrer Region ganz oben zu erscheinen.",
        ],
      },
    ],
    cta: {
      title: "Lieber einrichten lassen?",
      text: "Wir richten Ihr Google Unternehmensprofil, Apple Maps und die wichtigsten Verzeichnisse ein und optimieren Ihre Webseite für die lokale Suche.",
      button: "Mehr zu SEO & Sichtbarkeit",
      href: "services/seo",
    },
    service: "seo",
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/** Texte der Ratgeber-Übersicht (Artikel selbst sind Deutsch). */
export const guidesPage = {
  de: {
    breadcrumb: "Ratgeber",
    eyebrow: "Ratgeber für Schweizer KMU",
    title: "Wissen, das\n*weiterbringt.*",
    text: "Webseite, Sichtbarkeit, Datenschutz und IT – verständlich erklärt, mit konkreten Zahlen und Checklisten aus der Praxis.",
    read: "Artikel lesen",
    minutes: "Min. Lesezeit",
    updated: "Aktualisiert am",
    by: "Von",
    related: "Passende Leistung",
    more: "Weitere Artikel",
    back: "Alle Artikel",
    germanOnly: "",
  },
  en: {
    breadcrumb: "Guides",
    eyebrow: "Guides for Swiss SMEs",
    title: "Know-how that\n*moves you forward.*",
    text: "Websites, visibility, data protection and IT – explained clearly, with concrete figures and practical checklists.",
    read: "Read article",
    minutes: "min read",
    updated: "Updated on",
    by: "By",
    related: "Related service",
    more: "More articles",
    back: "All articles",
    germanOnly: "Our guides are written in German for the Swiss market.",
  },
} satisfies Record<Locale, Record<string, string>>;
