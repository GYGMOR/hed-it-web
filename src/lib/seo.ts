import type { Metadata } from "next";
import type { Dictionary } from "@/content";
import { localePath, ogLocale, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Stabile IDs, damit Google alle Angaben derselben Firma zuordnet (Knowledge Graph). */
export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const LOGO_URL = `${site.url}/logo.png`;

const abs = (path: string) => `${site.url}${path}`;

type PageMetaInput = {
  lang: Locale;
  /** Pfad ohne Sprache, z. B. "services/web" ("" = Startseite) */
  path: string;
  title: string;
  description?: string;
  /** Titel ohne « | hed-it» (für Startseite & starke Keyword-Titel) */
  absoluteTitle?: boolean;
  /** Sprachen, in denen die Seite existiert (Standard: de + en) */
  languages?: Locale[];
  type?: "website" | "article";
  noindex?: boolean;
};

/** Einheitliche Metadaten pro Seite: Titel, Beschreibung, Canonical, hreflang, Open Graph, Twitter. */
export function pageMeta({ lang, path, title, description, absoluteTitle, languages = ["de", "en"], type = "website", noindex }: PageMetaInput): Metadata {
  const canonical = localePath(lang, path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const alt: Record<string, string> = {};
  if (languages.includes("de")) alt["de-CH"] = localePath("de", path);
  if (languages.includes("en")) alt.en = localePath("en", path);
  alt["x-default"] = localePath(languages.includes("de") ? "de" : languages[0], path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    ...(description ? { description } : {}),
    alternates: { canonical, languages: alt },
    openGraph: {
      type,
      siteName: site.name,
      locale: ogLocale[lang],
      title: fullTitle,
      ...(description ? { description } : {}),
      url: canonical,
    },
    twitter: { card: "summary_large_image", title: fullTitle, ...(description ? { description } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const dayMap = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" } as const;

/** Firma als lokales Unternehmen: Grundlage für Google Maps, Apple Maps, Bing & KI-Suchen. */
export function organizationLd(lang: Locale, t: Dictionary) {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    alternateName: ["HED-IT", "hed it", "hedit"],
    slogan: t.brand.slogan,
    description: t.meta.siteDescription,
    url: site.url,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
    image: abs(`/${lang}/opengraph-image`),
    email: site.email,
    ...(site.phone ? { telephone: site.phone } : {}),
    priceRange: site.priceRange,
    currenciesAccepted: "CHF",
    paymentAccepted: "Rechnung, TWINT, Kreditkarte",
    founder: { "@type": "Person", name: site.owner, jobTitle: lang === "de" ? "Inhaber" : "Owner" },
    address: {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      postalCode: site.address.zip,
      addressLocality: site.address.city,
      addressRegion: site.address.canton,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    areaServed: [
      ...site.serviceArea.map((name) => ({ "@type": "City", name })),
      { "@type": "State", name: "Aargau" },
      { "@type": "Country", name: "Schweiz" },
    ],
    ...(site.openingHours.length
      ? {
          openingHoursSpecification: site.openingHours.map((o) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: o.days.map((d) => dayMap[d]),
            opens: o.opens,
            closes: o.closes,
          })),
        }
      : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      availableLanguage: ["German", "English"],
      areaServed: "CH",
    },
    knowsLanguage: ["de-CH", "en"],
    knowsAbout: ["Webdesign", "Webentwicklung", "Next.js", "React", "Webhosting", "Microsoft 365", "SEO", "IT-Security", "IT-Support", "App-Entwicklung"],
    ...(site.uid ? { identifier: site.uid } : {}),
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: lang === "de" ? "Leistungen" : "Services",
      itemListElement: t.services.list.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.short, url: abs(localePath(lang, `services/${s.slug}`)) },
      })),
    },
  };
}

export function websiteLd(lang: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    alternateName: ["HED-IT", "hed-it.ch"],
    inLanguage: lang === "de" ? "de-CH" : "en",
    publisher: { "@id": ORG_ID },
  };
}

/** Brotkrümel für Unterseiten (Startseite wird automatisch vorangestellt). */
export function breadcrumbLd(lang: Locale, homeLabel: string, items: { name: string; path: string }[]) {
  const all = [{ name: homeLabel, path: "" }, ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(localePath(lang, it.path)) })),
  };
}

export function serviceLd(lang: Locale, s: { slug: string; title: string; metaDescription: string; price: string }) {
  const url = abs(localePath(lang, `services/${s.slug}`));
  const priceMatch = s.price.replace(/[’',]/g, "").match(/\d+/);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.title,
    description: s.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "State", name: "Aargau" }, { "@type": "Country", name: "Schweiz" }],
    ...(priceMatch
      ? { offers: { "@type": "Offer", priceCurrency: "CHF", price: Number(priceMatch[0]), description: s.price, url } }
      : {}),
  };
}

export function articleLd(lang: Locale, a: { slug: string; title: string; description: string; published: string; modified: string; image: string }) {
  const url = abs(localePath(lang, `ratgeber/${a.slug}`));
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    image: a.image,
    datePublished: a.published,
    dateModified: a.modified,
    inLanguage: "de-CH",
    author: { "@type": "Person", name: site.owner, url: abs(localePath(lang, "about")) },
    publisher: { "@id": ORG_ID },
  };
}

export function faqLd(items: { title: string; text: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({ "@type": "Question", name: q.title, acceptedAnswer: { "@type": "Answer", text: q.text } })),
  };
}

/** Mehrere Objekte als ein @graph ausgeben. */
export function graph(...nodes: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}
