"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { chf, date, daysUntil, relative } from "@/lib/portal/format";
import { cn } from "@/lib/utils";
import { canRespond, greeting, invoiceTone, proposalTone } from "../helpers";
import { IArrowUpRight, ICard, ICheckCircle, IChevronRight, IContract, IInvoice, IMail, IPhone, IPlus, IProposal, ISparkle, ISupport } from "../icons";
import { usePortal, usePortalQuery } from "../PortalProvider";
import { Avatar, BtnLink, Card, Notice, Pill, SectionTitle, Skeleton, stagger, type Tone } from "../ui";

type Attention = { key: string; icon: ReactNode; tone: Tone; title: string; meta: string; href: string; cta: string };

function Kpi({ href, icon, label, value, meta, tone, loading }: { href: string; icon: ReactNode; label: string; value: string; meta: string; tone: string; loading: boolean }) {
  return (
    <motion.div variants={stagger.item}>
      <Link href={href} className="group flex h-full flex-col rounded-[1.5rem] bg-card p-4 ring-1 ring-line/60 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] sm:p-6">
        <div className="flex items-center justify-between">
          <span className={cn("grid h-10 w-10 place-items-center rounded-xl", tone)}>{icon}</span>
          <IArrowUpRight size={18} className="text-ink-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <p className="mt-5 text-[0.8125rem] font-medium text-ink-soft">{label}</p>
        {loading ? <Skeleton className="mt-2 h-8 w-24" /> : <p className="mt-1 whitespace-nowrap text-[1.25rem] font-bold leading-tight tracking-[-0.035em] text-ink tabular-nums min-[400px]:text-[1.5rem] sm:text-[2rem]">{value}</p>}
        <p className="mt-1 text-[0.8125rem] text-ink-mute">{loading ? " " : meta}</p>
      </Link>
    </motion.div>
  );
}

export default function Dashboard() {
  const { t, lang, user, isDemo, path } = usePortal();
  const d = t.dashboard;
  const invoices = usePortalQuery("invoices", (api) => api.invoices());
  const proposals = usePortalQuery("proposals", (api) => api.proposals());
  const contracts = usePortalQuery("contracts", (api) => api.contracts());
  const tickets = usePortalQuery("tickets", (api) => api.tickets());
  const summary = usePortalQuery("summary", (api) => api.summary());

  const openInvoices = (invoices.data ?? []).filter((i) => i.status === "open" || i.status === "overdue");
  const openSum = openInvoices.reduce((s, i) => s + i.amount, 0);
  const activeContracts = (contracts.data ?? []).filter((c) => c.status === "active");
  const monthly = activeContracts.reduce((s, c) => s + c.monthlyValue, 0);
  const openTickets = (tickets.data ?? []).filter((x) => x.status !== "closed");
  const pendingProposals = (proposals.data ?? []).filter(canRespond);
  const pendingContracts = (contracts.data ?? []).filter((c) => c.status === "pending");

  const attention: Attention[] = [
    ...pendingProposals.map<Attention>((p) => ({ key: `p${p.id}`, icon: <IProposal size={20} />, tone: proposalTone.pending, title: d.proposalWaiting, meta: `${p.number} · ${p.title} · ${chf(p.total, lang)}`, href: `${path("proposals")}?id=${encodeURIComponent(p.id)}`, cta: t.proposals.accept })),
    ...pendingContracts.map<Attention>((c) => ({ key: `c${c.id}`, icon: <IContract size={20} />, tone: "orange", title: d.contractPending, meta: `${c.number} · ${c.title}`, href: `${path("contracts")}?id=${encodeURIComponent(c.id)}`, cta: t.contracts.sign })),
    ...openInvoices
      .slice()
      .sort((a, b) => (a.status === "overdue" ? -1 : 0) - (b.status === "overdue" ? -1 : 0))
      .map<Attention>((i) => {
        const days = daysUntil(i.dueDate);
        const due = i.status === "overdue" ? t.invoices.overdueBy.replace("{n}", String(Math.abs(days ?? 0))) : days === 0 ? t.invoices.dueToday : days !== null ? t.invoices.dueIn.replace("{n}", String(days)) : "";
        return { key: `i${i.id}`, icon: <IInvoice size={20} />, tone: invoiceTone[i.status], title: i.status === "overdue" ? d.invoiceOverdue : d.invoiceDue, meta: `${i.number} · ${chf(i.amount, lang)}${due ? ` · ${due}` : ""}`, href: `${path("invoices")}?pay=${encodeURIComponent(i.id)}`, cta: t.invoices.pay };
      }),
  ].slice(0, 4);

  const loadingLists = invoices.loading || proposals.loading || contracts.loading;

  const activity = [
    ...(invoices.data ?? []).map((i) => ({ key: `i${i.id}`, type: "invoice" as const, title: `${i.number} · ${i.title || t.documents.invoice}`, status: t.invoices.status[i.status], tone: invoiceTone[i.status], at: i.paidAt ?? i.createdAt, href: path("invoices") })),
    ...(tickets.data ?? []).map((x) => ({ key: `t${x.id}`, type: "ticket" as const, title: `#${x.number} · ${x.title}`, status: t.tickets.status[x.status], tone: (x.status === "waiting" ? "orange" : x.status === "closed" ? "green" : "blue") as Tone, at: x.updatedAt ?? x.createdAt, href: `${path("tickets")}?id=${encodeURIComponent(x.id)}` })),
    ...(proposals.data ?? []).map((p) => ({ key: `p${p.id}`, type: "proposal" as const, title: `${p.number} · ${p.title}`, status: t.proposals.status[p.status], tone: proposalTone[p.status], at: p.createdAt, href: path("proposals") })),
  ]
    .filter((a) => a.at)
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 6);

  const typeIcon = { invoice: <IInvoice size={17} />, ticket: <ISupport size={17} />, proposal: <IProposal size={17} /> };
  const today = new Date().toLocaleDateString(lang === "de" ? "de-CH" : "en-GB", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div>
      <header className="pb-8 sm:pb-10">
        <p className="mb-2 text-[0.8125rem] font-semibold capitalize text-ink-mute">{today}</p>
        <h1 className="text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
          {greeting(t)}
          {user?.firstName ? (
            <>
              , <span className="text-gradient">{user.firstName}</span>
            </>
          ) : null}
          .
        </h1>
        <p className="mt-3 text-[1.0625rem] text-ink-soft">{d.intro}</p>
      </header>

      {isDemo && (
        <div className="mb-6">
          <Notice tone="violet" icon={<ISparkle size={17} />}>
            {t.common.demoHint}
          </Notice>
        </div>
      )}

      {/* Handlungsbedarf */}
      <section aria-labelledby="attention" className="mb-8">
        <SectionTitle>
          <span id="attention">{d.attention}</span>
        </SectionTitle>
        {loadingLists ? (
          <Card className="space-y-4 p-5">
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
          </Card>
        ) : attention.length === 0 ? (
          <Card className="flex items-center gap-4 p-5 sm:p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--p-green-bg)] text-[var(--p-green)]">
              <ICheckCircle size={22} />
            </span>
            <p className="text-[0.9375rem] font-medium text-ink">{d.allClear}</p>
          </Card>
        ) : (
          <Card as="section" className="divide-y divide-line/70 overflow-hidden">
            {attention.map((a) => (
              <div key={a.key} className="relative flex items-center gap-3 p-4 sm:gap-4 sm:px-6 sm:py-4">
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-2xl sm:h-11 sm:w-11", a.tone === "red" ? "bg-[var(--p-red-bg)] text-[var(--p-red)]" : a.tone === "orange" ? "bg-[var(--p-orange-bg)] text-[var(--p-orange)]" : "bg-[var(--p-blue-bg)] text-[var(--p-blue)]")}>{a.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.9375rem] font-semibold leading-snug text-ink">{a.title}</p>
                  <p className="truncate text-[0.8125rem] text-ink-soft">{a.meta}</p>
                </div>
                {/* Ganze Zeile auf Mobile tippbar, Button ab sm */}
                <Link href={a.href} className="absolute inset-0 sm:hidden" aria-label={`${a.title}: ${a.cta}`} />
                <IChevronRight size={18} className="shrink-0 text-ink-mute sm:hidden" />
                <span className="hidden shrink-0 sm:block">
                  <BtnLink href={a.href} size="sm" variant={a.tone === "red" ? "primary" : "secondary"}>
                    {a.cta}
                  </BtnLink>
                </span>
              </div>
            ))}
          </Card>
        )}
      </section>

      {/* Kennzahlen */}
      <motion.div variants={stagger.container} initial="hidden" animate="show" className="mb-10 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Kpi
          href={path("invoices")}
          loading={invoices.loading}
          icon={<IInvoice size={20} />}
          tone="bg-[var(--p-blue-bg)] text-[var(--p-blue)]"
          label={d.kpi.openInvoices}
          value={chf(openSum, lang, { decimals: openSum % 1 !== 0 })}
          meta={openInvoices.length ? `${openInvoices.length} × ${t.invoices.status.open.toLowerCase()}` : d.kpi.openInvoicesNone}
        />
        <Kpi
          href={path("contracts")}
          loading={contracts.loading}
          icon={<IContract size={20} />}
          tone="bg-[var(--p-green-bg)] text-[var(--p-green)]"
          label={d.kpi.contracts}
          value={String(activeContracts.length || summary.data?.activeContracts || 0)}
          meta={monthly ? `${chf(monthly, lang)} ${d.kpi.contractsMeta}` : "–"}
        />
        <Kpi
          href={path("tickets")}
          loading={tickets.loading}
          icon={<ISupport size={20} />}
          tone="bg-[var(--p-violet-bg)] text-[var(--p-violet)]"
          label={d.kpi.tickets}
          value={String(openTickets.length)}
          meta={openTickets.length ? `${openTickets.length} ${d.kpi.ticketsMeta}` : d.kpi.ticketsNone}
        />
        <Kpi
          href={path("proposals")}
          loading={proposals.loading}
          icon={<IProposal size={20} />}
          tone="bg-[var(--p-orange-bg)] text-[var(--p-orange)]"
          label={d.kpi.proposals}
          value={String(pendingProposals.length)}
          meta={pendingProposals.length ? d.kpi.proposalsMeta : d.kpi.proposalsNone}
        />
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* Aktivitäten */}
        <section aria-labelledby="activity">
          <SectionTitle>
            <span id="activity">{d.activity}</span>
          </SectionTitle>
          <Card className="p-2 sm:p-3">
            {tickets.loading && invoices.loading ? (
              <div className="space-y-3 p-3">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12" />
                ))}
              </div>
            ) : activity.length === 0 ? (
              <p className="p-6 text-center text-[0.9375rem] text-ink-soft">{d.activityEmpty}</p>
            ) : (
              <ol>
                {activity.map((a, i) => (
                  <li key={a.key}>
                    <Link href={a.href} className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-ink/[0.035]">
                      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink/[0.05] text-ink-soft">
                        {typeIcon[a.type]}
                        {i < activity.length - 1 && <span className="absolute left-1/2 top-full h-6 w-px -translate-x-1/2 bg-line/70" aria-hidden="true" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.9375rem] font-medium text-ink">{a.title}</span>
                        <span className="block text-[0.8125rem] text-ink-mute">
                          {d.activityTypes[a.type]} · {relative(a.at, lang, t.time)}
                        </span>
                      </span>
                      <span className="hidden sm:block">
                        <Pill tone={a.tone}>{a.status}</Pill>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </Card>
        </section>

        <div className="space-y-8">
          {/* Schnellzugriff */}
          <section aria-labelledby="quick">
            <SectionTitle>
              <span id="quick">{d.quick}</span>
            </SectionTitle>
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: `${path("tickets")}?new=1`, icon: <IPlus size={19} />, title: d.quickActions.ticket, text: d.quickActions.ticketText },
                { href: `${path("invoices")}?filter=open`, icon: <ICard size={19} />, title: d.quickActions.pay, text: d.quickActions.payText },
                { href: `${path("contracts")}?add=1`, icon: <ISparkle size={19} />, title: d.quickActions.service, text: d.quickActions.serviceText },
                { href: `mailto:${site.email}`, icon: <IMail size={19} />, title: d.quickActions.contact, text: d.quickActions.contactText },
              ].map((q) => (
                <Link key={q.title} href={q.href} className="group rounded-[1.25rem] bg-card p-4 ring-1 ring-line/60 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-24px_rgba(0,0,0,0.35)]">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-surface transition-transform duration-300 group-hover:scale-105">{q.icon}</span>
                  <p className="mt-3 text-[0.875rem] font-semibold leading-snug text-ink">{q.title}</p>
                  <p className="mt-0.5 text-[0.75rem] leading-snug text-ink-mute">{q.text}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* Ansprechpartner */}
          <section aria-labelledby="contact">
            <SectionTitle>
              <span id="contact">{d.contact}</span>
            </SectionTitle>
            <Card className="relative overflow-hidden p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand opacity-[0.12] blur-2xl" aria-hidden="true" />
              <div className="relative flex items-center gap-4">
                <Avatar text="JH" className="h-14 w-14 text-[1.05rem]" />
                <div>
                  <p className="text-[1.0625rem] font-semibold text-ink">{d.contactName}</p>
                  <p className="text-[0.8125rem] text-ink-soft">{d.contactRole}</p>
                </div>
              </div>
              <div className="relative mt-5 space-y-2">
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-xl bg-mist px-3.5 py-2.5 text-[0.875rem] font-medium text-ink transition-colors hover:bg-ink/[0.06]">
                  <IMail size={17} className="text-ink-soft" />
                  {site.email}
                </a>
                {site.phone && (
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-xl bg-mist px-3.5 py-2.5 text-[0.875rem] font-medium text-ink transition-colors hover:bg-ink/[0.06]">
                    <IPhone size={17} className="text-ink-soft" />
                    {site.phone}
                  </a>
                )}
              </div>
              <p className="relative mt-4 flex items-center gap-2 text-[0.8125rem] text-ink-mute">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34c759] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34c759]" />
                </span>
                {d.contactResponse}
              </p>
            </Card>
          </section>
        </div>
      </div>
      <p className="sr-only">{date(new Date().toISOString(), lang)}</p>
    </div>
  );
}
