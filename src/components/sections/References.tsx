"use client";

import { motion } from "framer-motion";
import Photo from "@/components/ui/Photo";
import type { Reference } from "@/content";
import { cn, EASE } from "@/lib/utils";

/** Browserfenster mit dem Screenshot der Kundenwebsite. */
export function BrowserShot({ r, sizes, className }: { r: Reference; sizes: string; className?: string }) {
  const host = r.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className={cn("overflow-hidden rounded-[18px] bg-mist shadow-[0_40px_90px_-40px_rgba(0,0,0,0.45)] ring-1 ring-line", className)}>
      <div className="flex h-9 items-center gap-1.5 px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-card px-3 py-0.5 text-[0.7rem] text-ink-mute">{host}</span>
        <span className="w-10" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo
          photo={r.image}
          alt={r.title}
          sizes={sizes}
          className="object-top transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

/** Raster mit allen Referenzen (Startseite & Referenzen-Seite). */
export default function ReferencesGrid({ items, visit, client }: { items: Reference[]; visit: string; client: string }) {
  return (
    <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
      {items.map((r, i) => (
        <motion.article
          key={r.slug}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: (i % 2) * 0.12, ease: EASE }}
          className={cn("group", i % 2 === 1 && "md:mt-24")}
        >
          <a href={r.url} target="_blank" rel="noopener noreferrer" data-cursor={visit} aria-label={`${r.client}: ${visit}`} className="block">
            <BrowserShot r={r} sizes="(min-width: 768px) 50vw, 100vw" />
          </a>
          <div className="mt-7 px-1">
            <p className="flex flex-wrap items-center gap-x-2 text-sm font-semibold text-ink-mute">
              <span>
                {client}: {r.client}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-gradient">{r.industry}</span>
            </p>
            <h3 className="mt-2 text-[1.6rem] font-bold leading-tight tracking-[-0.035em] sm:text-[1.9rem]">{r.title}</h3>
            <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{r.text}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {r.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-medium text-ink-soft">
                  {tag}
                </span>
              ))}
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-link hover:underline hover:underline-offset-4">
                {visit}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
