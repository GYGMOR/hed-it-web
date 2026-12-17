import type { Metadata } from "next";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import Estimator from "@/components/tools/Estimator";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/estimator">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "estimator", title: t.meta.estimatorTitle, description: t.meta.estimatorDescription });
}

export default async function EstimatorPage({ params }: PageProps<"/[lang]/estimator">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <PageHero eyebrow={t.estimator.eyebrow} title={t.estimator.title} text={t.estimator.text} className="pb-10 sm:pb-14" />
      <section className="bg-mist px-3 py-12 sm:px-4 sm:py-20">
        <Estimator lang={lang} t={t.estimator} interestOptions={t.contact.form.interestOptions} />
      </section>
      <JsonLd data={graph(breadcrumbLd(lang, t.nav.home, [{ name: t.nav.estimator, path: "estimator" }]))} />
    </>
  );
}
