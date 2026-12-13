import { useId } from "react";
import { cn } from "@/lib/utils";

/** Markenverlauf: Blau → Indigo → Violett → Rosé (identisch zu --grad). */
export const GRAD_STOPS = [
  { offset: "0", color: "#2997ff" },
  { offset: "0.38", color: "#6f6bff" },
  { offset: "0.68", color: "#b45cff" },
  { offset: "1", color: "#ff6a8d" },
] as const;

/**
 * hed-it-Zeichen: ein Pfeil aus Leiterbahnen.
 * Befiederung (Erfahrung), Leiterbahnen mit Knoten (Technik),
 * Schaft und Spitze (direkter Weg zum Ziel). Raster 48 × 32.
 */
export const ARROW = {
  fletch: "M4 5L15 16L4 27",
  traces: ["M12 2L19 9", "M12 30L19 23"],
  dots: [
    { cx: 20.6, cy: 10.6 },
    { cx: 20.6, cy: 21.4 },
  ],
  shaft: "M3 16H44",
  head: "M35 7L44 16L35 25",
  stroke: 3.2,
} as const;

/** Buchstaben der Wortmarke im Raster 132 × 24. */
export const LETTERS = {
  h: "M0 0h5.2v9.4h8.6V0H19v24h-5.2v-9.4H5.2V24H0z",
  e: "M23 0h15v5.2h-9.8v4.2h8.6v5.2h-8.6v4.2H38V24H23z",
  d: "M42 0h9a12 12 0 0 1 0 24h-9zM47.2 5.2v13.6H51a6.8 6.8 0 0 0 0-13.6z",
  i: "M105 0h5.2v24H105z",
  t: "M113 0h19v5.2h-6.9V24h-5.2V5.2H113z",
} as const;

function Gradient({ id, x1, x2 }: { id: string; x1: number; x2: number }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1="0" x2={x2} y2="0">
      {GRAD_STOPS.map((s) => (
        <stop key={s.offset} offset={s.offset} stopColor={s.color} />
      ))}
    </linearGradient>
  );
}

/** Die Pfeil-Pfade (ohne <svg>), damit Wortmarke, Zeichen und Intro dieselbe Geometrie nutzen. */
export function ArrowPaths({ paint, intro = false }: { paint: string; intro?: boolean }) {
  const draw = intro ? { pathLength: 1 } : {};
  return (
    <g fill="none" stroke={paint} strokeWidth={ARROW.stroke} strokeLinecap="round" strokeLinejoin="round">
      <path className={intro ? "intro-draw d1" : undefined} d={ARROW.fletch} {...draw} />
      {ARROW.traces.map((d, i) => (
        <path key={d} className={intro ? `intro-draw d${2 + i}` : undefined} d={d} {...draw} />
      ))}
      <path className={intro ? "intro-draw d4" : "logo-shaft"} d={ARROW.shaft} {...draw} />
      <path className={intro ? "intro-draw d5" : "logo-head"} d={ARROW.head} {...draw} />
      {ARROW.dots.map((c, i) => (
        <circle key={i} className={intro ? "intro-dot" : undefined} cx={c.cx} cy={c.cy} r="2.6" fill={paint} stroke="none" />
      ))}
    </g>
  );
}

/** Zeichen allein (Pfeil im Markenverlauf). */
export function LogoMark({ className }: { className?: string }) {
  const id = `m${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 48 32" aria-hidden="true" className={cn("shrink-0 overflow-visible", className)}>
      <defs>
        <Gradient id={id} x1={2} x2={46} />
      </defs>
      <ArrowPaths paint={`url(#${id})`} />
    </svg>
  );
}

/** Wortmarke «HED»IT»: Buchstaben in Schriftfarbe, Pfeil und «IT» im Verlauf. */
export function Wordmark({ className, intro = false }: { className?: string; intro?: boolean }) {
  const id = `w${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="-1 -1 134 26"
      preserveAspectRatio="xMinYMid meet"
      aria-hidden="true"
      className={cn("aspect-[134/26] shrink-0 overflow-visible", className)}
    >
      <defs>
        <Gradient id={id} x1={66} x2={132} />
        <Gradient id={`${id}a`} x1={2} x2={46} />
      </defs>
      <g fill="currentColor" className={intro ? "intro-left" : undefined}>
        <path d={LETTERS.h} />
        <path d={LETTERS.e} />
        <path d={LETTERS.d} fillRule="evenodd" />
      </g>
      <g transform="translate(66 0) scale(0.75)">
        <g className={intro ? undefined : "logo-arrow"}>
          <ArrowPaths paint={`url(#${id}a)`} intro={intro} />
        </g>
      </g>
      <g fill={`url(#${id})`} className={intro ? "intro-right" : undefined}>
        <path d={LETTERS.i} />
        <path d={LETTERS.t} />
      </g>
    </svg>
  );
}

/** Wortmarke für den Header. */
export default function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("group/logo inline-flex items-center", tone === "dark" ? "text-ink" : "text-white", className)}>
      <Wordmark className="h-[21px] w-auto transition-colors duration-300" />
      <span className="sr-only">hed-it</span>
    </span>
  );
}

/** Wortmarke + Slogan (Footer, Marken-Abschnitt). */
export function LogoLockup({ slogan, className, size = "md", tone = "dark" }: { slogan: string; className?: string; size?: "md" | "lg"; tone?: "dark" | "light" }) {
  return (
    <span className={cn("group/logo inline-flex flex-col items-start", tone === "dark" ? "text-ink" : "text-white", className)}>
      <Wordmark className={size === "lg" ? "h-12 w-auto sm:h-16" : "h-7 w-auto"} />
      <span
        className={cn(
          "font-semibold uppercase",
          size === "lg" ? "mt-4 text-sm tracking-[0.28em] sm:text-base" : "mt-2.5 text-[0.68rem] tracking-[0.24em]",
          tone === "dark" ? "text-ink-soft" : "text-night-soft",
        )}
      >
        {slogan}
      </span>
      <span className="sr-only">hed-it – {slogan}</span>
    </span>
  );
}
