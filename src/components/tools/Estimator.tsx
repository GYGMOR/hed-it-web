"use client";

import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";
import {
  calculate,
  carePrice,
  clientDiscount,
  defaultConfig,
  extraIds,
  extraPrice,
  formatCHF,
  hostingPrice,
  LANGUAGE_PRICE,
  MAX_LANGUAGES,
  sitePrice,
  type CareId,
  type ClientType,
  type Config,
  type HostingId,
  type SiteType,
} from "@/lib/pricing";
import { site } from "@/lib/site";
import { cn, EASE } from "@/lib/utils";

export const PREFILL_KEY = "hedit-prefill";
const STORE_KEY = "hedit-calculator";

/** Index in t.contact.form.interestOptions */
const interestBySite: Record<SiteType, number> = { landing: 0, business: 0, shop: 1, webapp: 2 };

function AnimatedCHF({ value, lang }: { value: number; lang: Locale }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => formatCHF(Math.round(v), lang));
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.8, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

function Tick({ on, round = true }: { on: boolean; round?: boolean }) {
  return (
    <span className={cn("grid h-6 w-6 shrink-0 place-items-center transition-all duration-300", round ? "rounded-full" : "rounded-[7px]", on ? "bg-brand text-white" : "ring-1 ring-line")}>
      {on && (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

function Section({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-10 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4" aria-hidden="true">
        <span className="text-gradient text-sm font-bold tabular-nums">{String(n).padStart(2, "0")}</span>
        <span className="text-[1.5rem] font-bold tracking-[-0.03em] sm:text-[1.75rem]">{title}</span>
      </div>
      {hint && <p className="mt-1 pl-9 text-sm text-ink-soft">{hint}</p>}
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

function Option({
  on,
  onClick,
  title,
  text,
  aside,
  role = "radio",
}: {
  on: boolean;
  onClick: () => void;
  title: string;
  text: string;
  aside: string;
  role?: "radio" | "checkbox";
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={on}
      onClick={onClick}
      className={cn(
        "flex h-full w-full items-start gap-4 rounded-[20px] p-5 text-left transition-all duration-300",
        on ? "bg-ink text-surface shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" : "bg-mist hover:bg-line/70",
      )}
    >
      <Tick on={on} round={role === "radio"} />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">{title}</span>
          <span className={cn("text-sm font-semibold tabular-nums", on ? "text-surface/80" : "text-ink")}>{aside}</span>
        </span>
        <span className={cn("mt-1 block text-sm leading-snug", on ? "text-surface/70" : "text-ink-soft")}>{text}</span>
      </span>
    </button>
  );
}

export default function Estimator({ lang, t, interestOptions }: { lang: Locale; t: Dictionary["estimator"]; interestOptions: string[] }) {
  const router = useRouter();
  const [c, setC] = useState<Config>(defaultConfig);
  const summaryRef = useRef<HTMLDivElement>(null);
  const configRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);

  // Mobile Preisleiste nur zeigen, solange man konfiguriert und die Zusammenfassung nicht sichtbar ist
  useEffect(() => {
    const cfg = configRef.current;
    const sum = summaryRef.current;
    if (!cfg || !sum) return;
    let inConfig = false;
    let inSummary = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cfg) inConfig = e.isIntersecting;
        if (e.target === sum) inSummary = e.isIntersecting;
      }
      setBar(inConfig && !inSummary);
    });
    io.observe(cfg);
    io.observe(sum);
    return () => io.disconnect();
  }, []);

  const toSummary = () => {
    const el = summaryRef.current;
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const r = useMemo(() => calculate(c), [c]);
  const chf = (v: number) => `CHF ${formatCHF(v, lang)}`;

  // Konfiguration für den nächsten Besuch merken (nur lokal im Browser)
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE_KEY);
      if (saved) setC({ ...defaultConfig, ...JSON.parse(saved) });
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(c));
    } catch {}
  }, [c]);

  const set = <K extends keyof Config>(k: K, v: Config[K]) => setC((cur) => ({ ...cur, [k]: v }));

  const summaryLines = () => {
    const lines: [string, string][] = [
      [`${t.lines.base}: ${t.sites[c.site].title}`, `${r.from ? `${t.from} ` : ""}${chf(r.base)}`],
    ];
    if (r.languages) lines.push([`${t.lines.languages} (${c.languages - 1})`, `+ ${chf(r.languages)}`]);
    c.extras.forEach((id) => lines.push([t.extras[id].title, `+ ${chf(extraPrice[id])}`]));
    if (r.discount) lines.push([`${t.lines.discount}: ${t.clients[c.client].title}`, `− ${chf(r.discount)}`]);
    return lines;
  };

  const send = () => {
    const recurring = [r.yearly ? `${t.lines.hosting}: ${chf(r.yearly)} ${t.perYear}` : "", r.monthly ? `${t.lines.care} ${t.care[c.care].title}: ${chf(r.monthly)} ${t.perMonth}` : ""].filter(Boolean);
    const message = [
      t.prefillIntro,
      ...summaryLines().map(([k, v]) => `• ${k}: ${v}`),
      `= ${t.resultLabel}: ${r.from ? `${t.from} ` : ""}${chf(r.once)}`,
      ...recurring.map((x) => `• ${x}`),
      "",
    ].join("\n");
    const interests = [interestOptions[interestBySite[c.site]]];
    if (c.hosting === "hosting") interests.push(interestOptions[3]);
    if (c.extras.includes("seo")) interests.push(interestOptions[4]);
    try {
      sessionStorage.setItem(PREFILL_KEY, JSON.stringify({ interests, message }));
    } catch {}
    router.push(localePath(lang, "contact"));
  };

  const printPdf = () => {
    const w = window.open("", "_blank", "width=820,height=1000");
    if (!w) return;
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const rows = summaryLines()
      .map(([k, v]) => `<tr><td>${esc(k)}</td><td class="r">${esc(v)}</td></tr>`)
      .join("");
    const date = new Intl.DateTimeFormat(lang === "de" ? "de-CH" : "en-GB", { dateStyle: "long" }).format(new Date());
    w.document.write(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(t.pdfTitle)} – ${site.name}</title>
<style>
*{box-sizing:border-box}body{font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;color:#1d1d1f;margin:48px}
h1{font-size:28px;letter-spacing:-.03em;margin:28px 0 4px}p{margin:0;color:#6e6e73}.brand{font-weight:800;font-size:22px;letter-spacing:-.02em}
.brand span{background:linear-gradient(92deg,#2997ff,#6f6bff,#b45cff,#ff6a8d);-webkit-background-clip:text;background-clip:text;color:transparent}
table{width:100%;border-collapse:collapse;margin-top:28px}td{padding:10px 0;border-bottom:1px solid #e5e5ea}.r{text-align:right;white-space:nowrap}
.total td{font-weight:700;font-size:20px;border-bottom:2px solid #1d1d1f}.muted{color:#6e6e73;font-size:13px;margin-top:28px}
</style></head><body>
<div class="brand">HED<span>»IT</span></div><p>${esc(site.owner)} · ${site.address.street ? `${esc(site.address.street)}, ` : ""}${esc(site.address.zip)} ${esc(site.address.city)}<br>${esc(site.domain)} · ${esc(site.email)}${site.phone ? ` · ${esc(site.phone)}` : ""}</p>
<h1>${esc(t.pdfTitle)}</h1><p>${esc(t.pdfDate)} ${date}</p>
<table>${rows}
<tr class="total"><td>${esc(t.resultLabel)}</td><td class="r">${r.from ? `${esc(t.from)} ` : ""}${chf(r.once)}</td></tr>
${r.yearly ? `<tr><td>${esc(t.lines.hosting)}</td><td class="r">${chf(r.yearly)} ${esc(t.perYear)}</td></tr>` : ""}
${r.monthly ? `<tr><td>${esc(t.lines.care)}: ${esc(t.care[c.care].title)}</td><td class="r">${chf(r.monthly)} ${esc(t.perMonth)}</td></tr>` : ""}
<tr><td>${esc(t.duration)}</td><td class="r">${r.weeks[0]}–${r.weeks[1]} ${esc(t.weeks)}</td></tr>
</table>
<p class="muted">${esc(t.note)} ${esc(t.guarantee)}</p>
<script>window.onload=function(){window.print()}</script>
</body></html>`);
    w.document.close();
  };

  return (
    <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
      {/* Konfiguration */}
      <div ref={configRef} className="space-y-10 rounded-[32px] bg-card p-6 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.35)] sm:p-10">
        <Section n={1} title={t.sections.client}>
          <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={t.sections.client}>
            {(Object.keys(clientDiscount) as ClientType[]).map((id) => (
              <Option
                key={id}
                on={c.client === id}
                onClick={() => set("client", id)}
                title={t.clients[id].title}
                text={t.clients[id].text}
                aside={clientDiscount[id] ? `−${clientDiscount[id] * 100}%` : t.standard}
              />
            ))}
          </div>
        </Section>

        <Section n={2} title={t.sections.site}>
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={t.sections.site}>
            {(Object.keys(sitePrice) as SiteType[]).map((id) => (
              <Option
                key={id}
                on={c.site === id}
                onClick={() => set("site", id)}
                title={t.sites[id].title}
                text={t.sites[id].text}
                aside={`${sitePrice[id].from ? `${t.from} ` : ""}${chf(sitePrice[id].price)}`}
              />
            ))}
          </div>
        </Section>

        <Section n={3} title={t.sections.languages} hint={t.languagesHint.replace("{price}", chf(LANGUAGE_PRICE))}>
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center rounded-full bg-mist p-1.5">
              <button
                type="button"
                onClick={() => set("languages", Math.max(1, c.languages - 1))}
                disabled={c.languages <= 1}
                aria-label={t.fewer}
                className="grid h-11 w-11 place-items-center rounded-full text-xl font-medium transition-colors hover:bg-card disabled:opacity-30"
              >
                −
              </button>
              <output aria-live="polite" className="w-14 text-center text-[1.6rem] font-bold tabular-nums tracking-[-0.03em]">
                {c.languages}
              </output>
              <button
                type="button"
                onClick={() => set("languages", Math.min(MAX_LANGUAGES, c.languages + 1))}
                disabled={c.languages >= MAX_LANGUAGES}
                aria-label={t.more}
                className="grid h-11 w-11 place-items-center rounded-full text-xl font-medium transition-colors hover:bg-card disabled:opacity-30"
              >
                +
              </button>
            </div>
            <span className="text-ink-soft">{c.languages === 1 ? t.languageOne : t.languageMany}</span>
          </div>
        </Section>

        <Section n={4} title={t.sections.extras} hint={t.extrasHint}>
          <div className="grid gap-3 sm:grid-cols-2">
            {extraIds.map((id) => {
              const on = c.extras.includes(id);
              return (
                <Option
                  key={id}
                  role="checkbox"
                  on={on}
                  onClick={() => set("extras", on ? c.extras.filter((x) => x !== id) : [...c.extras, id])}
                  title={t.extras[id].title}
                  text={t.extras[id].text}
                  aside={`+ ${chf(extraPrice[id])}`}
                />
              );
            })}
          </div>
        </Section>

        <Section n={5} title={t.sections.hosting}>
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={t.sections.hosting}>
            {(Object.keys(hostingPrice) as HostingId[]).map((id) => (
              <Option
                key={id}
                on={c.hosting === id}
                onClick={() => set("hosting", id)}
                title={t.hosting[id].title}
                text={t.hosting[id].text}
                aside={`${chf(hostingPrice[id])} ${t.perYear}`}
              />
            ))}
          </div>
        </Section>

        <Section n={6} title={t.sections.care}>
          <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={t.sections.care}>
            {(Object.keys(carePrice) as CareId[]).map((id) => (
              <Option
                key={id}
                on={c.care === id}
                onClick={() => set("care", id)}
                title={t.care[id].title}
                text={t.care[id].text}
                aside={`${chf(carePrice[id])} ${t.perMonth}`}
              />
            ))}
          </div>
        </Section>
      </div>

      {/* Zusammenfassung */}
      <div ref={summaryRef} className="lg:sticky lg:top-24">
        <div className="relative overflow-hidden rounded-[32px] bg-night p-7 text-white sm:p-9">
          <div aria-hidden="true" className="bg-brand pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-35 blur-[70px]" />
          <p className="relative text-sm font-semibold text-night-soft">{t.resultLabel}</p>
          <p className="relative mt-2 text-[clamp(2.6rem,6vw,3.4rem)] font-bold leading-none tracking-[-0.05em]">
            {r.from && <span className="mr-2 text-lg font-semibold text-night-soft">{t.from}</span>}
            <span className="text-gradient">
              CHF <AnimatedCHF value={r.once} lang={lang} />
            </span>
          </p>
          <div className="relative mt-3 space-y-0.5 text-[0.95rem] text-white/80">
            <AnimatePresence initial={false}>
              {r.yearly > 0 && (
                <motion.p key="y" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  + {chf(r.yearly)} {t.perYear} {t.lines.hosting}
                </motion.p>
              )}
              {r.monthly > 0 && (
                <motion.p key="m" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  + {chf(r.monthly)} {t.perMonth} {t.lines.care}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <ul className="relative mt-7 divide-y divide-white/10 border-y border-white/10 text-[0.92rem]">
            <AnimatePresence initial={false}>
              {summaryLines().map(([k, v]) => (
                <motion.li
                  key={k}
                  layout
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex justify-between gap-4 py-2.5"
                >
                  <span className="text-white/75">{k}</span>
                  <span className="shrink-0 font-medium tabular-nums">{v}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="relative mt-4 flex justify-between text-[0.92rem]">
            <span className="text-white/75">{t.duration}</span>
            <span className="font-medium">
              {r.weeks[0]}–{r.weeks[1]} {t.weeks}
            </span>
          </p>

          <button
            type="button"
            onClick={send}
            className="relative mt-8 h-12 w-full rounded-full bg-white font-medium text-[#1d1d1f] transition-[background-color,transform] duration-300 hover:bg-[#e8e8ed] active:scale-[0.98]"
          >
            {t.send}
          </button>
          <button
            type="button"
            onClick={printPdf}
            className="relative mt-3 h-11 w-full rounded-full border border-white/20 font-medium text-white/90 transition-colors hover:bg-white/10"
          >
            {t.pdf}
          </button>
          {site.phone && (
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="relative mt-5 block text-center text-sm text-white/70 hover:text-white">
              {t.call} {site.phone}
            </a>
          )}
        </div>
        <p className="mt-4 px-2 text-sm leading-relaxed text-ink-mute">
          <strong className="font-semibold text-ink">{t.guaranteeTitle}</strong> {t.guarantee} {t.note}
        </p>
      </div>

      {/* Mobile: Preisleiste */}
      <motion.div
        initial={false}
        animate={bar ? { y: 0, opacity: 1 } : { y: 90, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        aria-hidden={!bar}
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-between gap-3 rounded-full bg-card/95 py-2 pl-5 pr-2 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] ring-1 ring-line backdrop-blur-xl lg:hidden"
      >
        <span className="min-w-0">
          <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ink-mute">{t.resultLabel}</span>
          <span className="block truncate text-lg font-bold tracking-[-0.03em]">
            {r.from ? `${t.from} ` : ""}CHF <AnimatedCHF value={r.once} lang={lang} />
          </span>
        </span>
        <button type="button" tabIndex={bar ? 0 : -1} onClick={toSummary} className="h-10 shrink-0 rounded-full bg-blue px-5 text-sm font-medium text-white">
          {t.showSummary}
        </button>
      </motion.div>
    </div>
  );
}
