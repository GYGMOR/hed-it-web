"use client";

import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { printDocument } from "@/lib/portal/document";
import { chf, date } from "@/lib/portal/format";
import { invalidate } from "@/lib/portal/query";
import type { Contract } from "@/lib/portal/types";
import { cn } from "@/lib/utils";
import DocumentModal from "../DocumentModal";
import { contractDoc, contractLabel, contractTone, errorText } from "../helpers";
import { IAlert, ICheck, ICloud, IContract, IEye, IExternal, IFile, INewsletter, IPen, IPlus, IShield, IChart, IWrench } from "../icons";
import { usePortal, usePortalQuery, useToast } from "../PortalProvider";
import SignatureModal from "../SignatureModal";
import { Btn, Card, EmptyState, ErrorState, Field, ListSkeleton, Modal, Notice, PageHeader, Pill, Segmented, stagger, Textarea } from "../ui";

const catalogIcon: Record<string, typeof IWrench> = {
  "maintenance-basic": IWrench,
  "maintenance-pro": IWrench,
  seo: IChart,
  security: IShield,
  cloud: ICloud,
  newsletter: INewsletter,
};

export default function Contracts() {
  const { t, lang, user, api, path } = usePortal();
  const c = t.contracts;
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const { data, error, loading, reload } = usePortalQuery("contracts", (a) => a.contracts());

  const [view, setView] = useState<Contract | null>(null);
  const [signing, setSigning] = useState<Contract | null>(null);
  const [changing, setChanging] = useState<Contract | null>(null);
  const [changeType, setChangeType] = useState<"adjust" | "cancel">("adjust");
  const [changeText, setChangeText] = useState("");
  const [changeBusy, setChangeBusy] = useState(false);
  const [changeError, setChangeError] = useState<string | null>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [bookError, setBookError] = useState<string | null>(null);

  // Direktlinks: ?add=1 (Katalog) oder ?id=… (Vertrag)
  useEffect(() => {
    const add = params.get("add");
    const id = params.get("id");
    if (!add && !id) return;
    if (add) setCatalogOpen(true);
    if (id && data) {
      const found = data.find((x) => x.id === id);
      if (found) (found.status === "pending" ? setSigning : setView)(found);
    }
    if (add || data) router.replace(path("contracts"), { scroll: false });
  }, [params, data, router, path]);

  const active = (data ?? []).filter((x) => x.status === "active");
  const monthly = active.reduce((s, x) => s + x.monthlyValue, 0);

  const openDocument = (x: Contract) => {
    if (x.source === "file" && x.path) window.open(x.path, "_blank", "noopener");
    else setView(x);
  };

  const sendChange = async () => {
    if (!changing || !api) return;
    if (!changeText.trim()) return setChangeError(t.common.required);
    setChangeBusy(true);
    setChangeError(null);
    try {
      await api.createTicket({
        title: `${changeType === "cancel" ? c.cancelTicketTitle : c.adjustTicketTitle}: ${changing.title} (${changing.number})`,
        description: changeText.trim(),
        priority: "medium",
        type: changeType === "cancel" ? "cancellation" : "request",
      });
      invalidate("tickets", "summary");
      toast(c.changeSent);
      setChanging(null);
      setChangeText("");
    } catch (err) {
      setChangeError(errorText(err, t));
    } finally {
      setChangeBusy(false);
    }
  };

  const book = async () => {
    const item = c.catalog.find((x) => x.id === selected);
    if (!item || !api) return;
    setBooking(true);
    setBookError(null);
    try {
      // Gleiches Format wie im bisherigen Portal (Freitext für die API, unabhängig von der Sprache)
      const price = `${item.setup > 0 ? `${item.setup} einmalig + ` : ""}${item.monthly} / Monat`;
      await api.requestService({ serviceId: item.id, serviceName: item.name, price, type: item.monthly > 0 ? "monthly" : "onetime" });
      invalidate("contracts", "summary");
      setBooked(true);
    } catch (err) {
      setBookError(errorText(err, t));
    } finally {
      setBooking(false);
    }
  };

  const closeCatalog = () => {
    setCatalogOpen(false);
    window.setTimeout(() => {
      setBooked(false);
      setSelected(null);
      setBookError(null);
    }, 300);
  };

  const cycleLabel = (x: Contract) => (x.paymentCycle ? (t.common.intervals[x.paymentCycle] ?? x.paymentCycle) : null);

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        text={c.text}
        actions={
          <Btn variant="primary" onClick={() => setCatalogOpen(true)}>
            <IPlus size={17} />
            {c.add}
          </Btn>
        }
      />

      {active.length > 0 && (
        <Card className="mb-6 grid grid-cols-2 divide-x divide-line/70 overflow-hidden sm:grid-cols-3">
          <div className="p-4 sm:p-6">
            <p className="text-[0.8125rem] text-ink-soft">{c.activeCount}</p>
            <p className="mt-1 whitespace-nowrap text-[1.1875rem] font-bold tracking-[-0.035em] text-ink tabular-nums sm:text-[1.75rem]">{active.length}</p>
          </div>
          <div className="p-4 sm:p-6">
            <p className="text-[0.8125rem] text-ink-soft">{c.monthly}</p>
            <p className="mt-1 whitespace-nowrap text-[1.1875rem] font-bold tracking-[-0.035em] text-ink tabular-nums sm:text-[1.75rem]">{chf(monthly, lang)}</p>
          </div>
          <div className="hidden p-4 sm:block sm:p-6">
            <p className="text-[0.8125rem] text-ink-soft">{c.yearly}</p>
            <p className="mt-1 whitespace-nowrap text-[1.1875rem] font-bold tracking-[-0.035em] text-ink tabular-nums sm:text-[1.75rem]">{chf(monthly * 12, lang)}</p>
          </div>
        </Card>
      )}

      {loading ? (
        <ListSkeleton rows={3} />
      ) : error && !data ? (
        <ErrorState title={t.common.errorTitle} text={t.common.errorText} retry={t.common.retry} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState
          icon={<IContract size={26} />}
          title={c.empty}
          text={c.emptyText}
          action={
            <Btn onClick={() => setCatalogOpen(true)}>
              <IPlus size={17} />
              {c.add}
            </Btn>
          }
        />
      ) : (
        <motion.ul variants={stagger.container} initial="hidden" animate="show" className="grid gap-3 md:grid-cols-2">
          {data.map((x) => (
            <motion.li key={x.id} variants={stagger.item} className="flex">
              <Card className="flex w-full flex-col p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl", x.source === "file" ? "bg-[var(--p-blue-bg)] text-[var(--p-blue)]" : "bg-ink/[0.05] text-ink-soft")}>
                    {x.source === "file" ? <IFile size={22} /> : <IContract size={22} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{x.title}</h2>
                    <p className="mt-0.5 text-[0.8125rem] text-ink-mute">{x.number}</p>
                  </div>
                  <Pill tone={contractTone[x.status]} className="shrink-0">
                    {contractLabel(x, t)}
                  </Pill>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-[0.875rem]">
                  <div>
                    <dt className="text-ink-mute">{c.since}</dt>
                    <dd className="mt-0.5 font-medium text-ink">{date(x.date, lang)}</dd>
                  </div>
                  {x.source !== "file" && (
                    <div>
                      <dt className="text-ink-mute">{c.monthly}</dt>
                      <dd className="mt-0.5 font-semibold text-ink tabular-nums">{x.monthlyValue ? chf(x.monthlyValue, lang) : "–"}</dd>
                    </div>
                  )}
                  {cycleLabel(x) && (
                    <div>
                      <dt className="text-ink-mute">{c.cycle}</dt>
                      <dd className="mt-0.5 font-medium text-ink">{cycleLabel(x)}</dd>
                    </div>
                  )}
                  {x.nextBilling && x.status === "active" && (
                    <div>
                      <dt className="text-ink-mute">{c.nextBilling}</dt>
                      <dd className="mt-0.5 font-medium text-ink">{date(x.nextBilling, lang)}</dd>
                    </div>
                  )}
                </dl>

                <div className="min-h-5 flex-1" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-2 border-t border-line/70 pt-4">
                  <Btn variant="secondary" size="sm" onClick={() => openDocument(x)}>
                    {x.source === "file" ? <IExternal size={15} /> : <IEye size={16} />}
                    {x.source === "file" ? c.open : c.document}
                  </Btn>
                  {x.status === "pending" && x.source === "contract" && (
                    <Btn variant="blue" size="sm" className="ml-auto" onClick={() => setSigning(x)}>
                      <IPen size={15} />
                      {c.sign}
                    </Btn>
                  )}
                  {x.status === "active" && x.source === "contract" && (
                    <Btn
                      variant="ghost"
                      size="sm"
                      className="ml-auto"
                      onClick={() => {
                        setChangeType("adjust");
                        setChangeText("");
                        setChangeError(null);
                        setChanging(x);
                      }}
                    >
                      {c.change}
                    </Btn>
                  )}
                </div>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      )}

      <DocumentModal
        doc={view ? contractDoc(view, t, user, lang) : null}
        onClose={() => setView(null)}
        status={view ? <Pill tone={contractTone[view.status]}>{contractLabel(view, t)}</Pill> : undefined}
        actions={
          view?.status === "pending" ? (
            <Btn
              variant="blue"
              onClick={() => {
                const v = view;
                setView(null);
                setSigning(v);
              }}
            >
              {c.sign}
            </Btn>
          ) : undefined
        }
      />

      <SignatureModal
        open={Boolean(signing)}
        onClose={() => setSigning(null)}
        title={c.signTitle}
        intro={c.signIntro}
        consent={c.consent}
        submitLabel={c.signSubmit}
        submittingLabel={t.proposals.signing}
        successText={c.signed}
        summary={
          signing && (
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-[0.9375rem] font-semibold text-ink">{signing.title}</p>
                <p className="text-[0.8125rem] text-ink-mute">{signing.number}</p>
              </div>
              <div className="text-right">
                {signing.monthlyValue > 0 && (
                  <p className="text-[1.125rem] font-bold tabular-nums text-ink">
                    {chf(signing.monthlyValue, lang)}
                    <span className="text-[0.75rem] font-medium text-ink-mute"> {t.common.perMonth}</span>
                  </p>
                )}
                <button type="button" className="text-[0.8125rem] font-medium text-link hover:underline" onClick={() => printDocument(contractDoc(signing, t, user, lang), t, lang)}>
                  {t.common.pdf}
                </button>
              </div>
            </div>
          )
        }
        onSign={async (signature) => {
          if (!signing || !api) return;
          await api.signContract(signing.id, signature);
          invalidate("contracts", "invoices", "summary");
          toast(c.signed);
        }}
      />

      {/* Kündigen oder anpassen */}
      <Modal
        open={Boolean(changing)}
        onClose={() => setChanging(null)}
        title={c.changeTitle}
        description={c.changeText}
        closeLabel={t.common.close}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setChanging(null)}>
              {t.common.cancel}
            </Btn>
            <Btn variant={changeType === "cancel" ? "danger" : "primary"} onClick={sendChange} loading={changeBusy}>
              {changeBusy ? t.tickets.form.submitting : c.changeSubmit}
            </Btn>
          </>
        }
      >
        {changing && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-mist p-4">
              <p className="text-[0.9375rem] font-semibold text-ink">{changing.title}</p>
              <p className="text-[0.8125rem] text-ink-mute">
                {changing.number} · {chf(changing.monthlyValue, lang)} {t.common.perMonth}
              </p>
            </div>
            <Segmented
              label={c.changeTitle}
              value={changeType}
              onChange={setChangeType}
              options={[
                { id: "adjust", label: c.changeAdjust },
                { id: "cancel", label: c.changeCancel },
              ]}
            />
            <Field label={c.changeMessage} htmlFor="change-msg">
              <Textarea id="change-msg" rows={5} value={changeText} onChange={(e) => setChangeText(e.target.value)} placeholder={c.changePlaceholder} />
            </Field>
            {changeError && (
              <Notice tone="red" icon={<IAlert size={17} />}>
                {changeError}
              </Notice>
            )}
          </div>
        )}
      </Modal>

      {/* Service-Katalog */}
      <Modal
        open={catalogOpen}
        onClose={closeCatalog}
        title={c.catalogTitle}
        description={booked ? undefined : c.catalogText}
        size="lg"
        closeLabel={t.common.close}
        footer={
          booked ? (
            <Btn onClick={closeCatalog}>{t.common.close}</Btn>
          ) : (
            <>
              <Btn variant="secondary" onClick={closeCatalog}>
                {t.common.cancel}
              </Btn>
              <Btn variant="blue" onClick={book} loading={booking} disabled={!selected}>
                {booking ? c.booking : c.book}
              </Btn>
            </>
          )
        }
      >
        {booked ? (
          <div className="flex flex-col items-center py-10 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="grid h-16 w-16 place-items-center rounded-full bg-[var(--p-green-bg)] text-[var(--p-green)]">
              <ICheck size={30} />
            </motion.span>
            <p className="mt-5 max-w-sm text-[1.0625rem] font-semibold text-ink">{c.booked}</p>
          </div>
        ) : (
          <div role="radiogroup" aria-label={c.catalogTitle} className="grid gap-3 sm:grid-cols-2">
            {c.catalog.map((item) => {
              const Icon = catalogIcon[item.id] ?? IWrench;
              const on = selected === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSelected(item.id)}
                  className={cn(
                    "relative flex flex-col rounded-2xl p-4 text-left ring-1 transition-[box-shadow,background-color] duration-200",
                    on ? "bg-[var(--p-blue-bg)] ring-2 ring-[var(--p-blue)]" : "bg-card ring-line hover:ring-ink/25",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={cn("grid h-10 w-10 place-items-center rounded-xl", on ? "bg-[var(--p-blue)] text-white" : "bg-ink/[0.05] text-ink-soft")}>
                      <Icon size={19} />
                    </span>
                    <span className={cn("grid h-5 w-5 place-items-center rounded-full border-2 transition-colors", on ? "border-[var(--p-blue)] bg-[var(--p-blue)] text-white" : "border-line")}>
                      {on && <ICheck size={12} strokeWidth={3} />}
                    </span>
                  </div>
                  <p className="mt-3 text-[0.9375rem] font-semibold text-ink">{item.name}</p>
                  <p className="mt-1 flex-1 text-[0.8125rem] leading-snug text-ink-soft">{item.desc}</p>
                  <p className="mt-3 text-[1rem] font-bold text-ink tabular-nums">
                    {chf(item.monthly, lang)}
                    <span className="text-[0.75rem] font-medium text-ink-mute"> {t.common.perMonth}</span>
                  </p>
                  {item.setup > 0 && (
                    <p className="text-[0.75rem] text-ink-mute">
                      + {chf(item.setup, lang)} {c.setup}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        )}
        {bookError && (
          <div className="mt-4">
            <Notice tone="red" icon={<IAlert size={17} />}>
              {bookError}
            </Notice>
          </div>
        )}
      </Modal>
    </div>
  );
}
