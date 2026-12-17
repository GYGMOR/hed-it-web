import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import CtaSection from "@/components/sections/CtaSection";
import PageHero from "@/components/sections/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { Chevron } from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { getDictionary } from "@/content";
import { guides, guidesPage } from "@/content/guides";
import { hasLocale, localePath } from "@/lib/i18n";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/ratgeber">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "ratgeber", title: t.meta.guidesTitle, description: t.meta.guidesDescription });
}

export default async function GuidesPage({ params }: PageProps<"/[lang]/ratgeber">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const g = guidesPage[lang];

  return (
    <>
      <PageHero eyebrow={g.eyebrow} title={g.title} text={g.germanOnly ? `${g.text} ${g.germanOnly}` : g.text} />

      <section className="bg-surface pb-28 sm:pb-36">
        <div className="container-x">
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {guides.map((a) => (
              <RevealItem key={a.slug}>
                <Link href={localePath("de", `ratgeber/${a.slug}`)} hrefLang="de" className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-mist">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo photo={a.image} alt={a.imageAlt} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-gradient text-sm font-semibold">{a.eyebrow}</p>
                    <h2 className="mt-2 text-[1.4rem] font-bold leading-tight tracking-[-0.03em]">{a.title}</h2>
                    <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{a.description}</p>
                    <p className="mt-5 flex items-center justify-between text-sm">
                      <span className="text-ink-mute">
                        {a.readMinutes} {g.minutes}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-link">
                        {g.read} <Chevron className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaSection lang={lang} t={t.cta} />

      <JsonLd data={graph(breadcrumbLd(lang, t.nav.home, [{ name: g.breadcrumb, path: "ratgeber" }]))} />
    </>
  );
}
