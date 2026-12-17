import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import PageHero from "@/components/sections/PageHero";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import JsonLd from "@/components/seo/JsonLd";
import ButtonLink, { Chevron, ChevronLink } from "@/components/ui/Button";
import { IconCheck, IconPin } from "@/components/ui/Icons";
import Photo from "@/components/ui/Photo";
import SectionIntro from "@/components/ui/SectionIntro";
import { getDictionary } from "@/content";
import { getRegion } from "@/content/region";
import { hasLocale, localePath } from "@/lib/i18n";
import { breadcrumbLd, faqLd, graph, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "webdesign-aargau";

export async function generateMetadata({ params }: PageProps<"/[lang]/webdesign-aargau">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: PATH, title: t.meta.regionTitle, description: t.meta.regionDescription });
}

export default async function RegionPage({ params }: PageProps<"/[lang]/webdesign-aargau">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const r = getRegion(lang);

  return (
    <>
      <PageHero eyebrow={r.hero.eyebrow} title={r.hero.title} text={r.hero.text}>
        <ButtonLink href={localePath(lang, "estimator")} size="lg">
          {r.hero.primary}
        </ButtonLink>
        <ChevronLink href={localePath(lang, "contact")}>{r.hero.secondary}</ChevronLink>
      </PageHero>

      {/* Lokal & persönlich */}
      <section className="bg-surface pb-24 sm:pb-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ParallaxImage photo="hallwilLake" alt={r.intro.imageAlt} className="aspect-[4/3] rounded-[28px]" sizes="(min-width: 1024px) 45vw, 100vw" />
          <div>
            <SectionIntro eyebrow={r.intro.label} title={r.intro.title} align="left" />
            <RevealGroup className="mt-8 space-y-5" stagger={0.1}>
              {r.intro.paragraphs.map((p) => (
                <RevealItem key={p.slice(0, 24)}>
                  <p className="t-lead text-ink-soft">{p}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Einzugsgebiet */}
      <section className="bg-night py-28 text-white sm:py-36">
        <div className="container-x">
          <SectionIntro eyebrow={r.area.label} title={r.area.title} text={r.area.text} tone="dark" />
          <RevealGroup as="ul" className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-2.5" stagger={0.03}>
            {site.serviceArea.map((town) => (
              <RevealItem as="li" key={town} className="glass-dark flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.95rem] text-white/90">
                <IconPin size={14} className="text-white/60" />
                {town}
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mx-auto mt-12 max-w-2xl text-center">
            <p className="leading-relaxed text-night-soft">{r.area.remote}</p>
            <address className="mt-6 not-italic text-white/85">
              <strong className="font-semibold text-white">{site.name}</strong> · {site.address.street}, {site.address.zip} {site.address.city} ({site.address.canton})
            </address>
            <div className="mt-6">
              <ButtonLink href={site.mapsUrl} variant="glass">
                {r.area.route}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leistungen */}
      <section className="bg-mist py-28 sm:py-36">
        <div className="container-x">
          <SectionIntro eyebrow={r.services.label} title={r.services.title} text={r.services.text} />
          <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {t.services.list.map((s) => (
              <RevealItem key={s.slug}>
                <Link href={localePath(lang, `services/${s.slug}`)} className="group block h-full overflow-hidden rounded-[24px] bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo photo={s.image} alt={s.imageAlt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                  </div>
                  <div className="p-7">
                    <p className="text-sm font-semibold text-ink-mute">{s.price}</p>
                    <h3 className="mt-1 text-[1.35rem] font-bold tracking-[-0.03em]">{s.seoEyebrow}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-medium text-link">
                      {r.services.more} <Chevron className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Warum lokal */}
      <section className="bg-surface py-28 sm:py-36">
        <div className="container-x">
          <SectionIntro eyebrow={r.why.label} title={r.why.title} />
          <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 sm:gap-5" stagger={0.08}>
            {r.why.items.map((w) => (
              <RevealItem key={w.title} className="flex gap-5 rounded-[24px] bg-mist p-7 sm:p-9">
                <span className="bg-brand grid h-10 w-10 shrink-0 place-items-center rounded-full text-white">
                  <IconCheck size={18} strokeWidth={2.4} />
                </span>
                <div>
                  <h3 className="text-[1.3rem] font-bold tracking-[-0.025em]">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{w.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Pricing lang={lang} t={t.pricing} />

      <Testimonials t={t.testimonials} />

      <Faq t={r.faq} />

      <CtaSection lang={lang} t={t.cta} />

      <JsonLd data={graph(breadcrumbLd(lang, t.nav.home, [{ name: r.breadcrumb, path: PATH }]), faqLd(r.faq.items))} />
    </>
  );
}
