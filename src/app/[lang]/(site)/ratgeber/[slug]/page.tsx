import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/sections/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import ButtonLink, { Chevron, ChevronLink } from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";
import Photo from "@/components/ui/Photo";
import { getDictionary } from "@/content";
import { guideBySlug, guides, guidesPage } from "@/content/guides";
import { photos } from "@/lib/images";
import { hasLocale, localePath } from "@/lib/i18n";
import { articleLd, breadcrumbLd, graph, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

/** Artikel gibt es nur auf Deutsch. */
export function generateStaticParams() {
  return guides.map((g) => ({ lang: "de", slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/ratgeber/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = guideBySlug(slug);
  if (!hasLocale(lang) || !a) return {};
  return pageMeta({ lang, path: `ratgeber/${a.slug}`, title: a.seoTitle, description: a.description, languages: ["de"], type: "article" });
}

const fmtDate = (iso: string) => new Intl.DateTimeFormat("de-CH", { dateStyle: "long" }).format(new Date(iso));

export default async function GuidePage({ params }: PageProps<"/[lang]/ratgeber/[slug]">) {
  const { lang, slug } = await params;
  const a = guideBySlug(slug);
  if (!hasLocale(lang) || lang !== "de" || !a) notFound();
  const t = getDictionary(lang);
  const g = guidesPage.de;
  const service = t.services.list.find((s) => s.slug === a.service);
  const others = guides.filter((x) => x.slug !== a.slug);
  const imageUrl = `https://images.unsplash.com/${photos[a.image]}?w=1200&q=80&auto=format`;

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} text={a.intro} className="pb-10 sm:pb-14">
        <p className="text-sm text-ink-mute">
          {g.by} <Link href={localePath(lang, "about")} className="font-medium text-ink hover:underline">{site.owner}</Link> · {a.readMinutes} {g.minutes} · {g.updated}{" "}
          <time dateTime={a.modified}>{fmtDate(a.modified)}</time>
        </p>
      </PageHero>

      <div className="container-x">
        <Reveal y={20} className="relative mx-auto aspect-[16/8] max-w-5xl overflow-hidden rounded-[28px] bg-mist">
          <Photo photo={a.image} alt={a.imageAlt} priority sizes="(min-width: 1100px) 1024px, 100vw" />
        </Reveal>
      </div>

      <article className="bg-surface pb-24 pt-16 sm:pb-32 sm:pt-20">
        <div className="container-x mx-auto max-w-3xl">
          {a.blocks.map((b) => (
            <section key={b.h2} className="mt-14 first:mt-0">
              <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight tracking-[-0.035em]">{b.h2}</h2>
              {b.p?.map((p) => (
                <p key={p.slice(0, 32)} className="mt-5 text-[1.125rem] leading-[1.75] text-ink-soft">
                  {p}
                </p>
              ))}
              {b.list && (
                <ul className="mt-6 space-y-3.5">
                  {b.list.map((li) => (
                    <li key={li} className="flex gap-3.5 text-[1.0625rem] leading-relaxed text-ink-soft">
                      <span className="bg-brand mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white">
                        <IconCheck size={11} strokeWidth={3} />
                      </span>
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
              {b.steps && (
                <ol className="mt-7 space-y-3">
                  {b.steps.map((s) => (
                    <li key={s.title} className="rounded-[20px] bg-mist p-6 sm:p-7">
                      <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                    </li>
                  ))}
                </ol>
              )}
              {b.table && (
                <div className="mt-7 overflow-x-auto rounded-[20px] ring-1 ring-line">
                  <table className="w-full min-w-[520px] border-collapse text-left text-[0.98rem]">
                    <thead className="bg-mist">
                      <tr>
                        {b.table.head.map((h) => (
                          <th key={h} scope="col" className="px-5 py-3.5 font-semibold text-ink">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.table.rows.map((row) => (
                        <tr key={row.join("|")} className="border-t border-line">
                          {row.map((cell, i) => (
                            <td
                              key={i}
                              className={`px-5 py-3.5 ${i === 0 ? "font-medium text-ink" : "text-ink-soft"} ${/^(ab )?CHF|Wochen$/.test(cell) && cell.length < 34 ? "whitespace-nowrap" : ""}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {b.table.note && <p className="border-t border-line px-5 py-3 text-sm text-ink-mute">{b.table.note}</p>}
                </div>
              )}
              {b.tip && (
                <aside className="mt-7 rounded-[20px] border border-line bg-card p-6 sm:p-7">
                  <p className="text-gradient text-sm font-semibold">Tipp</p>
                  <p className="mt-2 leading-relaxed text-ink-soft">{b.tip}</p>
                </aside>
              )}
            </section>
          ))}

          {/* Handlungsaufforderung */}
          <div className="relative mt-16 overflow-hidden rounded-[28px] bg-night p-8 text-white sm:p-11">
            <div aria-hidden="true" className="bg-brand pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-35 blur-[70px]" />
            <p className="relative text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">{a.cta.title}</p>
            <p className="relative mt-3 max-w-xl leading-relaxed text-night-soft">{a.cta.text}</p>
            <div className="relative mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href={localePath(lang, a.cta.href)}>{a.cta.button}</ButtonLink>
              <ChevronLink href={localePath(lang, "contact")} tone="dark">
                {t.nav.cta}
              </ChevronLink>
            </div>
          </div>

          {service && (
            <Link href={localePath(lang, `services/${service.slug}`)} className="group mt-6 flex items-center justify-between gap-5 rounded-[24px] bg-mist p-6 sm:p-7">
              <span>
                <span className="block text-sm font-semibold text-ink-mute">{g.related}</span>
                <span className="mt-1 block text-[1.2rem] font-bold tracking-[-0.025em]">{service.seoEyebrow}</span>
                <span className="mt-1 block text-ink-soft">{service.price}</span>
              </span>
              <Chevron className="shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </article>

      {/* Weitere Artikel */}
      <section className="bg-mist py-24 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h3">{g.more}</h2>
            <ChevronLink href={localePath(lang, "ratgeber")}>{g.back}</ChevronLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={localePath(lang, `ratgeber/${o.slug}`)} className="group flex gap-5 rounded-[24px] bg-card p-5">
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-[16px] sm:w-32">
                  <Photo photo={o.image} alt="" sizes="128px" className="transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="min-w-0 py-1">
                  <p className="text-gradient text-sm font-semibold">{o.eyebrow}</p>
                  <p className="mt-1 text-[1.15rem] font-bold leading-snug tracking-[-0.025em]">{o.title}</p>
                  <p className="mt-2 text-sm text-ink-mute">
                    {o.readMinutes} {g.minutes}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={graph(
          articleLd(lang, { slug: a.slug, title: a.title, description: a.description, published: a.published, modified: a.modified, image: imageUrl }),
          breadcrumbLd(lang, t.nav.home, [
            { name: g.breadcrumb, path: "ratgeber" },
            { name: a.title, path: `ratgeber/${a.slug}` },
          ]),
        )}
      />
    </>
  );
}
