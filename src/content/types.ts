import type { WhyIcon } from "@/components/ui/Icons";
import type { PhotoKey } from "@/lib/images";

export type ServiceSlug = "web" | "cloud" | "seo" | "security" | "support" | "apps";
export const serviceSlugs: ServiceSlug[] = ["web", "cloud", "seo", "security", "support", "apps"];

export type Service = {
  slug: ServiceSlug;
  number: string;
  title: string;
  /** Titel für die Detailseite, *Akzent* möglich */
  heroTitle: string;
  /** Google-Titel (max. ~50 Zeichen, ohne « | hed-it») */
  seoTitle: string;
  /** Sichtbare Keyword-Dachzeile in der H1, z. B. «Webdesign & Webentwicklung im Aargau» */
  seoEyebrow: string;
  short: string;
  intro: string;
  /** Preisangabe, z. B. «ab CHF 1’500» */
  price: string;
  tags: string[];
  image: PhotoKey;
  imageAlt: string;
  image2: PhotoKey;
  image2Alt: string;
  items: { title: string; text: string }[];
  benefits: string[];
  tools: string[];
  metaDescription: string;
};

export type FlowItem = { title: string; text: string; image: PhotoKey; alt: string };
export type TitledText = { title: string; text: string };
export type IconItem = TitledText & { icon: WhyIcon };
export type LegalSection = { title: string; paragraphs?: string[]; list?: string[] };

export type Reference = {
  slug: string;
  client: string;
  title: string;
  text: string;
  industry: string;
  tags: string[];
  url: string;
  image: PhotoKey;
};

export type Testimonial = { quote: string; name: string; role: string; initials: string };

/** «yes» = erfüllt, «partial» = je nach Anbieter, «no» = nicht erfüllt */
export type Mark = "yes" | "partial" | "no";

export type Package = {
  name: string;
  price: string;
  note: string;
  text: string;
  features: string[];
  cta: string;
  highlight?: string;
};
