"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import ButtonLink, { Chevron } from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ThemeCycle } from "@/components/ui/ThemeToggle";
import type { Dictionary, ServiceSlug } from "@/content";
import type { PhotoKey } from "@/lib/images";
import { localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const ease = [0.76, 0, 0.24, 1] as const;
const out = [0.16, 1, 0.3, 1] as const;

type NavService = { slug: ServiceSlug; title: string; number: string; image: PhotoKey };

/**
 * Vollbild-Menü: öffnet sich als Kreis aus dem Menü-Button, dunkel mit Farbschein,
 * grosse Links, Leistungs-Karten zum Wischen und Kontakt/Sprache/Darstellung unten.
 */
export default function MobileMenu({
  lang,
  t,
  theme,
  slogan,
  links,
  services,
  isActive,
  onNavigate,
  switchHref,
  loginHref,
}: {
  loginHref: string;
  lang: Locale;
  t: Dictionary["nav"];
  theme: Dictionary["theme"];
  slogan: string;
  links: { key: string; href: string; label: string }[];
  services: NavService[];
  isActive: (href: string) => boolean;
  onNavigate: () => void;
  switchHref: string;
}) {
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.menu}
      className="fixed inset-0 overflow-hidden xl:hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, transition: { duration: 0.6 } }}
    >
      {/*
        Kreis-Öffnung nur über transform: scale → läuft auf dem Grafikchip,
        dadurch auch auf Handys flüssig (statt clip-path, das jedes Bild neu zeichnet).
      */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full bg-night will-change-transform"
        style={{ width: "240vmax", height: "240vmax", right: "calc(4rem - 120vmax)", top: "calc(1.75rem - 120vmax)" }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0, transition: { duration: 0.5, delay: 0.08, ease } }}
        transition={{ duration: 0.6, ease }}
      />

      <motion.div
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.3, delay: 0.1 } }}
        exit={{ opacity: 0, transition: { duration: 0.18 } }}
      >
        {/* Farbschein als reiner Verlauf (kein Weichzeichner-Filter, keine Daueranimation) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 100%, rgba(111,107,255,0.32), transparent 70%), radial-gradient(45% 40% at 90% 95%, rgba(255,106,141,0.2), transparent 70%), radial-gradient(45% 45% at 10% 100%, rgba(41,151,255,0.22), transparent 70%)",
          }}
        />

      <div className="container-x relative flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-20 sm:pt-24">
        <nav aria-label="Mobile Navigation">
          <ul className="border-t border-white/10">
            {links.map((l, i) => {
              const active = l.key !== "home" && isActive(l.href);
              return (
                <li key={l.key} className="overflow-hidden border-b border-white/10">
                  <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-40%", opacity: 0, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.6, delay: 0.14 + i * 0.04, ease: out }}
                  >
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className="group flex min-w-0 items-center justify-between gap-3 py-[clamp(0.6rem,1.7svh,0.95rem)]"
                    >
                      <span className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                        <span className="text-gradient w-5 shrink-0 text-[0.7rem] font-bold sm:w-6">0{i + 1}</span>
                        <span className={cn("truncate text-[clamp(1.6rem,7.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.045em]", active && "text-gradient")}>{l.label}</span>
                      </span>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.08] transition-all duration-300 group-hover:bg-white group-hover:text-[#1d1d1f] group-active:scale-90 sm:h-10 sm:w-10">
                        <Chevron />
                      </span>
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, delay: 0.36, ease: out }}
          className="mt-6 sm:mt-8"
        >
          <p className="text-sm font-semibold text-night-soft">{t.services}</p>
          <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,2.75rem)] mt-3 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,2.75rem)] gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,2.75rem)] pb-1">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={localePath(lang, `services/${s.slug}`)}
                onClick={onNavigate}
                className="group relative h-28 w-[60vw] max-w-[270px] shrink-0 snap-start overflow-hidden rounded-[18px] bg-night-3 sm:h-36 sm:rounded-[20px]"
              >
                <Photo photo={s.image} alt="" sizes="270px" className="transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute inset-x-4 bottom-3">
                  <span className="text-gradient block text-[0.7rem] font-bold">{s.number}</span>
                  <span className="block text-[1.05rem] font-semibold leading-tight tracking-[-0.02em]">{s.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, delay: 0.44, ease: out }}
          className="mt-auto space-y-3 pt-8"
        >
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <ButtonLink href={localePath(lang, "contact")} size="lg" className="w-full">
              {t.cta}
            </ButtonLink>
            <Link
              href={loginHref}
              onClick={onNavigate}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white/[0.1] px-5 text-[0.95rem] font-medium text-white transition-colors hover:bg-white/[0.16]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.9" />
                <path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
              {t.login}
            </Link>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-[20px] bg-white/[0.07] p-2 pl-4">
            <a href={`mailto:${site.email}`} className="truncate text-sm font-medium text-white/80">
              {site.email}
            </a>
            <div className="flex shrink-0 items-center gap-1">
              <div className="flex rounded-full bg-white/[0.08] p-0.5 text-xs font-semibold">
                {(["de", "en"] as const).map((l) =>
                  l === lang ? (
                    <span key={l} className="rounded-full bg-white px-2.5 py-1.5 text-[#1d1d1f]">
                      {l.toUpperCase()}
                    </span>
                  ) : (
                    <Link key={l} href={switchHref} hrefLang={l} lang={l} onClick={onNavigate} className="rounded-full px-2.5 py-1.5 text-white/70">
                      {l.toUpperCase()}
                    </Link>
                  ),
                )}
              </div>
              <ThemeCycle labels={theme} className="h-9 w-9 text-white/80 hover:bg-white/10 hover:text-white" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 pt-3 text-xs text-night-soft">
            <LogoMark className="h-4 w-4" />
            {slogan}
          </div>
        </motion.div>
      </div>
      </motion.div>
    </motion.div>
  );
}
