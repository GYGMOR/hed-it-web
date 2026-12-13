/**
 * Preise des Festpreis-Kalkulators (CHF, exkl. MWST).
 * Übernommen aus dem bisherigen hed-it-Kalkulator – hier zentral anpassen.
 */
export type ClientType = "company" | "association" | "private";
export type SiteType = "landing" | "business" | "webapp" | "shop";
export type ExtraId = "logo" | "texts" | "photos" | "drone" | "cms" | "animations" | "seo" | "api" | "cookies" | "legal";
export type HostingId = "none" | "hosting";
export type CareId = "none" | "basic" | "pro";

/** Rabatt auf den einmaligen Projektpreis */
export const clientDiscount: Record<ClientType, number> = { company: 0, association: 0.25, private: 0.5 };

export const sitePrice: Record<SiteType, { price: number; from?: boolean; weeks: [number, number] }> = {
  landing: { price: 1500, weeks: [2, 3] },
  business: { price: 3500, weeks: [3, 5] },
  webapp: { price: 8000, from: true, weeks: [6, 10] },
  shop: { price: 12000, weeks: [6, 10] },
};

/** Erste Sprache inklusive, jede weitere: */
export const LANGUAGE_PRICE = 600;
export const MAX_LANGUAGES = 6;

export const extraPrice: Record<ExtraId, number> = {
  logo: 800,
  texts: 400,
  photos: 900,
  drone: 650,
  cms: 1400,
  animations: 350,
  seo: 800,
  api: 1500,
  cookies: 150,
  legal: 250,
};
export const extraIds = Object.keys(extraPrice) as ExtraId[];

/** pro Jahr */
export const hostingPrice: Record<HostingId, number> = { none: 0, hosting: 189 };
/** pro Monat */
export const carePrice: Record<CareId, number> = { none: 0, basic: 49, pro: 210 };

export type Config = {
  client: ClientType;
  site: SiteType;
  languages: number;
  extras: ExtraId[];
  hosting: HostingId;
  care: CareId;
};

export const defaultConfig: Config = { client: "company", site: "landing", languages: 1, extras: [], hosting: "hosting", care: "basic" };

export function calculate(c: Config) {
  const base = sitePrice[c.site].price;
  const languages = Math.max(0, c.languages - 1) * LANGUAGE_PRICE;
  const extras = c.extras.reduce((sum, id) => sum + extraPrice[id], 0);
  const subtotal = base + languages + extras;
  const discount = Math.round(subtotal * clientDiscount[c.client]);
  const once = subtotal - discount;
  const heavyExtras = c.extras.filter((id) => id === "cms" || id === "api" || id === "photos" || id === "drone").length;
  const [w0, w1] = sitePrice[c.site].weeks;
  const weeks: [number, number] = [w0 + Math.floor(heavyExtras / 2), w1 + heavyExtras + (c.languages > 2 ? 1 : 0)];
  return {
    base,
    from: Boolean(sitePrice[c.site].from),
    languages,
    extras,
    discount,
    once,
    yearly: hostingPrice[c.hosting],
    monthly: carePrice[c.care],
    weeks,
  };
}

export function formatCHF(v: number, lang: "de" | "en") {
  return new Intl.NumberFormat("de-CH", { maximumFractionDigits: 0 }).format(v).replace(/[’']/g, lang === "de" ? "’" : ",");
}
