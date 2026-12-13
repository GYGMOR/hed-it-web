"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { initials } from "@/lib/portal/format";
import { invalidate } from "@/lib/portal/query";
import type { Profile, TwoFactorSetup } from "@/lib/portal/types";
import { cn, EASE } from "@/lib/utils";
import { OtpInput } from "../auth/fields";
import { errorText } from "../helpers";
import { IAlert, IBell, IBuilding, ICheck, ICopy, ILock, ILogout, IShield, IUser } from "../icons";
import { usePortal, usePortalQuery, useToast } from "../PortalProvider";
import { Avatar, Btn, Card, Field, Input, Notice, PageHeader, Pill, Skeleton, Textarea, Toggle } from "../ui";

const NOTIFY_KEY = "hedit-portal-notifications";

function Section({ id, icon, title, text, children, footer }: { id: string; icon: ReactNode; title: string; text: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <Card as="section" className="overflow-hidden">
      <div id={id} className="scroll-mt-20 p-5 sm:p-7 lg:scroll-mt-10">
        <div className="mb-6 flex items-start gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink/[0.05] text-ink-soft">{icon}</span>
          <div>
            <h2 className="text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
            <p className="mt-0.5 text-[0.875rem] leading-relaxed text-ink-soft">{text}</p>
          </div>
        </div>
        {children}
      </div>
      {footer && <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line/70 bg-ink/[0.015] px-5 py-3.5 sm:px-7">{footer}</div>}
    </Card>
  );
}

/** Dekorativer QR-Code für die Demo (nicht scanbar). */
function DemoQr({ seed }: { seed: string }) {
  const cells = useMemo(() => {
    let h = 2166136261;
    for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const out: boolean[] = [];
    for (let i = 0; i < 25 * 25; i++) {
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      out.push(((h >>> 7) & 1) === 1);
    }
    return out;
  }, [seed]);
  const finder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    for (const [ox, oy] of [[0, 0], [18, 0], [0, 18]] as const) {
      if (inBox(ox, oy)) {
        const dx = x - ox, dy = y - oy;
        return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) ? 1 : 0;
      }
      if (x >= ox - 1 && x <= ox + 7 && y >= oy - 1 && y <= oy + 7) return 0;
    }
    return -1;
  };
  return (
    <svg viewBox="-2 -2 29 29" className="h-40 w-40 rounded-xl bg-white p-1" role="img" aria-label="QR">
      {cells.map((on, i) => {
        const x = i % 25, y = Math.floor(i / 25);
        const f = finder(x, y);
        const fill = f === -1 ? on : f === 1;
        return fill ? <rect key={i} x={x} y={y} width={1.02} height={1.02} fill="#1d1d1f" /> : null;
      })}
    </svg>
  );
}

export default function Account() {
  const { t, user, api, isDemo, setUser, signOut } = usePortal();
  const a = t.account;
  const toast = useToast();
  const profile = usePortalQuery("profile", (x) => x.profile());
  const me = usePortalQuery("me", (x) => x.me());

  const [form, setForm] = useState<Profile | null>(null);
  const [saving, setSaving] = useState<"profile" | "company" | null>(null);
  const [pwState, setPwState] = useState<"idle" | "sending" | "sent">("idle");

  const [setup, setSetup] = useState<TwoFactorSetup | null>(null);
  const [starting, setStarting] = useState(false);
  const [code, setCode] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [tfError, setTfError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [notify, setNotify] = useState<Record<string, boolean>>({ invoices: true, tickets: true, proposals: true, news: false });

  useEffect(() => {
    if (profile.data && !form) setForm({ ...profile.data, email: profile.data.email || user?.email || "" });
    // Profil nicht ladbar: mit den Daten der Sitzung weiterarbeiten (wie bisher), statt endlos zu laden
    else if (profile.error && !profile.data && !form && user)
      setForm({ firstName: user.firstName, lastName: user.lastName, email: user.email, phone: "", companyName: user.companyName ?? "", website: "", industry: "", address: "" });
  }, [profile.data, profile.error, form, user]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(NOTIFY_KEY);
      if (stored) setNotify((n) => ({ ...n, ...JSON.parse(stored) }));
    } catch {}
  }, []);

  const twoFactorOn = Boolean(me.data?.twoFactorEnabled ?? user?.twoFactorEnabled);

  const set = (key: keyof Profile) => (e: { target: { value: string } }) => setForm((f) => (f ? { ...f, [key]: e.target.value } : f));

  const save = (part: "profile" | "company") => async (e: FormEvent) => {
    e.preventDefault();
    if (!form || !api) return;
    setSaving(part);
    try {
      await api.updateProfile(form);
      if (user) setUser({ ...user, firstName: form.firstName, lastName: form.lastName, companyName: form.companyName || undefined });
      invalidate("profile", "me");
      toast(part === "profile" ? a.profile.saved : a.company.saved);
    } catch (err) {
      toast(errorText(err, t), "error");
    } finally {
      setSaving(null);
    }
  };

  const sendPasswordLink = async () => {
    const email = form?.email || user?.email;
    if (!email || !api) return;
    setPwState("sending");
    try {
      await api.requestPasswordChange(email);
      setPwState("sent");
    } catch (err) {
      setPwState("idle");
      toast(errorText(err, t), "error");
    }
  };

  const startTwoFactor = async () => {
    if (!api) return;
    setStarting(true);
    setTfError(null);
    try {
      setSetup(await api.setupTwoFactor());
      setCode("");
    } catch (err) {
      toast(errorText(err, t), "error");
    } finally {
      setStarting(false);
    }
  };

  const confirmTwoFactor = async (value = code) => {
    if (!api || value.length !== 6 || confirming) return;
    setConfirming(true);
    setTfError(null);
    try {
      await api.enableTwoFactor(value);
      if (user) setUser({ ...user, twoFactorEnabled: true });
      invalidate("me");
      setSetup(null);
      toast(a.twoFactor.success);
    } catch (err) {
      // Wie bisher: json.error der API, sonst «Code ungültig»
      setTfError(errorText(err, t, a.twoFactor.invalid));
      setCode("");
    } finally {
      setConfirming(false);
    }
  };

  const toggleNotify = (id: string, value: boolean) => {
    const next = { ...notify, [id]: value };
    setNotify(next);
    try {
      localStorage.setItem(NOTIFY_KEY, JSON.stringify(next));
    } catch {}
    toast(a.notifications.saved);
  };

  const nav = [
    { id: "profile", label: a.sections.profile, icon: <IUser size={18} /> },
    { id: "company", label: a.sections.company, icon: <IBuilding size={18} /> },
    { id: "security", label: a.sections.security, icon: <IShield size={18} /> },
    { id: "notifications", label: a.sections.notifications, icon: <IBell size={18} /> },
    { id: "session", label: a.sections.session, icon: <ILogout size={18} /> },
  ];

  const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "";

  return (
    <div>
      <PageHeader eyebrow={a.eyebrow} title={a.title} text={a.text} />

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-14">
            <div className="mb-5 flex items-center gap-3">
              <Avatar text={initials(user?.firstName, user?.lastName, user?.email)} className="h-12 w-12 text-[0.95rem]" />
              <div className="min-w-0">
                <p className="truncate text-[0.9375rem] font-semibold text-ink">{name}</p>
                <p className="truncate text-[0.8125rem] text-ink-mute">{user?.email}</p>
              </div>
            </div>
            <nav aria-label={a.title}>
              <ul className="space-y-0.5">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="flex h-10 items-center gap-3 rounded-xl px-3 text-[0.9375rem] text-ink-soft transition-colors hover:bg-ink/[0.04] hover:text-ink">
                      {n.icon}
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        <div className="space-y-5">
          {/* Profil */}
          <form onSubmit={save("profile")}>
            <Section
              id="profile"
              icon={<IUser size={19} />}
              title={a.profile.title}
              text={a.profile.text}
              footer={
                <Btn type="submit" loading={saving === "profile"} disabled={!form}>
                  {saving === "profile" ? t.common.saving : t.common.save}
                </Btn>
              }
            >
              {!form ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-[4.25rem]" />
                  ))}
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={a.profile.firstName} htmlFor="ac-first">
                    <Input id="ac-first" autoComplete="given-name" value={form.firstName} onChange={set("firstName")} required />
                  </Field>
                  <Field label={a.profile.lastName} htmlFor="ac-last">
                    <Input id="ac-last" autoComplete="family-name" value={form.lastName} onChange={set("lastName")} required />
                  </Field>
                  <Field label={a.profile.email} htmlFor="ac-email" hint={a.profile.emailHint}>
                    <Input id="ac-email" type="email" value={form.email} readOnly aria-readonly="true" className="cursor-not-allowed opacity-70" />
                  </Field>
                  <Field label={a.profile.phone} htmlFor="ac-phone" optional={t.common.optional}>
                    <Input id="ac-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+41 …" />
                  </Field>
                </div>
              )}
            </Section>
          </form>

          {/* Firma */}
          <form onSubmit={save("company")}>
            <Section
              id="company"
              icon={<IBuilding size={19} />}
              title={a.company.title}
              text={a.company.text}
              footer={
                <Btn type="submit" loading={saving === "company"} disabled={!form}>
                  {saving === "company" ? t.common.saving : t.common.save}
                </Btn>
              }
            >
              {!form ? (
                <Skeleton className="h-40" />
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={a.company.name} htmlFor="ac-company" className="sm:col-span-2">
                    <Input id="ac-company" autoComplete="organization" value={form.companyName} onChange={set("companyName")} />
                  </Field>
                  <Field label={a.company.website} htmlFor="ac-web" optional={t.common.optional}>
                    <Input id="ac-web" autoComplete="url" value={form.website} onChange={set("website")} placeholder="firma.ch" />
                  </Field>
                  <Field label={a.company.industry} htmlFor="ac-industry" optional={t.common.optional}>
                    <Input id="ac-industry" value={form.industry} onChange={set("industry")} />
                  </Field>
                  <Field label={a.company.address} htmlFor="ac-address" className="sm:col-span-2">
                    <Textarea id="ac-address" rows={3} autoComplete="street-address" value={form.address} onChange={set("address")} placeholder={a.company.addressPlaceholder} />
                  </Field>
                </div>
              )}
            </Section>
          </form>

          {/* Sicherheit */}
          <Section id="security" icon={<IShield size={19} />} title={a.sections.security} text={a.securityText}>
            <div className="divide-y divide-line/70">
              <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <ILock size={18} className="mt-0.5 shrink-0 text-ink-soft" />
                  <div>
                    <p className="text-[0.9375rem] font-semibold text-ink">{a.password.title}</p>
                    <p className="mt-1 max-w-lg text-[0.875rem] leading-relaxed text-ink-soft">{a.password.text}</p>
                  </div>
                </div>
                {pwState === "sent" ? (
                  <p className="flex items-start gap-2 text-[0.875rem] font-medium text-[var(--p-green)] sm:max-w-[17rem]">
                    <ICheck size={16} className="mt-0.5 shrink-0" />
                    {a.password.sent.replace("{email}", form?.email || user?.email || "")}
                  </p>
                ) : (
                  <Btn variant="secondary" size="sm" className="shrink-0 self-start" onClick={sendPasswordLink} loading={pwState === "sending"}>
                    {pwState === "sending" ? a.password.sending : a.password.button}
                  </Btn>
                )}
              </div>

              <div className="pt-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <IShield size={18} className="mt-0.5 shrink-0 text-ink-soft" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[0.9375rem] font-semibold text-ink">{a.twoFactor.title}</p>
                        {me.loading && !user ? null : <Pill tone={twoFactorOn ? "green" : "gray"}>{twoFactorOn ? a.twoFactor.enabled : a.twoFactor.disabled}</Pill>}
                      </div>
                      <p className="mt-1 max-w-lg text-[0.875rem] leading-relaxed text-ink-soft">{twoFactorOn ? a.twoFactor.activeText : a.twoFactor.text}</p>
                      {twoFactorOn && <p className="mt-1 text-[0.8125rem] text-ink-mute">{a.twoFactor.disableHint}</p>}
                    </div>
                  </div>
                  {!twoFactorOn && !setup && (
                    <Btn variant="primary" size="sm" className="shrink-0 self-start" onClick={startTwoFactor} loading={starting}>
                      {starting ? a.twoFactor.starting : a.twoFactor.enable}
                    </Btn>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {setup && !twoFactorOn && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                      <div className="mt-6 grid grid-cols-1 gap-6 rounded-2xl bg-mist p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6">
                        <div className="flex flex-col items-center gap-2">
                          {setup.qrCodeUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={setup.qrCodeUrl} alt="QR" width={160} height={160} className="h-40 w-40 rounded-xl bg-white p-1" />
                          ) : (
                            <DemoQr seed={setup.secret} />
                          )}
                          {isDemo && <p className="max-w-[10rem] text-center text-[0.6875rem] leading-snug text-ink-mute">{a.twoFactor.demoQr}</p>}
                        </div>
                        <ol className="space-y-5 text-[0.875rem] text-ink-soft">
                          <li className="flex gap-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[0.75rem] font-semibold text-surface">1</span>
                            <span className="pt-0.5">{a.twoFactor.step1}</span>
                          </li>
                          <li className="flex gap-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[0.75rem] font-semibold text-surface">2</span>
                            <div className="min-w-0 flex-1 pt-0.5">
                              <p>{a.twoFactor.step2}</p>
                              <div className="mt-2 flex items-center gap-2">
                                <code className="min-w-0 flex-1 truncate rounded-lg bg-card px-3 py-2 font-mono text-[0.8125rem] tracking-[0.12em] text-ink ring-1 ring-line">{setup.secret}</code>
                                <Btn
                                  variant="secondary"
                                  size="sm"
                                  onClick={async () => {
                                    try {
                                      await navigator.clipboard.writeText(setup.secret);
                                      setCopied(true);
                                      window.setTimeout(() => setCopied(false), 1600);
                                    } catch {}
                                  }}
                                >
                                  {copied ? <ICheck size={15} /> : <ICopy size={15} />}
                                  {copied ? a.twoFactor.copied : a.twoFactor.copy}
                                </Btn>
                              </div>
                            </div>
                          </li>
                          <li className="flex gap-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[0.75rem] font-semibold text-surface">3</span>
                            <div className="min-w-0 flex-1 pt-0.5">
                              <p className="mb-3">{a.twoFactor.step3}</p>
                              <OtpInput value={code} onChange={setCode} onComplete={(v) => void confirmTwoFactor(v)} label={t.auth.twoFactor.code} digitLabel={t.auth.twoFactor.digit} invalid={Boolean(tfError)} />
                              {tfError && (
                                <div className="mt-3">
                                  <Notice tone="red" icon={<IAlert size={17} />}>
                                    {tfError}
                                  </Notice>
                                </div>
                              )}
                              <div className="mt-4 flex gap-2">
                                <Btn variant="secondary" size="sm" onClick={() => setSetup(null)}>
                                  {t.common.cancel}
                                </Btn>
                                <Btn size="sm" onClick={() => void confirmTwoFactor()} loading={confirming} disabled={code.length !== 6}>
                                  {confirming ? a.twoFactor.confirming : a.twoFactor.confirm}
                                </Btn>
                              </div>
                            </div>
                          </li>
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Section>

          {/* Benachrichtigungen */}
          <Section id="notifications" icon={<IBell size={19} />} title={a.notifications.title} text={a.notifications.text}>
            <ul className="divide-y divide-line/70">
              {a.notifications.items.map((n) => (
                <li key={n.id} className="flex items-center justify-between gap-6 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-[0.9375rem] font-medium text-ink">{n.title}</p>
                    <p className="mt-0.5 text-[0.8125rem] text-ink-soft">{n.text}</p>
                  </div>
                  <Toggle id={`notify-${n.id}`} label={n.title} checked={Boolean(notify[n.id])} onChange={(v) => toggleNotify(n.id, v)} />
                </li>
              ))}
            </ul>
          </Section>

          {/* Sitzung */}
          <Section id="session" icon={<ILogout size={19} />} title={a.session.title} text={a.session.text}>
            <div className={cn("flex flex-col gap-4 rounded-2xl bg-mist p-4 sm:flex-row sm:items-center sm:justify-between")}>
              <div className="flex items-center gap-3">
                <Avatar text={initials(user?.firstName, user?.lastName, user?.email)} className="h-10 w-10 text-[0.8125rem]" />
                <div className="min-w-0">
                  <p className="truncate text-[0.9375rem] font-semibold text-ink">{name}</p>
                  <p className="truncate text-[0.8125rem] text-ink-mute">{isDemo ? t.common.demo : user?.email}</p>
                </div>
              </div>
              <Btn variant="danger" onClick={() => signOut()}>
                <ILogout size={17} />
                {a.session.button}
              </Btn>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
