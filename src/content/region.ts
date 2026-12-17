import type { Locale } from "@/lib/i18n";
import type { TitledText } from "./types";

/** Inhalte der Regionalseite /{lang}/webdesign-aargau/ (lokale Suche: Webdesign Aargau, Lenzburg, Seetal …). */
export type RegionContent = {
  breadcrumb: string;
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string };
  intro: { label: string; title: string; paragraphs: string[]; imageAlt: string };
  area: { label: string; title: string; text: string; remote: string; route: string };
  services: { label: string; title: string; text: string; more: string };
  why: { label: string; title: string; items: TitledText[] };
  faq: { label: string; title: string; text: string; items: TitledText[] };
};

const de: RegionContent = {
  breadcrumb: "Webdesign Aargau",
  hero: {
    eyebrow: "Webdesign & IT-Support im Aargau",
    title: "Ihr IT-Partner\n*im Aargau.*",
    text: "Webseiten, Webshops, Hosting und IT-Support für KMU, Vereine und Selbständige im Aargau – persönlich betreut aus Seengen am Hallwilersee. Zum Festpreis, ohne Agentur-Overhead.",
    primary: "Festpreis berechnen",
    secondary: "Kostenloses Erstgespräch",
  },
  intro: {
    label: "Lokal & persönlich",
    title: "Aus Seengen.\n*Für die ganze Region.*",
    paragraphs: [
      "hed-it ist ein inhabergeführtes IT-Unternehmen mit Sitz an der Kesslergasse 6 in Seengen. Von hier aus betreuen wir Unternehmen im Seetal, rund um den Hallwilersee, in Lenzburg, Wohlen, Seon und Aarau – und auf Wunsch in der ganzen Schweiz.",
      "Für viele KMU in der Region ist die Webseite das wichtigste Verkaufsinstrument, und doch ist sie oft veraltet, langsam oder auf dem Smartphone kaum bedienbar. Genau dort setzen wir an: mit modernen, schnellen Webseiten, die bei Google gefunden werden und aus Besuchern Anfragen machen.",
      "Der Unterschied zu einer grossen Agentur: Sie haben einen festen Ansprechpartner, der Ihr Geschäft kennt, kurze Wege – und wenn nötig sind wir schnell persönlich bei Ihnen vor Ort.",
    ],
    imageAlt: "Bootshaus und Hafen am Hallwilersee bei Seengen",
  },
  area: {
    label: "Einzugsgebiet",
    title: "Wo wir für Sie\n*vor Ort sind.*",
    text: "Besprechungen, Schulungen und IT-Einsätze vor Ort bieten wir im Aargau und in den angrenzenden Regionen an:",
    remote: "Projekte in der übrigen Schweiz betreuen wir per Video-Call und Fernwartung, genauso persönlich.",
    route: "Route nach Seengen planen",
  },
  services: {
    label: "Leistungen",
    title: "Alles, was Ihr KMU\n*digital braucht.*",
    text: "Von der ersten Webseite bis zum laufenden IT-Betrieb: ein Partner für alles, mit transparenten Festpreisen.",
    more: "Mehr erfahren",
  },
  why: {
    label: "Warum hed-it",
    title: "Lokal verankert.\n*Technisch auf dem neusten Stand.*",
    items: [
      { title: "Persönlich in der Region", text: "Ein fester Ansprechpartner aus Seengen statt wechselnder Projektleiter. Treffen bei Ihnen, bei uns oder per Video-Call." },
      { title: "Festpreise statt Stundenzettel", text: "Landing Page ab CHF 1’500, Firmenwebseite ab CHF 3’500 – was in der Offerte steht, gilt. Vereine erhalten 25 % Rabatt." },
      { title: "Schnell, sicher, gefunden", text: "Moderne Technik (Next.js, React), kurze Ladezeiten, revDSG-konform und von Anfang an für Google und Google Maps optimiert." },
      { title: "Support, der bleibt", text: "Hosting, Wartung und IT-Support aus einer Hand – mit Kundenportal und einer Reaktionszeit von unter vier Stunden." },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Fragen aus\n*der Region.*",
    text: "Was Unternehmen im Aargau uns am häufigsten fragen.",
    items: [
      {
        title: "Kommen Sie für Besprechungen zu uns ins Geschäft?",
        text: "Ja. Im Seetal, in Lenzburg, Wohlen, Seon, Aarau und Umgebung kommen wir gerne persönlich vorbei – zum Erstgespräch, für Schulungen oder IT-Einsätze. Alternativ treffen wir uns in Seengen oder per Video-Call.",
      },
      {
        title: "Was kostet eine Webseite für ein KMU im Aargau?",
        text: "Eine Landing Page kostet bei uns CHF 1’500, eine Firmenwebseite mit 5–15 Seiten CHF 3’500 und ein Webshop CHF 12’000 – jeweils als Festpreis. Hosting kostet CHF 189 pro Jahr. Den genauen Preis für Ihr Projekt sehen Sie sofort in unserem Festpreis-Rechner.",
      },
      {
        title: "Betreuen Sie auch Unternehmen ausserhalb des Aargaus?",
        text: "Ja, wir arbeiten für Kunden in der ganzen Schweiz. Webprojekte und IT-Support lassen sich problemlos per Video-Call und Fernwartung umsetzen; Vor-Ort-Termine sind nach Vereinbarung möglich.",
      },
      {
        title: "Wie schnell helfen Sie bei IT-Problemen?",
        text: "Support-Anfragen beantworten wir in der Regel innert vier Stunden. Viele Probleme lösen wir sofort per Fernwartung; Einsätze vor Ort im Aargau planen wir nach Dringlichkeit.",
      },
      {
        title: "Arbeiten Sie auch für Vereine und Gemeinden?",
        text: "Sehr gerne. Vereine und Organisationen erhalten 25 % Rabatt auf Webseiten, Privatpersonen 50 %. Viele Vereinswebseiten setzen wir mit einem einfachen CMS um, damit der Vorstand Inhalte selbst pflegen kann.",
      },
    ],
  },
};

const en: RegionContent = {
  breadcrumb: "Web design Aargau",
  hero: {
    eyebrow: "Web design & IT support in Aargau",
    title: "Your IT partner\n*in Aargau.*",
    text: "Websites, online shops, hosting and IT support for SMEs, associations and freelancers in the canton of Aargau – personally looked after from Seengen on Lake Hallwil. At fixed prices, without agency overhead.",
    primary: "Calculate a fixed price",
    secondary: "Free first meeting",
  },
  intro: {
    label: "Local & personal",
    title: "From Seengen.\n*For the whole region.*",
    paragraphs: [
      "hed-it is an owner-managed IT company based at Kesslergasse 6 in Seengen. From here we support businesses in the Seetal, around Lake Hallwil, in Lenzburg, Wohlen, Seon and Aarau – and across Switzerland on request.",
      "For many SMEs in the region, the website is their most important sales tool, yet it is often outdated, slow or hard to use on a smartphone. That is exactly where we come in: with modern, fast websites that are found on Google and turn visitors into enquiries.",
      "The difference to a large agency: you have one dedicated contact who knows your business, short communication paths – and when needed, we are quickly on site with you.",
    ],
    imageAlt: "Boathouse and harbour on Lake Hallwil near Seengen",
  },
  area: {
    label: "Service area",
    title: "Where we are\n*on site for you.*",
    text: "We offer meetings, training and on-site IT work in Aargau and the neighbouring regions:",
    remote: "Projects elsewhere in Switzerland are handled by video call and remote support – just as personally.",
    route: "Plan your route to Seengen",
  },
  services: {
    label: "Services",
    title: "Everything your business\n*needs digitally.*",
    text: "From your first website to ongoing IT operations: one partner for everything, with transparent fixed prices.",
    more: "Learn more",
  },
  why: {
    label: "Why hed-it",
    title: "Rooted locally.\n*Technically up to date.*",
    items: [
      { title: "Personal, in the region", text: "One dedicated contact from Seengen instead of changing project managers. Meet at your place, ours or by video call." },
      { title: "Fixed prices, not timesheets", text: "Landing page from CHF 1,500, company website from CHF 3,500 – what’s in the quote is what you pay. Associations get 25% off." },
      { title: "Fast, secure, found", text: "Modern technology (Next.js, React), short loading times, compliant with Swiss data protection law and optimised for Google and Google Maps from day one." },
      { title: "Support that stays", text: "Hosting, maintenance and IT support from one source – with a customer portal and a response time of under four hours." },
    ],
  },
  faq: {
    label: "FAQ",
    title: "Questions from\n*the region.*",
    text: "What businesses in Aargau ask us most often.",
    items: [
      {
        title: "Do you come to our office for meetings?",
        text: "Yes. In the Seetal, Lenzburg, Wohlen, Seon, Aarau and surroundings we are happy to visit in person – for a first meeting, training or IT work. Alternatively we meet in Seengen or by video call.",
      },
      {
        title: "How much does a website for an SME in Aargau cost?",
        text: "A landing page costs CHF 1,500, a company website with 5–15 pages CHF 3,500 and an online shop CHF 12,000 – each at a fixed price. Hosting costs CHF 189 per year. Our fixed-price calculator shows the exact price for your project instantly.",
      },
      {
        title: "Do you also work for businesses outside Aargau?",
        text: "Yes, we work for clients all over Switzerland. Web projects and IT support work perfectly by video call and remote support; on-site visits are possible by arrangement.",
      },
      {
        title: "How fast do you help with IT problems?",
        text: "We usually answer support requests within four hours. Many issues are solved immediately via remote support; on-site visits in Aargau are scheduled by urgency.",
      },
      {
        title: "Do you also work for associations and municipalities?",
        text: "Gladly. Associations and organisations get 25% off websites, private individuals 50%. Many association websites come with a simple CMS so the board can update content themselves.",
      },
    ],
  },
};

export const getRegion = (lang: Locale): RegionContent => (lang === "de" ? de : en);
