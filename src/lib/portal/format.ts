import type { Locale } from "@/lib/i18n";

const locale = (lang: Locale) => (lang === "de" ? "de-CH" : "en-GB");

/** CHF 1’234.50 (Schweizer Schreibweise). */
export function chf(value: number, lang: Locale, opts: { decimals?: boolean; prefix?: boolean } = {}) {
  const { decimals = true, prefix = true } = opts;
  const formatted = new Intl.NumberFormat("de-CH", {
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(value);
  void lang;
  return prefix ? `CHF ${formatted}` : formatted;
}

export function date(value: string | undefined, lang: Locale, style: "short" | "long" = "short") {
  if (!value) return "–";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "–";
  return d.toLocaleDateString(locale(lang), style === "long" ? { day: "numeric", month: "long", year: "numeric" } : { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function time(value: string | undefined, lang: Locale) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString(locale(lang), { hour: "2-digit", minute: "2-digit" });
}

export function dateTime(value: string | undefined, lang: Locale) {
  if (!value) return "–";
  return `${date(value, lang)}, ${time(value, lang)}`;
}

export function relative(value: string | undefined, lang: Locale, t: { justNow: string; minutes: string; hours: string; yesterday: string; days: string }) {
  if (!value) return "";
  const diff = Date.now() - new Date(value).getTime();
  if (Number.isNaN(diff)) return "";
  const min = Math.floor(diff / 60_000);
  if (min < 1) return t.justNow;
  if (min < 60) return t.minutes.replace("{n}", String(min));
  const h = Math.floor(min / 60);
  if (h < 24) return t.hours.replace("{n}", String(h));
  const d = Math.floor(h / 24);
  if (d === 1) return t.yesterday;
  if (d < 7) return t.days.replace("{n}", String(d));
  return date(value, lang);
}

/** Ganze Tage bis zum Datum (negativ = vergangen). */
export function daysUntil(value: string | undefined) {
  if (!value) return null;
  const target = new Date(value);
  if (Number.isNaN(target.getTime())) return null;
  const a = new Date();
  a.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - a.getTime()) / 86_400_000);
}

export function initials(first?: string, last?: string, fallback = "") {
  const i = `${(first ?? "").trim().charAt(0)}${(last ?? "").trim().charAt(0)}`.toUpperCase();
  return i || fallback.slice(0, 2).toUpperCase();
}

export function fileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
