"use client";

import { motion } from "framer-motion";
import ButtonLink from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";
import SectionIntro from "@/components/ui/SectionIntro";
import type { Dictionary } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";
import { cn, EASE } from "@/lib/utils";

/** Festpreis-Pakete: Starter, Business (empfohlen), Enterprise. */
export default function Pricing({ lang, t }: { lang: Locale; t: Dictionary["pricing"] }) {
  return (
    <section className="bg-surface py-28 sm:py-36">
      <div className="container-x">
        <SectionIntro eyebrow={t.label} title={t.title} text={t.text} />
        <div className="mt-16 grid items-stretch gap-4 sm:gap-5 lg:grid-cols-3">
          {t.packages.map((p, i) => {
            const featured = Boolean(p.highlight);
            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-[28px] p-8 sm:p-10",
                  featured ? "bg-night text-white lg:-my-4 lg:py-14" : "bg-mist text-ink",
                )}
              >
                {featured && (
                  <>
                    <div aria-hidden="true" className="bg-brand pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-40 blur-[70px]" />
                    <span className="bg-brand relative mb-6 self-start rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      {p.highlight}
                    </span>
                  </>
                )}
                <h3 className="relative text-[1.5rem] font-bold tracking-[-0.03em]">{p.name}</h3>
                <p className={cn("relative mt-1", featured ? "text-night-soft" : "text-ink-soft")}>{p.text}</p>
                <p className="relative mt-7 flex items-baseline gap-2">
                  <span className={cn("text-[clamp(2.6rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.05em]", featured && "text-gradient")}>{p.price}</span>
                </p>
                <p className={cn("relative mt-2 text-sm", featured ? "text-night-soft" : "text-ink-mute")}>{p.note}</p>
                <ul className="relative mt-8 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", featured ? "bg-brand text-white" : "bg-ink/10 text-ink")}>
                        <IconCheck size={12} strokeWidth={2.6} />
                      </span>
                      <span className={featured ? "text-white/90" : "text-ink-soft"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto pt-10">
                  <ButtonLink
                    href={localePath(lang, i === t.packages.length - 1 ? "contact" : "estimator")}
                    variant={featured ? "light" : "primary"}
                    className="w-full justify-center"
                  >
                    {p.cta}
                  </ButtonLink>
                </div>
              </motion.article>
            );
          })}
        </div>
        <p className="mt-10 text-center text-sm text-ink-mute">{t.footnote}</p>
      </div>
    </section>
  );
}
