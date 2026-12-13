"use client";

import { motion, type Variants } from "framer-motion";
import { ARROW, GRAD_STOPS } from "@/components/brand/Logo";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import type { Dictionary } from "@/content";
import { EASE } from "@/lib/utils";

const draw = (delay: number, duration = 0.9): Variants => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration, delay, ease: EASE }, opacity: { duration: 0.01, delay } } },
});
const pop = (delay: number): Variants => ({
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 14, delay } },
});

/** Positionen der Beschriftungen (in % der Zeichenfläche) und Verbindungslinien. */
const callouts = [
  { left: "0%", top: "86%", align: "left" as const },
  { left: "22%", top: "0%", align: "left" as const },
  { left: "40%", top: "86%", align: "left" as const },
  { left: "74%", top: "0%", align: "left" as const },
];

/** «Unser Zeichen»: Der Pfeil aus Leiterbahnen zeichnet sich beim Scrollen. */
export default function BrandStory({ t }: { t: Dictionary["brand"] }) {
  return (
    <section className="overflow-hidden bg-mist py-28 sm:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <motion.div className="relative mx-auto w-full max-w-[520px] py-14" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
          <div aria-hidden="true" className="bg-brand absolute inset-[22%] rounded-full opacity-25 blur-[80px]" />
          <svg viewBox="0 0 48 32" className="relative w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="brand-arrow" gradientUnits="userSpaceOnUse" x1="2" y1="0" x2="46" y2="0">
                {GRAD_STOPS.map((s) => (
                  <stop key={s.offset} offset={s.offset} stopColor={s.color} />
                ))}
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#brand-arrow)" strokeWidth={ARROW.stroke} strokeLinecap="round" strokeLinejoin="round">
              <motion.path d={ARROW.fletch} variants={draw(0.1)} />
              {ARROW.traces.map((d) => (
                <motion.path key={d} d={d} variants={draw(0.35, 0.6)} />
              ))}
              <motion.path d={ARROW.shaft} variants={draw(0.55, 1)} />
              <motion.path d={ARROW.head} variants={draw(1.25, 0.5)} />
            </g>
            {ARROW.dots.map((c, i) => (
              <motion.circle key={i} cx={c.cx} cy={c.cy} r="2.6" fill="url(#brand-arrow)" variants={pop(0.85 + i * 0.08)} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
            ))}
          </svg>
          {t.parts.map((p, i) => (
            <motion.span
              key={p.title}
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 1.3 + i * 0.1, ease: EASE } } }}
              className="absolute whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-[0.78rem] font-semibold tracking-[-0.01em] text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.3)] sm:text-sm"
              style={{ left: callouts[i].left, top: callouts[i].top }}
            >
              <span className="text-gradient">0{i + 1}</span> {p.title}
            </motion.span>
          ))}
        </motion.div>

        <div>
          <SectionIntro eyebrow={t.label} title={t.title} text={t.text} align="left" />
          <RevealGroup as="ul" className="mt-10 grid gap-3 sm:grid-cols-2" stagger={0.08}>
            {t.parts.map((p, i) => (
              <RevealItem as="li" key={p.title} className="rounded-[18px] bg-card p-5">
                <span className="flex items-center gap-3">
                  <span className="bg-brand grid h-7 w-7 shrink-0 place-items-center rounded-[8px] text-xs font-bold text-white">{i + 1}</span>
                  <span className="font-semibold tracking-[-0.015em]">{p.title}</span>
                </span>
                <span className="mt-2 block text-[0.95rem] leading-relaxed text-ink-soft">{p.text}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
