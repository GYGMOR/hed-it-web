"use client";

import { motion } from "framer-motion";
import SectionIntro from "@/components/ui/SectionIntro";
import type { Dictionary } from "@/content";
import { EASE } from "@/lib/utils";

/** Kundenstimmen auf Schwarz mit Fluent-Licht. */
export default function Testimonials({ t }: { t: Dictionary["testimonials"] }) {
  return (
    <section className="bg-night py-28 text-white sm:py-36">
      <div className="container-x">
        <SectionIntro eyebrow={t.label} title={t.title} text={t.text} tone="dark" />
        <div className="mt-16 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {t.items.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              className="reveal-light relative flex flex-col rounded-[28px] bg-night-3 p-8 sm:p-10"
            >
              <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="shrink-0">
                <defs>
                  <linearGradient id={`q${i}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#2997ff" />
                    <stop offset="1" stopColor="#b45cff" />
                  </linearGradient>
                </defs>
                <path
                  fill={`url(#q${i})`}
                  d="M0 26V15.6C0 6.8 4.6 1.6 13.4 0l1.4 3.6C9.6 5 7.4 8 7.2 12.4H14V26H0Zm19.2 0V15.6C19.2 6.8 23.8 1.6 32.6 0L34 3.6c-5.2 1.4-7.4 4.4-7.6 8.8h6.8V26H19.2Z"
                />
              </svg>
              <blockquote className="mt-6 text-[1.2rem] font-medium leading-[1.5] tracking-[-0.015em] text-white/90">{q.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-10">
                <span className="bg-brand grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold">{q.initials}</span>
                <span>
                  <span className="block font-semibold">{q.name}</span>
                  <span className="block text-sm text-night-soft">{q.role}</span>
                </span>
              </figcaption>
              <div className="mt-6 flex gap-1 text-[#ffd60a]" aria-label="5/5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z" />
                  </svg>
                ))}
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
