"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ApiError, apiResetPassword } from "@/lib/portal/http";
import { EASE } from "@/lib/utils";
import { IAlert, ICheck } from "../icons";
import { usePortal } from "../PortalProvider";
import { Btn, BtnLink, Field, Notice } from "../ui";
import { AuthHeading } from "./AuthShell";
import { PasswordInput, StrengthMeter } from "./fields";

export default function ResetForm() {
  const { t, path } = usePortal();
  const r = t.auth.reset;
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (password.length < 8) next.password = t.auth.register.tooShort;
    if (password !== confirm) next.confirm = t.auth.register.mismatch;
    setErrors(next);
    if (Object.keys(next).length) return;
    setError(null);
    setLoading(true);
    try {
      await apiResetPassword(token, password);
      setDone(true);
    } catch (err) {
      if (err instanceof ApiError && err.code === "network") setError(t.common.errorNetwork);
      else setError(err instanceof ApiError && err.message !== err.code ? err.message : r.invalid);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div>
        <AuthHeading eyebrow={r.eyebrow} title={r.title} />
        <Notice tone="orange" icon={<IAlert size={17} />}>
          {r.invalid}
        </Notice>
        <BtnLink href={path("forgot-password")} size="lg" className="mt-6 w-full">
          {r.requestNew}
        </BtnLink>
      </div>
    );
  }

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="text-center">
        <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-[var(--p-green-bg)] text-[var(--p-green)]">
          <ICheck size={30} />
        </span>
        <h1 className="text-[2.2rem] font-bold tracking-[-0.04em] text-ink">{r.successTitle}</h1>
        <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{r.successText}</p>
        <BtnLink href={path("login")} size="lg" className="mt-8 w-full">
          {r.toLogin}
        </BtnLink>
      </motion.div>
    );
  }

  return (
    <div>
      <AuthHeading eyebrow={r.eyebrow} title={r.title} text={r.text} />
      <form onSubmit={submit} className="space-y-4">
        <Field label={r.password} htmlFor="reset-pw" error={errors.password} hint={!password ? t.auth.register.hint : undefined}>
          <PasswordInput id="reset-pw" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={Boolean(errors.password) || undefined} showLabel={t.auth.login.show} hideLabel={t.auth.login.hide} />
          <StrengthMeter password={password} labels={t.auth.register.strength} />
        </Field>
        <Field label={r.confirm} htmlFor="reset-confirm" error={errors.confirm}>
          <PasswordInput id="reset-confirm" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} aria-invalid={Boolean(errors.confirm) || undefined} showLabel={t.auth.login.show} hideLabel={t.auth.login.hide} />
        </Field>
        {error && (
          <Notice tone="red" icon={<IAlert size={17} />}>
            <span role="alert">{error}</span>
          </Notice>
        )}
        <Btn type="submit" size="lg" className="mt-2 w-full" loading={loading}>
          {loading ? r.submitting : r.submit}
        </Btn>
      </form>
    </div>
  );
}
