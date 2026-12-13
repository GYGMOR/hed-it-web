"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { localePath } from "@/lib/i18n";
import { apiRegister } from "@/lib/portal/http";
import { EASE } from "@/lib/utils";
import { errorText } from "../helpers";
import { IAlert, ICheck } from "../icons";
import { usePortal } from "../PortalProvider";
import { Btn, BtnLink, Checkbox, Field, Input, Notice } from "../ui";
import { AuthHeading } from "./AuthShell";
import { PasswordInput, StrengthMeter } from "./fields";

type Form = { firstName: string; lastName: string; email: string; phone: string; companyName: string; domain: string; address: string; password: string; confirm: string };

export default function RegisterForm() {
  const { t, lang, path } = usePortal();
  const r = t.auth.register;
  const [form, setForm] = useState<Form>({ firstName: "", lastName: "", email: "", phone: "", companyName: "", domain: "", address: "", password: "", confirm: "" });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Form | "terms", string>>>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!form.phone.trim()) next.phone = t.common.required;
    if (form.password.length < 8) next.password = r.tooShort;
    if (form.password !== form.confirm) next.confirm = r.mismatch;
    if (!terms) next.terms = r.termsError;
    setErrors(next);
    if (Object.keys(next).length) return;
    setError(null);
    setLoading(true);
    try {
      await apiRegister({
        email: form.email.trim(),
        password: form.password,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phone: form.phone.trim(),
        companyName: form.companyName.trim(),
        domain: form.domain.trim(),
        address: form.address.trim(),
      });
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(errorText(err, t, r.failed));
    } finally {
      setLoading(false);
    }
  };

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

  const optional = t.common.optional;

  return (
    <div>
      <AuthHeading eyebrow={r.eyebrow} title={r.title} text={r.text} />
      <form onSubmit={submit} className="space-y-8">
        <fieldset className="space-y-4">
          <legend className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-mute">{r.personal}</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={r.firstName} htmlFor="reg-first">
              <Input id="reg-first" autoComplete="given-name" required value={form.firstName} onChange={set("firstName")} />
            </Field>
            <Field label={r.lastName} htmlFor="reg-last">
              <Input id="reg-last" autoComplete="family-name" required value={form.lastName} onChange={set("lastName")} />
            </Field>
          </div>
          <Field label={r.email} htmlFor="reg-email">
            <Input id="reg-email" type="email" autoComplete="email" inputMode="email" required value={form.email} onChange={set("email")} placeholder={t.auth.login.emailPlaceholder} />
          </Field>
          {/* Pflichtfeld wie im bisherigen Portal (die API erwartet phone) */}
          <Field label={r.phone} htmlFor="reg-phone" error={errors.phone}>
            <Input id="reg-phone" type="tel" autoComplete="tel" required value={form.phone} onChange={set("phone")} placeholder="+41 …" aria-invalid={Boolean(errors.phone) || undefined} />
          </Field>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-mute">{r.company}</legend>
          <Field label={r.companyName} htmlFor="reg-company" optional={optional}>
            <Input id="reg-company" autoComplete="organization" value={form.companyName} onChange={set("companyName")} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={r.domain} htmlFor="reg-domain" optional={optional}>
              <Input id="reg-domain" autoComplete="url" value={form.domain} onChange={set("domain")} placeholder={lang === "de" ? "firma.ch" : "company.ch"} />
            </Field>
            <Field label={r.address} htmlFor="reg-address" optional={optional}>
              <Input id="reg-address" autoComplete="street-address" value={form.address} onChange={set("address")} placeholder={r.addressPlaceholder} />
            </Field>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-mute">{r.security}</legend>
          <Field label={r.password} htmlFor="reg-pw" error={errors.password} hint={!form.password ? r.hint : undefined}>
            <PasswordInput
              id="reg-pw"
              autoComplete="new-password"
              required
              minLength={8}
              value={form.password}
              onChange={set("password")}
              aria-invalid={Boolean(errors.password) || undefined}
              showLabel={t.auth.login.show}
              hideLabel={t.auth.login.hide}
            />
            <StrengthMeter password={form.password} labels={r.strength} />
          </Field>
          <Field label={r.confirm} htmlFor="reg-confirm" error={errors.confirm}>
            <PasswordInput
              id="reg-confirm"
              autoComplete="new-password"
              required
              value={form.confirm}
              onChange={set("confirm")}
              aria-invalid={Boolean(errors.confirm) || undefined}
              showLabel={t.auth.login.show}
              hideLabel={t.auth.login.hide}
            />
          </Field>
        </fieldset>

        <div>
          <Checkbox id="reg-terms" checked={terms} onChange={(v) => { setTerms(v); if (v) setErrors((x) => ({ ...x, terms: undefined })); }} invalid={Boolean(errors.terms)}>
            {r.termsBefore}{" "}
            <Link href={localePath(lang, "agb")} target="_blank" className="font-medium text-link hover:underline">
              {r.terms}
            </Link>{" "}
            {r.termsAnd}{" "}
            <Link href={localePath(lang, "privacy")} target="_blank" className="font-medium text-link hover:underline">
              {r.privacy}
            </Link>
            {/^[.,!?]/.test(r.termsAfter) ? "" : " "}
            {r.termsAfter}
          </Checkbox>
          {errors.terms && <p className="mt-2 pl-8 text-[0.8125rem] text-[var(--p-red)]">{errors.terms}</p>}
        </div>

        {error && (
          <Notice tone="red" icon={<IAlert size={17} />}>
            <span role="alert">{error}</span>
          </Notice>
        )}

        <Btn type="submit" size="lg" className="w-full" loading={loading}>
          {loading ? r.submitting : r.submit}
        </Btn>
      </form>
      <p className="mt-8 text-center text-[0.9375rem] text-ink-soft">
        {r.hasAccount}{" "}
        <Link href={path("login")} className="font-medium text-link hover:underline">
          {r.login}
        </Link>
      </p>
    </div>
  );
}
