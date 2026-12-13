"use client";

import { useRef, useState, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { IEye, IEyeOff } from "../icons";
import { Input } from "../ui";

export function PasswordInput({ showLabel, hideLabel, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { showLabel: string; hideLabel: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input type={visible ? "text" : "password"} className={cn("pr-12", className)} {...rest} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-mute transition-colors hover:bg-ink/[0.05] hover:text-ink"
      >
        {visible ? <IEyeOff size={18} /> : <IEye size={18} />}
      </button>
    </div>
  );
}

/** 0 = zu kurz … 4 = sehr stark */
export function passwordScore(pw: string) {
  if (pw.length < 8) return 0;
  let score = 1;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length >= 14) score++;
  return Math.min(score, 4);
}

export function StrengthMeter({ password, labels }: { password: string; labels: string[] }) {
  const score = passwordScore(password);
  const colors = ["bg-[var(--p-red)]", "bg-[var(--p-red)]", "bg-[var(--p-orange)]", "bg-[var(--p-green)]", "bg-[var(--p-green)]"];
  if (!password) return null;
  return (
    <div className="mt-2 flex items-center gap-3" aria-live="polite">
      <div className="flex flex-1 gap-1">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", score >= i ? colors[score] : "bg-ink/10")} />
        ))}
      </div>
      <span className="w-20 text-right text-[0.75rem] font-medium text-ink-soft">{labels[score]}</span>
    </div>
  );
}

/** Sechs Felder für den 2FA-Code, mit Einfügen und Pfeiltasten. */
export function OtpInput({ value, onChange, onComplete, label, digitLabel, invalid, autoFocus }: { value: string; onChange: (v: string) => void; onComplete?: (v: string) => void; label: string; digitLabel: string; invalid?: boolean; autoFocus?: boolean }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? "");

  const set = (next: string) => {
    const clean = next.replace(/\D/g, "").slice(0, 6);
    onChange(clean);
    if (clean.length === 6) onComplete?.(clean);
    return clean;
  };

  return (
    <div role="group" aria-label={label} className="flex justify-between gap-2 sm:gap-2.5">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          autoFocus={autoFocus && i === 0}
          aria-label={`${digitLabel} ${i + 1}`}
          aria-invalid={invalid || undefined}
          maxLength={6}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const typed = e.target.value.replace(/\D/g, "");
            if (!typed) return;
            if (typed.length > 1) {
              const clean = set(typed);
              refs.current[Math.min(clean.length, 5)]?.focus();
              return;
            }
            const arr = digits.slice();
            arr[i] = typed;
            const joined = arr.join("").slice(0, 6);
            set(joined);
            if (i < 5) refs.current[i + 1]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              e.preventDefault();
              const arr = digits.slice();
              if (arr[i]) arr[i] = "";
              else if (i > 0) {
                arr[i - 1] = "";
                refs.current[i - 1]?.focus();
              }
              onChange(arr.join("").replace(/\s/g, ""));
            } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
            else if (e.key === "ArrowRight" && i < 5) refs.current[i + 1]?.focus();
          }}
          onPaste={(e) => {
            e.preventDefault();
            const clean = set(e.clipboardData.getData("text"));
            refs.current[Math.min(clean.length, 5)]?.focus();
          }}
          className={cn(
            "h-14 w-full min-w-0 rounded-2xl border bg-surface text-center text-[1.5rem] font-semibold tabular-nums text-ink caret-blue transition-[border-color,box-shadow] focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue/15 sm:h-16",
            invalid ? "border-[var(--p-red)]" : "border-line",
          )}
        />
      ))}
    </div>
  );
}

export function Divider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-4 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-ink-mute">
      <span className="h-px flex-1 bg-line" />
      {label}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
