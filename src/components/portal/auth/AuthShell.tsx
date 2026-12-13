"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { ThemeCycle } from "@/components/ui/ThemeToggle";
import { localePath } from "@/lib/i18n";
import { cn, EASE, parseAccent } from "@/lib/utils";
import { ICard, ICheckCircle, ILock, ISupport } from "../icons";
import LangSwitch from "../LangSwitch";
import { usePortal } from "../PortalProvider";

/** Realistisches Foto (Unsplash-Lizenz): ruhiger Arbeitsplatz mit Laptop. */
const AUTH_PHOTO = "photo-1497215842964-222b430dc094";

export function AuthHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-8">
      <p className="mb-3 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-ink-mute">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="text-[clamp(2rem,4.4vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">{title}</h1>
      {text && <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{text}</p>}
    </div>
  );
}

function FloatingCard({ icon, title, meta, tone, className, delay }: { icon: ReactNode; title: string; meta: string; tone: string; className?: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }}
        className="flex w-[17.5rem] items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.12] p-3.5 pr-5 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
      >
        <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", tone)}>{icon}</span>
        <span className="min-w-0">
          <span className="block truncate text-[0.875rem] font-semibold">{title}</span>
          <span className="block truncate text-[0.75rem] text-white/65">{meta}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function AuthShell({ children }: { children: ReactNode }) {
  const { lang, t } = usePortal();
  const a = t.auth;
  return (
    <div className="min-h-svh bg-surface lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
      <div className="flex min-h-svh flex-col px-5 sm:px-10 lg:px-14 xl:px-20">
        <header className="flex h-20 items-center justify-between gap-4">
          <Link href={localePath(lang)} aria-label={t.common.toWebsite} className="group/logo -ml-1 rounded-lg p-1 text-ink">
            <Wordmark className="h-[20px] w-auto" />
          </Link>
          <div className="flex items-center gap-1">
            <LangSwitch />
            <ThemeCycle labels={t.common.theme} />
          </div>
        </header>

        <main id="main" className="mx-auto flex w-full max-w-[25rem] flex-1 flex-col justify-center py-8 sm:py-12">
          {children}
        </main>

        <footer className="flex flex-col gap-2 py-6 text-[0.75rem] text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5">
            <ILock size={13} />
            {a.secure}
          </span>
          <span className="flex gap-4">
            <Link href={localePath(lang, "privacy")} className="hover:text-ink">
              {lang === "de" ? "Datenschutz" : "Privacy"}
            </Link>
            <Link href={localePath(lang)} className="hover:text-ink">
              hed-it.ch
            </Link>
          </span>
        </footer>
      </div>

      <aside className="relative hidden p-3 lg:block" aria-hidden="true">
        <div className="sticky top-3 h-[calc(100svh-1.5rem)] overflow-hidden rounded-[2rem] bg-night">
          <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: EASE }}>
            <Image src={AUTH_PHOTO} alt="" fill priority sizes="55vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5" />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 opacity-80"
            style={{
              background:
                "radial-gradient(55% 45% at 15% 100%, rgba(41,151,255,0.35), transparent 70%), radial-gradient(45% 40% at 85% 100%, rgba(180,92,255,0.3), transparent 70%)",
            }}
          />

          <FloatingCard
            delay={0.35}
            className="right-10 top-[12%] xl:right-14"
            tone="bg-[#30d158]/90"
            icon={<ICheckCircle size={20} />}
            title={a.asideCards.proposal}
            meta={a.asideCards.proposalMeta}
          />
          <FloatingCard
            delay={0.5}
            className="right-24 top-[25%] xl:right-32"
            tone="bg-brand"
            icon={<ICard size={20} />}
            title={a.asideCards.invoice}
            meta={a.asideCards.invoiceMeta}
          />
          <FloatingCard
            delay={0.65}
            className="right-8 top-[38%] xl:right-12"
            tone="bg-[#0a84ff]/90"
            icon={<ISupport size={20} />}
            title={a.asideCards.ticket}
            meta={a.asideCards.ticketMeta}
          />

          <div className="absolute inset-x-0 bottom-0 p-10 xl:p-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="max-w-xl text-[clamp(2.4rem,3.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.045em] text-white"
            >
              {a.asideTitle.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {parseAccent(line).map((s, j) => (
                    <span key={j} className={s.accent ? "text-gradient" : undefined}>
                      {s.text}
                    </span>
                  ))}
                </span>
              ))}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.32 }}
              className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-white/70"
            >
              {a.asideText}
            </motion.p>
          </div>
        </div>
      </aside>
    </div>
  );
}
