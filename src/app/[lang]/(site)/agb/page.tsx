import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import LegalPage from "@/components/sections/LegalPage";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/agb">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "agb", title: t.meta.agbTitle, description: t.meta.agbDescription });
}

export default async function AgbPage({ params }: PageProps<"/[lang]/agb">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const l = getDictionary(lang).legal.agb;
  return <LegalPage eyebrow={l.eyebrow} title={l.title} updated={l.updated} sections={l.sections} />;
}
