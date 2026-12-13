"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { printDocument } from "@/lib/portal/document";
import { chf, date, daysUntil } from "@/lib/portal/format";
import { ApiError } from "@/lib/portal/http";
import { invalidate } from "@/lib/portal/query";
import { loadStripe, type StripeElements, type StripeInstance } from "@/lib/portal/stripe";
import type { Invoice } from "@/lib/portal/types";
import { cn, EASE } from "@/lib/utils";
import DocumentModal from "../DocumentModal";
import { errorText, invoiceDoc, invoiceTone } from "../helpers";
import { IAlert, ICard, ICheck, IDownload, IEye, IInvoice, ILock, IQr } from "../icons";
import { usePortal, usePortalQuery, useToast } from "../PortalProvider";
import { Btn, Card, EmptyState, ErrorState, IconBtn, ListSkeleton, Modal, Notice, PageHeader, Pill, Segmented, Spinner, stagger } from "../ui";

type Filter = "all" | "open" | "overdue" | "paid";
const isOpen = (i: Invoice) => i.status === "open" || i.status === "overdue";

/* ---------------- Zahlung ---------------- */

function PaymentModal({ invoice, onClose }: { invoice: Invoice | null; onClose: () => void }) {
  const { t, lang, api, isDemo } = usePortal();
  const v = t.invoices;
  const toast = useToast();
  const mount = useRef<HTMLDivElement>(null);
  const stripe = useRef<{ stripe: StripeInstance; elements: StripeElements } | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "paying" | "done" | "unavailable">("loading");
  const [error, setError] = useState<string | null>(null);
  const [method, setMethod] = useState(0);

  useEffect(() => {
    if (!invoice || !api) return;
    setError(null);
    setMethod(0);
    if (isDemo) {
      setState("ready");
      return;
    }
    setState("loading");
    let cancelled = false;
    let element: { destroy: () => void } | null = null;
    (async () => {
      try {
        const session = await api.startPayment(invoice.id);
        const s = await loadStripe(session.publishableKey, lang);
        if (cancelled) return;
        const dark = document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
        const elements = s.elements({
          clientSecret: session.clientSecret,
          appearance: {
            theme: dark ? "night" : "stripe",
            variables: { colorPrimary: "#0071e3", borderRadius: "12px", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif" },
          },
        });
        const pe = elements.create("payment", { layout: "tabs" });
        element = pe;
        // Erst nach dem Rendern des Containers einhängen
        requestAnimationFrame(() => {
          if (mount.current && !cancelled) pe.mount(mount.current);
        });
        stripe.current = { stripe: s, elements };
        setState("ready");
      } catch (err) {
        if (cancelled) return;
        setState("unavailable");
        // Wie bisher: Fehler der Payment-Intent-Antwort (json.error) anzeigen, sonst «nicht verfügbar»
        setError(err instanceof ApiError && err.code === "stripe" ? v.stripeMissing : errorText(err, t, v.stripeMissing));
      }
    })();
    return () => {
      cancelled = true;
      element?.destroy();
      stripe.current = null;
    };
  }, [invoice, api, isDemo, lang, t, v.stripeMissing]);

  const success = () => {
    setState("done");
    invalidate("invoices", "summary");
    toast(v.paid);
    window.setTimeout(onClose, 1800);
  };

  const pay = async () => {
    if (!invoice || !api) return;
    setError(null);
    setState("paying");
    try {
      if (isDemo) {
        await api.markPaid(invoice.id);
        return success();
      }
      const s = stripe.current;
      if (!s) throw new Error("stripe");
      const submitted = await s.elements.submit();
      if (submitted.error) {
        setError(submitted.error.message ?? v.payError);
        return setState("ready");
      }
      const result = await s.stripe.confirmPayment({
        elements: s.elements,
        confirmParams: { return_url: window.location.href.split("?")[0] + "?paid=" + encodeURIComponent(invoice.id) },
        redirect: "if_required",
      });
      if (result.error) {
        setError(result.error.message ?? v.payError);
        return setState("ready");
      }
      if (result.paymentIntent && ["succeeded", "processing"].includes(result.paymentIntent.status)) {
        await api.markPaid(invoice.id);
        return success();
      }
      setError(v.payError);
      setState("ready");
    } catch {
      setError(v.payError);
      setState("ready");
    }
  };

  const amount = invoice ? chf(invoice.amount, lang, { prefix: false }) : "";

  return (
    <Modal
      open={Boolean(invoice)}
      onClose={onClose}
      title={v.payTitle}
      description={invoice ? `${invoice.number} · ${invoice.title || t.documents.invoice}` : undefined}
      closeLabel={t.common.close}
      footer={
        state === "done" || state === "unavailable" ? undefined : (
          <>
            <Btn variant="secondary" onClick={onClose}>
              {t.common.cancel}
            </Btn>
            <Btn variant="blue" onClick={pay} loading={state === "paying"} disabled={state === "loading"}>
              {state === "paying" ? v.paying : v.paySubmit.replace("{amount}", amount)}
            </Btn>
          </>
        )
      }
    >
      {invoice && (
        <AnimatePresence mode="wait" initial={false}>
          {state === "done" ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }} className="flex flex-col items-center py-10 text-center">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.1 }} className="grid h-16 w-16 place-items-center rounded-full bg-[var(--p-green-bg)] text-[var(--p-green)]">
                <ICheck size={30} />
              </motion.span>
              <p className="mt-5 text-[1.0625rem] font-semibold text-ink">{v.paid}</p>
              <p className="mt-1 text-[0.9375rem] text-ink-soft">CHF {amount}</p>
            </motion.div>
          ) : (
            <motion.div key="form" className="space-y-5">
              <div className="flex items-end justify-between rounded-2xl bg-mist p-4">
                <div>
                  <p className="text-[0.8125rem] text-ink-soft">{t.common.total}</p>
                  <p className="text-[1.75rem] font-bold leading-tight tracking-[-0.035em] text-ink tabular-nums">{chf(invoice.amount, lang)}</p>
                </div>
                {invoice.dueDate && (
                  <p className="text-right text-[0.8125rem] text-ink-mute">
                    {v.due}
                    <br />
                    <span className="font-medium text-ink">{date(invoice.dueDate, lang)}</span>
                  </p>
                )}
              </div>

              {isDemo ? (
                <div className="space-y-3">
                  <p className="text-[0.875rem] leading-relaxed text-ink-soft">{v.demoPayText}</p>
                  <div role="radiogroup" aria-label={v.payTitle} className="grid grid-cols-3 gap-2">
                    {v.demoMethods.map((m, i) => (
                      <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={method === i}
                        onClick={() => setMethod(i)}
                        className={cn("flex h-16 flex-col items-center justify-center gap-1 rounded-2xl text-[0.8125rem] font-medium ring-1 transition-all", method === i ? "bg-[var(--p-blue-bg)] text-ink ring-2 ring-[var(--p-blue)]" : "bg-card text-ink-soft ring-line hover:ring-ink/25")}
                      >
                        <ICard size={18} />
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              ) : state === "unavailable" ? (
                <Notice tone="orange" icon={<IAlert size={17} />}>
                  {error}
                </Notice>
              ) : (
                <div className="relative min-h-[14rem]">
                  {state === "loading" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[0.875rem] text-ink-soft">
                      <Spinner />
                      {v.payLoading}
                    </div>
                  )}
                  <div ref={mount} className={cn(state === "loading" && "opacity-0")} />
                </div>
              )}

              {error && state !== "unavailable" && (
                <Notice tone="red" icon={<IAlert size={17} />}>
                  <span role="alert">{error}</span>
                </Notice>
              )}
              {!isDemo && (
                <p className="flex items-center justify-center gap-1.5 text-[0.75rem] text-ink-mute">
                  <ILock size={13} />
                  {v.secured}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </Modal>
  );
}

/* ---------------- Seite ---------------- */

export default function Invoices() {
  const { t, lang, user, api, path } = usePortal();
  const v = t.invoices;
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const { data, error, loading, reload } = usePortalQuery("invoices", (a) => a.invoices());
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<Invoice | null>(null);
  const [paying, setPaying] = useState<Invoice | null>(null);

  // ?filter=open, ?pay=<id>, ?paid=<id> (Rückkehr von Stripe-Weiterleitung)
  useEffect(() => {
    const f = params.get("filter");
    const pay = params.get("pay");
    const paid = params.get("paid");
    if (!f && !pay && !paid) return;
    if (f === "open" || f === "overdue" || f === "paid") setFilter(f);
    if (paid) {
      invalidate("invoices", "summary");
      // Stripe hängt nach einer Weiterleitung redirect_status an (succeeded | processing | failed)
      if (params.get("redirect_status") === "failed") toast(v.payError, "error");
      else toast(v.paid);
    }
    if (pay && data) {
      const found = data.find((x) => x.id === pay);
      if (found && isOpen(found)) setPaying(found);
    }
    if (!pay || data) router.replace(path("invoices"), { scroll: false });
  }, [params, data, router, path, toast, v.paid, v.payError]);

  const all = useMemo(() => data ?? [], [data]);
  const year = new Date().getFullYear();
  const sums = {
    open: all.filter(isOpen).reduce((s, i) => s + i.amount, 0),
    overdue: all.filter((i) => i.status === "overdue").reduce((s, i) => s + i.amount, 0),
    paid: all.filter((i) => i.status === "paid" && new Date(i.paidAt ?? i.createdAt).getFullYear() === year).reduce((s, i) => s + i.amount, 0),
  };

  const list = useMemo(() => {
    if (filter === "open") return all.filter(isOpen);
    if (filter === "overdue") return all.filter((i) => i.status === "overdue");
    if (filter === "paid") return all.filter((i) => i.status === "paid");
    return all;
  }, [all, filter]);

  const pdf = (i: Invoice) => {
    const url = api?.documentUrl("invoice", i.id);
    if (url) window.open(url, "_blank", "noopener");
    else printDocument(invoiceDoc(i, t, user), t, lang);
  };

  const dueText = (i: Invoice) => {
    if (i.status === "paid") return i.paidAt ? `${v.paidOn} ${date(i.paidAt, lang)}` : "";
    const d = daysUntil(i.dueDate);
    if (d === null) return "";
    if (i.status === "overdue" || d < 0) return v.overdueBy.replace("{n}", String(Math.abs(d)));
    if (d === 0) return v.dueToday;
    return v.dueIn.replace("{n}", String(d));
  };

  return (
    <div>
      <PageHeader eyebrow={v.eyebrow} title={v.title} text={v.text} />

      {/* Übersicht */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {(
          [
            { key: "open", label: v.summary.open, value: sums.open, tone: "text-ink" },
            { key: "overdue", label: v.summary.overdue, value: sums.overdue, tone: sums.overdue ? "text-[var(--p-red)]" : "text-ink" },
            { key: "paid", label: v.summary.paid, value: sums.paid, tone: "text-ink" },
          ] as const
        ).map((s, i) => (
          <Card key={s.key} className={cn("p-4 sm:p-5", i === 2 && "col-span-2 sm:col-span-1")}>
            <p className="text-[0.8125rem] text-ink-soft">{s.label}</p>
            {loading ? <div className="mt-2 h-7 w-24 animate-pulse rounded-lg bg-ink/[0.06]" /> : <p className={cn("mt-1 whitespace-nowrap text-[1.1875rem] font-bold tracking-[-0.03em] tabular-nums min-[400px]:text-[1.3125rem] sm:text-[1.625rem]", s.tone)}>{chf(s.value, lang)}</p>}
          </Card>
        ))}
      </div>

      {all.length > 0 && (
        <div className="mb-5">
          <Segmented
            label={v.title}
            value={filter}
            onChange={setFilter}
            options={[
              { id: "all", label: v.filters.all, count: all.length },
              { id: "open", label: v.filters.open, count: all.filter(isOpen).length },
              { id: "overdue", label: v.filters.overdue, count: all.filter((i) => i.status === "overdue").length },
              { id: "paid", label: v.filters.paid, count: all.filter((i) => i.status === "paid").length },
            ]}
          />
        </div>
      )}

      {loading ? (
        <ListSkeleton rows={4} />
      ) : error && !data ? (
        <ErrorState title={t.common.errorTitle} text={t.common.errorText} retry={t.common.retry} onRetry={reload} />
      ) : !list.length ? (
        <EmptyState icon={<IInvoice size={26} />} title={v.empty} text={v.emptyText} />
      ) : (
        <>
          {/* Tabelle (ab md) */}
          <Card className="hidden overflow-hidden md:block">
            <table className="w-full text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-line/70 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-mute">
                  <th scope="col" className="py-3.5 pl-6 pr-3 font-semibold">
                    {t.documents.invoice}
                  </th>
                  <th scope="col" className="hidden px-3 py-3.5 font-semibold xl:table-cell">
                    {v.issued}
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-semibold">
                    {v.due}
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-semibold">
                    {t.common.status}
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-right font-semibold">
                    {t.common.amount}
                  </th>
                  <th scope="col" className="py-3.5 pl-3 pr-6">
                    <span className="sr-only">{t.common.more}</span>
                  </th>
                </tr>
              </thead>
              <motion.tbody key={filter} variants={stagger.container} initial="hidden" animate="show">
                {list.map((i) => (
                  <motion.tr key={i.id} variants={stagger.item} className="group border-b border-line/60 last:border-0 hover:bg-ink/[0.02]">
                    <td className="py-4 pl-6 pr-3">
                      <button type="button" onClick={() => setView(i)} className="text-left">
                        <span className="block font-semibold text-ink group-hover:underline">{i.number}</span>
                        <span className="block max-w-[18rem] truncate text-[0.8125rem] text-ink-mute">{i.title}</span>
                      </button>
                    </td>
                    <td className="hidden whitespace-nowrap px-3 py-4 text-ink-soft xl:table-cell">{date(i.createdAt, lang)}</td>
                    <td className="whitespace-nowrap px-3 py-4">
                      <span className="block text-ink-soft">{i.dueDate ? date(i.dueDate, lang) : "–"}</span>
                      <span className={cn("block text-[0.75rem]", i.status === "overdue" ? "font-medium text-[var(--p-red)]" : "text-ink-mute")}>{dueText(i)}</span>
                    </td>
                    <td className="px-3 py-4">
                      <Pill tone={invoiceTone[i.status]}>{v.status[i.status] ?? i.rawStatus}</Pill>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-right font-semibold text-ink tabular-nums">{chf(i.amount, lang)}</td>
                    <td className="py-4 pl-3 pr-6">
                      <div className="flex items-center justify-end gap-1">
                        <IconBtn label={t.common.view} onClick={() => setView(i)}>
                          <IEye size={17} />
                        </IconBtn>
                        <IconBtn label={isOpen(i) ? `${t.common.pdf} / ${v.qr}` : t.common.pdf} onClick={() => pdf(i)}>
                          {isOpen(i) ? <IQr size={17} /> : <IDownload size={17} />}
                        </IconBtn>
                        {isOpen(i) && (
                          <Btn size="sm" variant={i.status === "overdue" ? "primary" : "blue"} className="ml-1" onClick={() => setPaying(i)}>
                            {v.pay}
                          </Btn>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </Card>

          {/* Karten (Mobile) */}
          <motion.ul key={`m-${filter}`} variants={stagger.container} initial="hidden" animate="show" className="space-y-3 md:hidden">
            {list.map((i) => (
              <motion.li key={i.id} variants={stagger.item}>
                <Card className="p-4">
                  <button type="button" onClick={() => setView(i)} className="flex w-full items-start gap-3 text-left">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-ink">{i.number}</p>
                      <p className="truncate text-[0.8125rem] text-ink-mute">{i.title}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-ink tabular-nums">{chf(i.amount, lang)}</p>
                      <Pill tone={invoiceTone[i.status]} className="mt-1">
                        {v.status[i.status] ?? i.rawStatus}
                      </Pill>
                    </div>
                  </button>
                  <div className="mt-3 flex items-center gap-2 border-t border-line/60 pt-3">
                    <p className={cn("flex-1 text-[0.8125rem]", i.status === "overdue" ? "font-medium text-[var(--p-red)]" : "text-ink-mute")}>{dueText(i) || date(i.createdAt, lang)}</p>
                    <IconBtn label={t.common.pdf} onClick={() => pdf(i)}>
                      {isOpen(i) ? <IQr size={17} /> : <IDownload size={17} />}
                    </IconBtn>
                    {isOpen(i) && (
                      <Btn size="sm" variant={i.status === "overdue" ? "primary" : "blue"} onClick={() => setPaying(i)}>
                        {v.pay}
                      </Btn>
                    )}
                  </div>
                </Card>
              </motion.li>
            ))}
          </motion.ul>
        </>
      )}

      <Card className="mt-8 flex items-start gap-4 p-5 sm:p-6">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink/[0.05] text-ink-soft">
          <ILock size={19} />
        </span>
        <div>
          <p className="text-[0.9375rem] font-semibold text-ink">{v.methodTitle}</p>
          <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-soft">{v.methodText}</p>
        </div>
      </Card>

      <DocumentModal
        doc={view ? invoiceDoc(view, t, user) : null}
        onClose={() => setView(null)}
        pdfUrl={view ? api?.documentUrl("invoice", view.id) : null}
        status={view ? <Pill tone={invoiceTone[view.status]}>{v.status[view.status] ?? view.rawStatus}</Pill> : undefined}
        actions={
          view && isOpen(view) ? (
            <Btn
              variant="blue"
              onClick={() => {
                const x = view;
                setView(null);
                setPaying(x);
              }}
            >
              <ICard size={16} />
              {v.pay}
            </Btn>
          ) : undefined
        }
      />

      <PaymentModal invoice={paying} onClose={() => setPaying(null)} />
    </div>
  );
}
