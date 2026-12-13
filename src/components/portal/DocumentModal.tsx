"use client";

import type { ReactNode } from "react";
import { printDocument, type PrintableDoc } from "@/lib/portal/document";
import { chf, date } from "@/lib/portal/format";
import { IDownload, IExternal } from "./icons";
import { usePortal } from "./PortalProvider";
import { Btn, BtnLink, Modal } from "./ui";

/** Dokumentansicht im Portal (Offerte, Vertrag, Rechnung) mit Druck/PDF. */
export default function DocumentModal({ doc, onClose, pdfUrl, status, actions }: { doc: PrintableDoc | null; onClose: () => void; pdfUrl?: string | null; status?: ReactNode; actions?: ReactNode }) {
  const { t, lang } = usePortal();
  const kindLabel = doc ? t.documents[doc.kind] : "";

  return (
    <Modal
      open={Boolean(doc)}
      onClose={onClose}
      title={doc ? doc.title || kindLabel : ""}
      description={doc ? `${kindLabel} ${doc.number}` : undefined}
      size="lg"
      closeLabel={t.common.close}
      footer={
        doc ? (
          <>
            {pdfUrl ? (
              <BtnLink href={pdfUrl} external variant="secondary">
                <IExternal size={16} />
                {t.common.pdf}
              </BtnLink>
            ) : (
              <Btn variant="secondary" onClick={() => printDocument(doc, t, lang)}>
                <IDownload size={16} />
                {t.common.print}
              </Btn>
            )}
            {actions}
          </>
        ) : undefined
      }
    >
      {doc && (
        <div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl bg-mist p-4 text-[0.875rem] sm:grid-cols-4">
            <div>
              <dt className="text-ink-mute">{t.common.number}</dt>
              <dd className="mt-0.5 font-semibold text-ink">{doc.number}</dd>
            </div>
            <div>
              <dt className="text-ink-mute">{t.common.date}</dt>
              <dd className="mt-0.5 font-semibold text-ink">{date(doc.createdAt, lang)}</dd>
            </div>
            {(doc.validUntil || doc.dueDate) && (
              <div>
                <dt className="text-ink-mute">{doc.validUntil ? t.documents.validUntil : t.documents.due}</dt>
                <dd className="mt-0.5 font-semibold text-ink">{date(doc.validUntil ?? doc.dueDate, lang)}</dd>
              </div>
            )}
            <div>
              <dt className="text-ink-mute">{t.common.status}</dt>
              <dd className="mt-1">{status ?? <span className="font-semibold text-ink">{doc.status}</span>}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <div className="hidden grid-cols-[1fr_auto_auto_auto] gap-4 border-b border-line pb-2 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-mute sm:grid">
              <span>{t.common.position}</span>
              <span className="w-12 text-right">{t.common.quantity}</span>
              <span className="w-24 text-right">{t.common.unitPrice}</span>
              <span className="w-28 text-right">{t.common.amount}</span>
            </div>
            <ul>
              {(doc.items.length ? doc.items : [{ title: doc.title, quantity: 1, unitPrice: doc.total, totalPrice: doc.total }]).map((i, idx) => (
                <li key={idx} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line/70 py-3.5 sm:grid-cols-[1fr_auto_auto_auto]">
                  <div className="min-w-0">
                    <p className="text-[0.9375rem] font-medium text-ink">{i.title}</p>
                    {i.description && <p className="mt-0.5 text-[0.8125rem] text-ink-soft">{i.description}</p>}
                    {i.interval && i.interval !== "one_time" && (
                      <span className="mt-1.5 inline-block rounded-full bg-[var(--p-violet-bg)] px-2 py-0.5 text-[0.6875rem] font-semibold text-[var(--p-violet)]">{t.common.intervals[i.interval] ?? i.interval}</span>
                    )}
                    <p className="mt-1 text-[0.8125rem] text-ink-mute sm:hidden">
                      {i.quantity} × {chf(i.unitPrice, lang)}
                    </p>
                  </div>
                  <span className="hidden w-12 text-right text-[0.9375rem] tabular-nums text-ink-soft sm:block">{i.quantity}</span>
                  <span className="hidden w-24 text-right text-[0.9375rem] tabular-nums text-ink-soft sm:block">{chf(i.unitPrice, lang, { prefix: false })}</span>
                  <span className="w-28 text-right text-[0.9375rem] font-semibold tabular-nums text-ink">{chf(i.totalPrice, lang, { prefix: false })}</span>
                </li>
              ))}
            </ul>
            <dl className="ml-auto mt-4 max-w-xs space-y-1.5 text-[0.9375rem]">
              {doc.subtotal !== undefined && doc.subtotal !== doc.total && (
                <div className="flex justify-between gap-6 text-ink-soft">
                  <dt>{t.common.subtotal}</dt>
                  <dd className="tabular-nums">{chf(doc.subtotal, lang)}</dd>
                </div>
              )}
              {Boolean(doc.taxTotal) && (
                <div className="flex justify-between gap-6 text-ink-soft">
                  <dt>{t.common.vat}</dt>
                  <dd className="tabular-nums">{chf(doc.taxTotal ?? 0, lang)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-2.5 text-[1.125rem] font-bold text-ink">
                <dt>
                  {t.common.total}
                  {doc.totalSuffix && <span className="ml-1.5 text-[0.75rem] font-medium text-ink-mute">{doc.totalSuffix}</span>}
                </dt>
                <dd className="tabular-nums">{chf(doc.total, lang)}</dd>
              </div>
            </dl>
            {doc.notes && <p className="mt-6 rounded-2xl bg-mist p-4 text-[0.875rem] leading-relaxed text-ink-soft">{doc.notes}</p>}
            <p className="mt-6 text-[0.75rem] text-ink-mute">{t.documents.terms}</p>
          </div>
        </div>
      )}
    </Modal>
  );
}
