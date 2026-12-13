"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn, EASE } from "@/lib/utils";
import { IAlert, IRefresh, IX } from "./icons";

/* ---------- Buttons ---------- */

type BtnVariant = "primary" | "blue" | "secondary" | "ghost" | "danger" | "outline";
type BtnSize = "sm" | "md" | "lg";

const btnBase =
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow,transform,opacity] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45";
const btnVariants: Record<BtnVariant, string> = {
  primary: "bg-ink text-surface hover:opacity-90",
  blue: "bg-blue text-white hover:bg-blue-hover",
  secondary: "bg-ink/[0.06] text-ink hover:bg-ink/[0.1]",
  outline: "text-ink ring-1 ring-inset ring-line hover:bg-ink/[0.04]",
  ghost: "text-ink-soft hover:bg-ink/[0.06] hover:text-ink",
  danger: "bg-[var(--p-red-bg)] text-[var(--p-red)] hover:brightness-95",
};
const btnSizes: Record<BtnSize, string> = {
  sm: "h-8 px-3.5 text-[0.8125rem]",
  md: "h-10 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

export function btnClass(variant: BtnVariant = "primary", size: BtnSize = "md", className?: string) {
  return cn(btnBase, btnVariants[variant], btnSizes[size], className);
}

export function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("animate-spin", className ?? "h-4 w-4")}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: BtnSize; loading?: boolean };

export const Btn = forwardRef<HTMLButtonElement, BtnProps>(function Btn({ variant = "primary", size = "md", loading, className, children, disabled, type = "button", ...rest }, ref) {
  return (
    <button ref={ref} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={btnClass(variant, size, className)} {...rest}>
      {loading && <Spinner />}
      {children}
    </button>
  );
});

export function BtnLink({ href, variant = "primary", size = "md", className, children, external }: { href: string; variant?: BtnVariant; size?: BtnSize; className?: string; children: ReactNode; external?: boolean }) {
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={btnClass(variant, size, className)}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={btnClass(variant, size, className)}>
      {children}
    </Link>
  );
}

export function IconBtn({ label, className, children, size = "md", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; size?: "sm" | "md" | "lg" }) {
  return (
    <button type="button" aria-label={label} title={label} className={cn("grid shrink-0 place-items-center", size === "sm" ? "h-7 w-7" : size === "lg" ? "h-10 w-10" : "h-9 w-9", " rounded-full text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink disabled:opacity-40", className)} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Layout ---------- */

export function PageHeader({ eyebrow, title, text, actions }: { eyebrow?: string; title: string; text?: string; actions?: ReactNode }) {
  return (
    <header className="flex flex-col gap-5 pb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
      <div className="min-w-0">
        {eyebrow && <p className="mb-2 text-[0.8125rem] font-semibold text-ink-mute">{eyebrow}</p>}
        <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-ink-soft sm:text-[1.0625rem]">{text}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Card({ className, children, as: Tag = "div" }: { className?: string; children: ReactNode; as?: "div" | "section" | "article" | "li" }) {
  return <Tag className={cn("rounded-[1.5rem] bg-card ring-1 ring-line/60", className)}>{children}</Tag>;
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h2 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">{children}</h2>
      {action}
    </div>
  );
}

/* ---------- Status ---------- */

export type Tone = "green" | "orange" | "red" | "blue" | "violet" | "gray";

/** Statische Klassen (Tailwind erkennt keine zusammengesetzten Namen). */
export const toneClass: Record<Tone, string> = {
  green: "bg-[var(--p-green-bg)] text-[var(--p-green)]",
  orange: "bg-[var(--p-orange-bg)] text-[var(--p-orange)]",
  red: "bg-[var(--p-red-bg)] text-[var(--p-red)]",
  blue: "bg-[var(--p-blue-bg)] text-[var(--p-blue)]",
  violet: "bg-[var(--p-violet-bg)] text-[var(--p-violet)]",
  gray: "bg-[var(--p-gray-bg)] text-[var(--p-gray)]",
};

export function Pill({ tone = "gray", children, className, dot = true }: { tone?: Tone; children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span className={cn("inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[0.75rem] font-semibold", toneClass[tone], className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}

export function Count({ n, className }: { n: number; className?: string }) {
  if (!n) return null;
  return <span className={cn("grid h-5 min-w-5 place-items-center rounded-full bg-[var(--p-red)] px-1.5 text-[0.6875rem] font-bold text-white tabular-nums", className)}>{n > 99 ? "99+" : n}</span>;
}

export function Avatar({ text, className, tone = "brand" }: { text: string; className?: string; tone?: "brand" | "ink" }) {
  return (
    <span aria-hidden="true" className={cn("grid shrink-0 place-items-center rounded-full font-semibold", tone === "brand" ? "bg-brand text-white" : "bg-ink text-surface", className ?? "h-9 w-9 text-[0.8125rem]")}>
      {text}
    </span>
  );
}

/* ---------- Formular ---------- */

const control =
  "w-full rounded-xl border border-line bg-surface px-4 text-[0.9375rem] text-ink placeholder:text-ink-mute/80 transition-[border-color,box-shadow] duration-200 hover:border-ink/25 focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue/15 disabled:opacity-60 aria-[invalid=true]:border-[var(--p-red)] aria-[invalid=true]:focus:ring-[var(--p-red-bg)]";

export function Field({ label, hint, error, children, htmlFor, optional, className }: { label: string; hint?: ReactNode; error?: string; children: ReactNode; htmlFor: string; optional?: string; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-3 text-[0.8125rem] font-medium text-ink">
        <span>{label}</span>
        {optional && <span className="text-[0.75rem] font-normal text-ink-mute">{optional}</span>}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] text-[var(--p-red)]">
          <IAlert size={14} />
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="mt-1.5 text-[0.8125rem] leading-snug text-ink-mute">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { inputSize?: "sm" | "md" }>(function Input({ className, inputSize, ...rest }, ref) {
  return <input ref={ref} className={cn(control, inputSize === "sm" ? "h-10" : "h-12", className)} {...rest} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...rest }, ref) {
  return <textarea ref={ref} className={cn(control, "min-h-[7.5rem] resize-y py-3 leading-relaxed", className)} {...rest} />;
});

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={cn(control, "h-12 cursor-pointer appearance-none pr-10", className)} {...rest}>
        {children}
      </select>
      <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2 text-ink-mute">
        <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Checkbox({ checked, onChange, children, id, invalid }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; id: string; invalid?: boolean }) {
  return (
    <label htmlFor={id} className="group flex cursor-pointer items-start gap-3 text-[0.875rem] leading-snug text-ink-soft">
      <span className="relative mt-0.5 grid h-5 w-5 shrink-0 place-items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={invalid || undefined}
          className={cn(
            "peer h-5 w-5 cursor-pointer appearance-none rounded-md border bg-surface transition-colors checked:border-blue checked:bg-blue focus-visible:ring-4 focus-visible:ring-blue/20",
            invalid ? "border-[var(--p-red)]" : "border-line group-hover:border-ink/30",
          )}
        />
        <svg viewBox="0 0 12 10" aria-hidden="true" className="pointer-events-none absolute h-2.5 w-3 text-white opacity-0 transition-opacity peer-checked:opacity-100">
          <path d="m1 5 3.2 3L11 1.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{children}</span>
    </label>
  );
}

export function Toggle({ checked, onChange, label, id }: { checked: boolean; onChange: (v: boolean) => void; label: string; id: string }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-[1.9rem] w-[3.15rem] shrink-0 rounded-full transition-colors duration-300", checked ? "bg-[#34c759]" : "bg-ink/15")}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 600, damping: 36 }}
        className={cn("absolute top-[3px] h-6 w-6 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.25)]", checked ? "right-[3px]" : "left-[3px]")}
      />
    </button>
  );
}

/* ---------- Filter (Segmente) ---------- */

export function Segmented<T extends string>({ value, onChange, options, label, size = "md" }: { value: T; onChange: (v: T) => void; options: { id: T; label: string; count?: number }[]; label: string; size?: "sm" | "md" }) {
  const id = useId();
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar -mx-1 flex max-w-full gap-1 overflow-x-auto px-1 py-0.5">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative flex shrink-0 items-center gap-2 rounded-full font-medium transition-colors",
              size === "sm" ? "h-8 px-3 text-[0.8125rem]" : "h-9 px-4 text-[0.875rem]",
              active ? "text-surface" : "text-ink-soft hover:bg-ink/[0.05] hover:text-ink",
            )}
          >
            {active && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
            <span className="relative">{o.label}</span>
            {o.count !== undefined && (
              <span className={cn("relative rounded-full px-1.5 text-[0.75rem] tabular-nums", active ? "bg-surface/20" : "bg-ink/[0.07]")}>{o.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Zustände ---------- */

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-ink/[0.06]", className)} />;
}

export function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <Card key={i} className="flex items-center gap-4 p-5">
          <Skeleton className="h-11 w-11 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
          <Skeleton className="hidden h-8 w-24 rounded-full sm:block" />
        </Card>
      ))}
    </div>
  );
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center px-6 py-14 text-center sm:py-20">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink/[0.05] text-ink-soft">{icon}</span>
      <h3 className="mt-5 text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
      {text && <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </Card>
  );
}

export function ErrorState({ title, text, retry, onRetry }: { title: string; text: string; retry: string; onRetry: () => void }) {
  return (
    <Card className="flex flex-col items-center px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--p-red-bg)] text-[var(--p-red)]">
        <IAlert size={26} />
      </span>
      <h3 className="mt-5 text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">{text}</p>
      <Btn variant="secondary" className="mt-6" onClick={onRetry}>
        <IRefresh size={16} />
        {retry}
      </Btn>
    </Card>
  );
}

export function Notice({ tone = "blue", children, icon }: { tone?: Tone; children: ReactNode; icon?: ReactNode }) {
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl px-4 py-3 text-[0.875rem] leading-snug", toneClass[tone])}>
      {icon && <span className="mt-px shrink-0">{icon}</span>}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

/* ---------- Dialog (Desktop: zentriert, Mobile: Bottom-Sheet) ---------- */

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeLabel,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  closeLabel: string;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      const first = panel.current?.querySelector<HTMLElement>("[data-autofocus], input:not([type=hidden]), textarea, select");
      (first ?? panel.current)?.focus({ preventScroll: true });
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
      }
      if (e.key === "Tab" && panel.current) {
        const items = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const width = { sm: "sm:max-w-md", md: "sm:max-w-lg", lg: "sm:max-w-2xl", xl: "sm:max-w-4xl" }[size];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" data-lenis-prevent>
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30, transition: { duration: 0.2 } }}
            transition={{ duration: 0.42, ease: EASE }}
            className={cn(
              "relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] outline-none ring-1 ring-line/60 sm:max-h-[88vh] sm:rounded-[1.75rem]",
              width,
            )}
          >
            <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden" aria-hidden="true" />
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pb-2 pt-4 sm:px-8 sm:pt-7">
              <div className="min-w-0">
                <h2 id={titleId} className="text-[1.3rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.5rem]">
                  {title}
                </h2>
                {description && <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{description}</p>}
              </div>
              <IconBtn label={closeLabel} onClick={onClose} className="-mr-2 -mt-1 bg-ink/[0.05]">
                <IX size={18} />
              </IconBtn>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-3 sm:px-8 sm:pb-8">{children}</div>
            {footer && <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line/70 bg-card px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-end sm:px-8">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Seitenübergang ---------- */

export function PageFade({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
      {children}
    </motion.div>
  );
}

export const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.05 } } },
  item: { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } },
};
