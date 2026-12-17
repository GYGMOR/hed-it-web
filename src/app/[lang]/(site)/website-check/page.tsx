import type { Metadata } from "next";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import WebsiteCheck from "@/components/tools/WebsiteCheck";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/website-check">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "website-check", title: t.meta.checkTitle, description: t.meta.checkDescription });
}

export default async function WebsiteCheckPage({ params }: PageProps<"/[lang]/website-check">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <PageHero eyebrow={t.check.eyebrow} title={t.check.title} text={t.check.text} className="pb-10 sm:pb-14" />
      <section className="bg-mist px-3 py-12 sm:px-4 sm:py-20">
        <WebsiteCheck lang={lang} t={t.check} />
      </section>
      <JsonLd data={graph(breadcrumbLd(lang, t.nav.home, [{ name: t.nav.check, path: "website-check" }]))} />
    </>
  );
}
