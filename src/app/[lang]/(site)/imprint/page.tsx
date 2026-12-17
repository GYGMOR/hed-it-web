import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import LegalPage from "@/components/sections/LegalPage";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/imprint">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "imprint", title: t.meta.imprintTitle });
}

export default async function ImprintPage({ params }: PageProps<"/[lang]/imprint">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const l = getDictionary(lang).legal.imprint;
  return <LegalPage eyebrow={l.eyebrow} title={l.title} updated={l.updated} sections={l.sections} />;
}
