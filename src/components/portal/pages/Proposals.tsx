"use client";

import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { chf, date, daysUntil } from "@/lib/portal/format";
import { invalidate } from "@/lib/portal/query";
import type { Proposal } from "@/lib/portal/types";
import DocumentModal from "../DocumentModal";
import { canRespond, errorText, proposalDoc, proposalTone } from "../helpers";
import { IAlert, IDownload, IEye, IProposal } from "../icons";
import { usePortal, usePortalQuery, useToast } from "../PortalProvider";
import SignatureModal from "../SignatureModal";
import { Btn, Card, EmptyState, ErrorState, Field, ListSkeleton, Modal, Notice, PageHeader, Pill, Segmented, stagger, Textarea } from "../ui";
import { printDocument } from "@/lib/portal/document";

type Filter = "all" | "pending" | "accepted" | "closed";

export default function Proposals() {
  const { t, lang, user, api, path } = usePortal();
  const p = t.proposals;
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const { data, error, loading, reload } = usePortalQuery("proposals", (a) => a.proposals());
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<Proposal | null>(null);
  const [signing, setSigning] = useState<Proposal | null>(null);
  const [rejecting, setRejecting] = useState<Proposal | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [rejectError, setRejectError] = useState<string | null>(null);

  // Direktlink aus der Übersicht: ?id=…
  useEffect(() => {
    const id = params.get("id");
    if (!id || !data) return;
    const found = data.find((x) => x.id === id);
    if (found) {
      if (canRespond(found)) setSigning(found);
      else setView(found);
    }
    router.replace(path("proposals"), { scroll: false });
  }, [params, data, router, path]);

  const list = useMemo(() => {
    const all = data ?? [];
    if (filter === "pending") return all.filter((x) => x.status === "pending");
    if (filter === "accepted") return all.filter((x) => x.status === "accepted");
    if (filter === "closed") return all.filter((x) => x.status === "rejected" || x.status === "expired");
    return all;
  }, [data, filter]);

  const count = (f: Filter) => (data ?? []).filter((x) => (f === "pending" ? x.status === "pending" : f === "accepted" ? x.status === "accepted" : x.status === "rejected" || x.status === "expired")).length;

  const pdf = (x: Proposal) => {
    const url = api?.documentUrl("proposal", x.id);
    if (url) window.open(url, "_blank", "noopener");
    else printDocument(proposalDoc(x, t, user), t, lang);
  };

  const reject = async () => {
    if (!rejecting || !api) return;
    setBusy(true);
    setRejectError(null);
    try {
      await api.rejectProposal(rejecting.id, reason.trim() || p.defaultReason);
      invalidate("proposals");
      toast(p.rejected);
      setRejecting(null);
      setReason("");
    } catch (err) {
      setRejectError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader eyebrow={p.eyebrow} title={p.title} text={p.text} />

      {data && data.length > 0 && (
        <div className="mb-6">
          <Segmented
            label={p.title}
            value={filter}
            onChange={setFilter}
            options={[
              { id: "all", label: p.filters.all, count: data.length },
              { id: "pending", label: p.filters.pending, count: count("pending") },
              { id: "accepted", label: p.filters.accepted, count: count("accepted") },
              { id: "closed", label: p.filters.closed, count: count("closed") },
            ]}
          />
        </div>
      )}

      {loading ? (
        <ListSkeleton rows={3} />
      ) : error && !data ? (
        <ErrorState title={t.common.errorTitle} text={t.common.errorText} retry={t.common.retry} onRetry={reload} />
      ) : !list.length ? (
        <EmptyState icon={<IProposal size={26} />} title={p.empty} text={p.emptyText} />
      ) : (
        <motion.ul key={filter} variants={stagger.container} initial="hidden" animate="show" className="space-y-3">
          {list.map((x) => {
            const days = daysUntil(x.validUntil);
            return (
              <motion.li key={x.id} variants={stagger.item}>
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink/[0.05] text-ink-soft">
                        <IProposal size={22} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">{x.title || x.number}</h2>
                          <Pill tone={proposalTone[x.status]}>{p.status[x.status] ?? x.rawStatus}</Pill>
                        </div>
                        <p className="mt-1 text-[0.8125rem] text-ink-mute">
                          {x.number} · {p.created} {date(x.createdAt, lang)}
                          {x.validUntil && (
                            <>
                              {" · "}
                              <span className={canRespond(x) && days !== null && days <= 7 ? "font-medium text-[var(--p-orange)]" : undefined}>
                                {p.validUntil} {date(x.validUntil, lang)}
                              </span>
                            </>
                          )}
                        </p>
                        {x.legacy && <p className="mt-1 text-[0.8125rem] text-ink-soft">{p.legacy}</p>}
                      </div>
                    </div>
                    <div className="flex items-end justify-between gap-4 md:flex-col md:items-end md:justify-center">
                      <p className="text-[1.375rem] font-bold tracking-[-0.03em] text-ink tabular-nums">{chf(x.total, lang)}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line/70 pt-4">
                    <Btn variant="secondary" size="sm" onClick={() => setView(x)}>
                      <IEye size={16} />
                      {t.common.view}
                    </Btn>
                    <Btn variant="ghost" size="sm" onClick={() => pdf(x)}>
                      <IDownload size={16} />
                      {t.common.pdf}
                    </Btn>
                    {canRespond(x) && (
                      <div className="ml-auto flex w-full gap-2 sm:w-auto">
                        <Btn variant="ghost" size="sm" className="flex-1 sm:flex-none" onClick={() => setRejecting(x)}>
                          {p.reject}
                        </Btn>
                        <Btn variant="blue" size="sm" className="flex-1 sm:flex-none" onClick={() => setSigning(x)}>
                          {p.accept}
                        </Btn>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      )}

      <DocumentModal
        doc={view ? proposalDoc(view, t, user) : null}
        onClose={() => setView(null)}
        pdfUrl={view ? api?.documentUrl("proposal", view.id) : null}
        status={view ? <Pill tone={proposalTone[view.status]}>{p.status[view.status] ?? view.rawStatus}</Pill> : undefined}
        actions={
          view && canRespond(view) ? (
            <Btn
              variant="blue"
              onClick={() => {
                const v = view;
                setView(null);
                setSigning(v);
              }}
            >
              {p.accept}
            </Btn>
          ) : undefined
        }
      />

      <SignatureModal
        open={Boolean(signing)}
        onClose={() => setSigning(null)}
        title={p.signTitle}
        intro={p.signIntro}
        consent={p.consent}
        submitLabel={p.signSubmit}
        submittingLabel={p.signing}
        successText={p.signed}
        summary={
          signing && (
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-[0.9375rem] font-semibold text-ink">{signing.title}</p>
                <p className="text-[0.8125rem] text-ink-mute">{signing.number}</p>
              </div>
              <div className="text-right">
                <p className="text-[1.125rem] font-bold tabular-nums text-ink">{chf(signing.total, lang)}</p>
                <button type="button" className="text-[0.8125rem] font-medium text-link hover:underline" onClick={() => pdf(signing)}>
                  {t.common.pdf}
                </button>
              </div>
            </div>
          )
        }
        onSign={async (signature) => {
          if (!signing || !api) return;
          await api.signProposal(signing.id, signature);
          invalidate("proposals", "invoices", "summary", "contracts");
          toast(p.signed);
        }}
      />

      <Modal
        open={Boolean(rejecting)}
        onClose={() => setRejecting(null)}
        title={p.rejectTitle}
        description={p.rejectText}
        size="sm"
        closeLabel={t.common.close}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setRejecting(null)}>
              {t.common.cancel}
            </Btn>
            <Btn variant="danger" onClick={reject} loading={busy}>
              {busy ? p.rejecting : p.rejectSubmit}
            </Btn>
          </>
        }
      >
        <Field label={p.rejectReason} htmlFor="reject-reason" optional={t.common.optional}>
          <Textarea id="reject-reason" rows={4} placeholder={p.rejectPlaceholder} value={reason} onChange={(e) => setReason(e.target.value)} />
        </Field>
        {rejectError && (
          <div className="mt-4">
            <Notice tone="red" icon={<IAlert size={17} />}>
              {rejectError}
            </Notice>
          </div>
        )}
      </Modal>
    </div>
  );
}
