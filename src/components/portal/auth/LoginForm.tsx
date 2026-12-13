"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, apiLogin, apiVerifyTwoFactor } from "@/lib/portal/http";
import { EASE } from "@/lib/utils";
import { IAlert, IChevronLeft, IShield, ISparkle } from "../icons";
import { EXPIRED_FLAG, usePortal } from "../PortalProvider";
import { Btn, Field, Input, Notice } from "../ui";
import { AuthHeading } from "./AuthShell";
import { Divider, OtpInput, PasswordInput } from "./fields";

export default function LoginForm() {
  const { t, path, status, signInLive, signInDemo } = usePortal();
  const router = useRouter();
  const l = t.auth.login;
  const tf = t.auth.twoFactor;

  const [step, setStep] = useState<"credentials" | "code">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (status === "authenticated") router.replace(path());
  }, [status, router, path]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(EXPIRED_FLAG)) {
        setExpired(true);
        sessionStorage.removeItem(EXPIRED_FLAG);
      }
    } catch {}
  }, []);

  const message = (err: unknown, fallback: string) => {
    if (err instanceof ApiError && err.code === "network") return t.common.errorNetwork;
    if (err instanceof ApiError && err.message && err.message !== err.code) return err.message;
    return fallback;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiLogin(email.trim(), password);
      if (res.kind === "twoFactor") {
        setUserId(res.userId);
        setStep("code");
      } else {
        signInLive(res.token, res.user);
        router.replace(path());
      }
    } catch (err) {
      setError(message(err, l.failed));
    } finally {
      setLoading(false);
    }
  };

  const verify = async (value = code) => {
    if (value.length !== 6 || loading) return;
    setError(null);
    setLoading(true);
    try {
      const res = await apiVerifyTwoFactor(userId, value);
      if (res.kind === "success") {
        signInLive(res.token, res.user);
        router.replace(path());
      }
    } catch (err) {
      setError(message(err, tf.failed));
      setCode("");
    } finally {
      setLoading(false);
    }
  };

  const demo = () => {
    signInDemo();
    router.push(path());
  };

  // Bereits angemeldet: kein Aufblitzen des Formulars vor der Weiterleitung
  if (status === "authenticated") return <div className="h-96" aria-busy="true" />;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {step === "credentials" ? (
        <motion.div key="cred" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.35, ease: EASE }}>
          <AuthHeading eyebrow={l.eyebrow} title={l.title} text={l.text} />
          {expired && (
            <div className="mb-5">
              <Notice tone="orange" icon={<IAlert size={17} />}>
                {t.common.sessionExpired}
              </Notice>
            </div>
          )}
          <form onSubmit={submit} noValidate={false} className="space-y-4">
            <Field label={l.email} htmlFor="login-email">
              <Input id="login-email" type="email" autoComplete="email" inputMode="email" required placeholder={l.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <label htmlFor="login-password" className="text-[0.8125rem] font-medium text-ink">
                  {l.password}
                </label>
                <Link href={path("forgot-password")} className="text-[0.8125rem] font-medium text-link hover:underline">
                  {l.forgot}
                </Link>
              </div>
              <PasswordInput id="login-password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} showLabel={l.show} hideLabel={l.hide} />
            </div>
            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <Notice tone="red" icon={<IAlert size={17} />}>
                    <span role="alert">{error}</span>
                  </Notice>
                </motion.div>
              )}
            </AnimatePresence>
            <Btn type="submit" size="lg" className="mt-2 w-full" loading={loading}>
              {loading ? l.submitting : l.submit}
            </Btn>
          </form>

          <Divider label={l.or} />

          <button
            type="button"
            onClick={demo}
            className="group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl p-4 text-left ring-1 ring-line transition-[box-shadow,background-color] duration-300 hover:bg-ink/[0.02] hover:ring-ink/20"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_20px_-8px_rgba(111,107,255,0.7)]">
              <ISparkle size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.9375rem] font-semibold text-ink">{l.demo}</span>
              <span className="block text-[0.8125rem] text-ink-soft">{l.demoHint}</span>
            </span>
            <svg width="8" height="13" viewBox="0 0 8 13" aria-hidden="true" className="shrink-0 text-ink-mute transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M1.5 1.5 6.5 6.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <p className="mt-8 text-center text-[0.9375rem] text-ink-soft">
            {l.noAccount}{" "}
            <Link href={path("register")} className="font-medium text-link hover:underline">
              {l.register}
            </Link>
          </p>
        </motion.div>
      ) : (
        <motion.div key="code" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.35, ease: EASE }}>
          <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white shadow-[0_12px_30px_-10px_rgba(111,107,255,0.7)]">
            <IShield size={26} />
          </span>
          <AuthHeading eyebrow={l.eyebrow} title={tf.title} text={tf.text} />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void verify();
            }}
            className="space-y-5"
          >
            <OtpInput value={code} onChange={setCode} onComplete={(v) => void verify(v)} label={tf.code} digitLabel={tf.digit} invalid={Boolean(error)} autoFocus />
            {error && (
              <Notice tone="red" icon={<IAlert size={17} />}>
                <span role="alert">{error}</span>
              </Notice>
            )}
            <Btn type="submit" size="lg" className="w-full" loading={loading} disabled={code.length !== 6}>
              {loading ? tf.submitting : tf.submit}
            </Btn>
          </form>
          <button
            type="button"
            onClick={() => {
              setStep("credentials");
              setCode("");
              setError(null);
            }}
            className="mt-6 inline-flex items-center gap-1 text-[0.9375rem] font-medium text-link hover:underline"
          >
            <IChevronLeft size={16} />
            {tf.back}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
