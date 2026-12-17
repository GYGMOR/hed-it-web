import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/content";
import { guides } from "@/content/guides";
import { localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const url = (lang: "de" | "en", path: string) => `${site.url}${localePath(lang, path)}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  const paths: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "services", priority: 0.9 },
    ...serviceSlugs.map((s) => ({ path: `services/${s}`, priority: 0.9 })),
    { path: "webdesign-aargau", priority: 0.9 },
    { path: "estimator", priority: 0.8 },
    { path: "references", priority: 0.7 },
    { path: "about", priority: 0.7 },
    { path: "contact", priority: 0.8 },
    { path: "ratgeber", priority: 0.6 },
    { path: "website-check", priority: 0.6 },
    { path: "imprint", priority: 0.2 },
    { path: "privacy", priority: 0.2 },
    { path: "agb", priority: 0.2 },
  ];

  const pages = paths.flatMap(({ path, priority }) =>
    (["de", "en"] as const).map((lang) => ({
      url: url(lang, path),
      lastModified: built,
      priority: lang === "de" ? priority : Math.max(0.1, priority - 0.2),
      alternates: { languages: { "de-CH": url("de", path), en: url("en", path), "x-default": url("de", path) } },
    })),
  );

  const articles = guides.map((g) => ({
    url: url("de", `ratgeber/${g.slug}`),
    lastModified: new Date(g.modified),
    priority: 0.7,
  }));

  return [...pages, ...articles];
}
