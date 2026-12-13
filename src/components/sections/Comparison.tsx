"use client";

import { motion } from "framer-motion";
import { IconCheck, IconMinus, IconX } from "@/components/ui/Icons";
import SectionIntro from "@/components/ui/SectionIntro";
import type { Dictionary, Mark } from "@/content";
import { cn, EASE } from "@/lib/utils";

function Cell({ mark, label, featured }: { mark: Mark; label: string; featured?: boolean }) {
  const Icon = mark === "yes" ? IconCheck : mark === "no" ? IconX : IconMinus;
  return (
    <span
      title={label}
      className={cn(
        "mx-auto grid h-8 w-8 place-items-center rounded-full",
        mark === "yes" && (featured ? "bg-brand text-white" : "bg-[#30d158]/15 text-[#1f9d55]"),
        mark === "partial" && "bg-[#ff9f0a]/15 text-[#c26a00]",
        mark === "no" && "bg-ink/[0.06] text-ink-mute",
      )}
    >
      <Icon size={16} strokeWidth={2.4} />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Vergleich hed-it vs. grosse Agentur vs. Freelancer-Plattform. */
export default function Comparison({ t }: { t: Dictionary["comparison"] }) {
  return (
    <section className="bg-surface py-28 sm:py-36">
      <div className="container-x">
        <SectionIntro eyebrow={t.label} title={t.title} text={t.text} />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-[28px] bg-mist"
        >
          <div className="no-scrollbar overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <caption className="sr-only">{t.title.replace(/\*/g, "").replace(/\n/g, " ")}</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[40%] px-6 py-6 text-sm font-semibold text-ink-mute sm:px-8">
                    {t.feature}
                  </th>
                  {t.columns.map((c, i) => (
                    <th key={c} scope="col" className={cn("px-3 py-6 text-center text-[0.95rem] font-semibold tracking-[-0.015em]", i === 0 ? "text-ink" : "text-ink-soft")}>
                      {i === 0 ? <span className="text-gradient">{c}</span> : c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row, r) => (
                  <motion.tr
                    key={row.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + r * 0.05 }}
                    className="border-t border-line/70"
                  >
                    <th scope="row" className="px-6 py-4 text-[0.98rem] font-medium tracking-[-0.01em] text-ink sm:px-8">
                      {row.label}
                    </th>
                    {row.marks.map((m, i) => (
                      <td key={i} className={cn("px-3 py-4 text-center", i === 0 && "bg-card/60")}>
                        <Cell mark={m} label={t.legend[m]} featured={i === 0} />
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-mute">
          {(["yes", "partial", "no"] as Mark[]).map((m) => (
            <span key={m} className="flex items-center gap-2">
              <span className="scale-75">
                <Cell mark={m} label={t.legend[m]} />
              </span>
              {t.legend[m]}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
