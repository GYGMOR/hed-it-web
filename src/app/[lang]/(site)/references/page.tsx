import type { Metadata } from "next";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import ReferencesGrid from "@/components/sections/References";
import Testimonials from "@/components/sections/Testimonials";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/references">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "references", title: t.meta.referencesTitle, description: t.meta.referencesDescription });
}

export default async function ReferencesPage({ params }: PageProps<"/[lang]/references">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const r = t.references;

  return (
    <>
      <PageHero eyebrow={r.page.eyebrow} title={r.page.title} text={r.page.text} />

      <section className="bg-surface pb-28 pt-4 sm:pb-40">
        <div className="container-x">
          <ReferencesGrid items={r.list} visit={r.visit} client={r.client} />
        </div>
      </section>

      <Testimonials t={t.testimonials} />

      <CtaSection lang={lang} t={t.cta} />
      <JsonLd data={graph(breadcrumbLd(lang, t.nav.home, [{ name: t.nav.references, path: "references" }]))} />
    </>
  );
}
