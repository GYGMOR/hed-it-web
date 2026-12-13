"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ApiError, apiForgotPassword } from "@/lib/portal/http";
import { EASE } from "@/lib/utils";
import { IAlert, IChevronLeft, IMail } from "../icons";
import { usePortal } from "../PortalProvider";
import { Btn, Field, Input, Notice } from "../ui";
import { AuthHeading } from "./AuthShell";

export default function ForgotForm() {
  const { t, path } = usePortal();
  const f = t.auth.forgot;
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await apiForgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      if (err instanceof ApiError && err.code === "network") setError(t.common.errorNetwork);
      else if (err instanceof ApiError && err.message !== err.code) setError(err.message);
      else setSent(true); // Aus Datenschutzgründen nicht verraten, ob das Konto existiert
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Link href={path("login")} className="mb-8 inline-flex items-center gap-1 text-[0.9375rem] font-medium text-link hover:underline">
        <IChevronLeft size={16} />
        {f.back}
      </Link>
      {sent ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
          <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[var(--p-blue-bg)] text-[var(--p-blue)]">
            <IMail size={26} />
          </span>
          <h1 className="text-[clamp(2rem,4.4vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">{f.successTitle}</h1>
          <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{f.successText}</p>
          <p className="mt-6 rounded-2xl bg-ink/[0.04] px-4 py-3 text-[0.9375rem] font-medium text-ink">{email}</p>
        </motion.div>
      ) : (
        <>
          <AuthHeading eyebrow={f.eyebrow} title={f.title} text={f.text} />
          <form onSubmit={submit} className="space-y-4">
            <Field label={t.auth.login.email} htmlFor="forgot-email">
              <Input id="forgot-email" type="email" autoComplete="email" inputMode="email" required placeholder={t.auth.login.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            {error && (
              <Notice tone="red" icon={<IAlert size={17} />}>
                <span role="alert">{error}</span>
              </Notice>
            )}
            <Btn type="submit" size="lg" className="mt-2 w-full" loading={loading}>
              {loading ? f.submitting : f.submit}
            </Btn>
          </form>
        </>
      )}
    </div>
  );
}
