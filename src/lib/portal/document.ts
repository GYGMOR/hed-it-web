"use client";

import type { PortalDictionary } from "@/content/portal";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { chf, date } from "./format";
import type { LineItem } from "./types";

export type PrintableDoc = {
  kind: "proposal" | "contract" | "invoice";
  number: string;
  title: string;
  status: string;
  createdAt: string;
  dueDate?: string;
  validUntil?: string;
  customer: { name: string; company?: string; address?: string };
  items: LineItem[];
  subtotal?: number;
  discountPercent?: number;
  taxTotal?: number;
  total: number;
  notes?: string;
  totalSuffix?: string;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/** Erzeugt ein druckfertiges A4-Dokument (Drucken → «Als PDF sichern»). */
export function printDocument(doc: PrintableDoc, t: PortalDictionary, lang: Locale) {
  const w = window.open("", "_blank", "width=900,height=1100");
  if (!w) return false;
  const label = t.documents[doc.kind];
  const interval = (i?: string) => (i && i !== "one_time" ? `<div class="int">${esc(t.common.intervals[i] ?? i)}</div>` : "");
  const rows = doc.items
    .map(
      (i) => `<tr><td><div class="it">${esc(i.title)}</div>${i.description ? `<div class="desc">${esc(i.description)}</div>` : ""}${interval(i.interval)}</td><td class="r">${i.quantity}</td><td class="r">${chf(i.unitPrice, lang, { prefix: false })}</td><td class="r b">${chf(i.totalPrice, lang, { prefix: false })}</td></tr>`,
    )
    .join("");
  const sums: string[] = [];
  if (doc.subtotal !== undefined && doc.subtotal !== doc.total) sums.push(`<tr><td>${esc(t.common.subtotal)}</td><td class="r">${chf(doc.subtotal, lang)}</td></tr>`);
  if (doc.discountPercent) sums.push(`<tr><td>${esc(t.common.discount)} ${doc.discountPercent} %</td><td class="r">–</td></tr>`);
  if (doc.taxTotal) sums.push(`<tr><td>${esc(t.common.vat)}</td><td class="r">${chf(doc.taxTotal, lang)}</td></tr>`);
  sums.push(`<tr class="tot"><td>${esc(t.common.total)}${doc.totalSuffix ? ` <span>${esc(doc.totalSuffix)}</span>` : ""}</td><td class="r">${chf(doc.total, lang)}</td></tr>`);

  const meta = [
    [t.common.number, doc.number],
    [t.common.date, date(doc.createdAt, lang)],
    doc.validUntil ? [t.documents.validUntil, date(doc.validUntil, lang)] : null,
    doc.dueDate ? [t.documents.due, date(doc.dueDate, lang)] : null,
    [t.common.status, doc.status],
  ].filter(Boolean) as string[][];

  w.document.write(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(label)} ${esc(doc.number)}</title><style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Helvetica,Arial,sans-serif;color:#1d1d1f;background:#fff;padding:56px 56px 40px;max-width:860px;margin:0 auto;font-size:13px;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.top{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:28px;border-bottom:1px solid #d2d2d7}
.logo{font-size:26px;font-weight:800;letter-spacing:-1px}.logo span{background:linear-gradient(92deg,#2997ff,#6f6bff,#b45cff,#ff6a8d);-webkit-background-clip:text;background-clip:text;color:transparent}
.from{margin-top:6px;color:#6e6e73;font-size:11.5px}
.kind{text-align:right}.kind h1{font-size:26px;letter-spacing:-.8px}.kind p{color:#6e6e73;margin-top:2px}
.grid{display:flex;justify-content:space-between;gap:40px;margin:32px 0}
.lbl{font-size:10.5px;text-transform:uppercase;letter-spacing:.12em;color:#86868b;margin-bottom:6px;font-weight:600}
.meta td{padding:2px 0 2px 24px;text-align:right}.meta td:first-child{color:#6e6e73;padding-left:0;text-align:left}
h2{font-size:18px;letter-spacing:-.4px;margin-bottom:16px}
table.items{width:100%;border-collapse:collapse}
table.items th{font-size:10.5px;text-transform:uppercase;letter-spacing:.1em;color:#86868b;text-align:left;padding:10px 8px;border-bottom:1px solid #d2d2d7;font-weight:600}
table.items td{padding:12px 8px;border-bottom:1px solid #ececf0;vertical-align:top}
.r{text-align:right!important;white-space:nowrap}.b{font-weight:600}
.it{font-weight:600}.desc{color:#6e6e73;font-size:12px;margin-top:2px}.int{color:#6f6bff;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-top:3px}
table.sums{margin-left:auto;margin-top:18px;min-width:300px;border-collapse:collapse}
table.sums td{padding:6px 8px}table.sums td:first-child{color:#6e6e73}
table.sums .tot td{font-size:16px;font-weight:700;color:#1d1d1f;border-top:2px solid #1d1d1f;padding-top:10px}.tot span{font-size:11px;font-weight:500;color:#6e6e73}
.notes{margin-top:32px;padding:16px 18px;background:#f5f5f7;border-radius:12px;color:#424245}
.foot{margin-top:48px;padding-top:16px;border-top:1px solid #d2d2d7;color:#86868b;font-size:11px;display:flex;justify-content:space-between;gap:24px}
@media print{body{padding:0}@page{size:A4;margin:18mm 16mm}}
</style></head><body>
<div class="top"><div><div class="logo">HED<span>»IT</span></div><div class="from">${esc(site.owner)} · ${site.address.street ? `${esc(site.address.street)}, ` : ""}${esc(site.address.zip)} ${esc(site.address.city)} ${esc(site.address.canton)} · ${esc(site.email)}${site.phone ? ` · ${esc(site.phone)}` : ""} · ${esc(site.domain)}</div></div>
<div class="kind"><h1>${esc(label)}</h1><p>${esc(doc.number)}</p></div></div>
<div class="grid"><div><div class="lbl">${esc(t.documents.to)}</div><div><strong>${esc(doc.customer.company || doc.customer.name)}</strong></div>${doc.customer.company ? `<div>${esc(doc.customer.name)}</div>` : ""}${doc.customer.address ? `<div>${esc(doc.customer.address).replace(/\n/g, "<br>")}</div>` : ""}</div>
<table class="meta">${meta.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table></div>
<h2>${esc(doc.title || label)}</h2>
<table class="items"><thead><tr><th>${esc(t.common.position)}</th><th class="r">${esc(t.common.quantity)}</th><th class="r">${esc(t.common.unitPrice)}</th><th class="r">${esc(t.common.amount)}</th></tr></thead><tbody>${rows || `<tr><td colspan="4">${esc(doc.title)}</td></tr>`}</tbody></table>
<table class="sums">${sums.join("")}</table>
${doc.notes ? `<div class="notes">${esc(doc.notes)}</div>` : ""}
<div class="foot"><span>${esc(t.documents.terms)}</span><span>${esc(site.name)} · ${esc(site.domain)}</span></div>
<script>window.onload=function(){setTimeout(function(){window.print()},250)}</script>
</body></html>`);
  w.document.close();
  return true;
}
