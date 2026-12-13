import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/sections/LegalPage";
import { getDictionary } from "@/content";
import { hasLocale, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/agb">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.agbTitle,
    description: t.meta.agbDescription,
    alternates: { canonical: localePath(lang, "agb"), languages: { "de-CH": localePath("de", "agb"), en: localePath("en", "agb") } },
  };
}

export default async function AgbPage({ params }: PageProps<"/[lang]/agb">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const l = getDictionary(lang).legal.agb;
  return <LegalPage eyebrow={l.eyebrow} title={l.title} updated={l.updated} sections={l.sections} />;
}
