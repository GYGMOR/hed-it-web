import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/home/Hero";
import ImageFlow from "@/components/home/ImageFlow";
import ServiceMarquee from "@/components/home/ServiceMarquee";
import ServicesBento from "@/components/home/ServicesBento";
import DeviceShowcase from "@/components/home/showcase/DeviceShowcase";
import ToolsTeaser from "@/components/home/ToolsTeaser";
import Reveal from "@/components/motion/Reveal";
import ScrollText from "@/components/motion/ScrollText";
import Comparison from "@/components/sections/Comparison";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import Process from "@/components/sections/Process";
import ReferencesGrid from "@/components/sections/References";
import Testimonials from "@/components/sections/Testimonials";
import WhyStats from "@/components/sections/WhyStats";
import { ChevronLink } from "@/components/ui/Button";
import SectionIntro from "@/components/ui/SectionIntro";
import { getDictionary } from "@/content";
import { hasLocale, localePath } from "@/lib/i18n";
import { faqLd, graph, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "", title: t.meta.siteTitle, description: t.meta.siteDescription, absoluteTitle: true });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const h = t.home;


  return (
    <>
      <Hero lang={lang} t={h.hero} />

      <ServiceMarquee items={h.marquee} />

      {/* Statement auf Schwarz */}
      <section className="bg-night py-32 text-white sm:py-48">
        <div className="container-x">
          <div className="mx-auto max-w-5xl">
            <Reveal y={12}>
              <p className="t-eyebrow text-gradient inline-block">{h.intro.label}</p>
            </Reveal>
            <ScrollText text={h.intro.text} className="t-statement mt-5" />
            <Reveal className="mt-10">
              <ChevronLink href={localePath(lang, "about")} tone="dark">
                {h.intro.link}
              </ChevronLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leistungen als Bento */}
      <section className="bg-mist py-28 sm:py-36">
        <div className="container-x">
          <SectionIntro eyebrow={h.services.label} title={h.services.title} text={h.services.text} />
          <div className="mt-16 sm:mt-20">
            <ServicesBento lang={lang} services={t.services.list} learnMore={t.common.learnMore} ask={t.nav.cta} view={t.common.view} />
          </div>
        </div>
      </section>

      <DeviceShowcase lang={lang} t={h.showcase} />

      {/* Referenzen */}
      <section className="bg-mist py-28 sm:py-36">
        <div className="container-x">
          <SectionIntro eyebrow={h.references.label} title={h.references.title} text={h.references.text} />
          <div className="mt-16 sm:mt-20">
            <ReferencesGrid items={t.references.list.slice(0, 2)} visit={t.references.visit} client={t.references.client} />
          </div>
          <Reveal className="mt-16 text-center sm:mt-20">
            <ChevronLink href={localePath(lang, "references")}>{h.references.all}</ChevronLink>
          </Reveal>
        </div>
      </section>

      <ImageFlow lang={lang} t={h.flow} view={t.common.view} />

      <Process t={t.process} />

      <WhyStats t={t.why} />

      <Comparison t={t.comparison} />

      <Testimonials t={t.testimonials} />

      <ToolsTeaser lang={lang} t={h.tools} />

      <Faq t={t.faq} />

      <CtaSection lang={lang} t={t.cta} />

      <JsonLd data={graph(faqLd(t.faq.items))} />
    </>
  );
}
