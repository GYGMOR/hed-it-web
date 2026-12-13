import type { PortalDictionary } from "@/content/portal";
import type { Locale } from "@/lib/i18n";
import type { PrintableDoc } from "@/lib/portal/document";
import { ApiError } from "@/lib/portal/http";
import type { Contract, ContractStatus, Invoice, InvoiceStatus, PortalUser, Proposal, ProposalStatus, TicketPriority, TicketStatus } from "@/lib/portal/types";
import type { Tone } from "./ui";

export const invoiceTone: Record<InvoiceStatus, Tone> = { open: "blue", overdue: "red", paid: "green", draft: "gray", cancelled: "gray" };
export const proposalTone: Record<ProposalStatus, Tone> = { pending: "orange", accepted: "green", rejected: "gray", expired: "gray", draft: "gray" };
export const contractTone: Record<ContractStatus, Tone> = { active: "green", pending: "orange", review: "blue", cancelled: "gray", ended: "gray", document: "blue", other: "gray" };

/**
 * Offerte kann unterschrieben oder abgelehnt werden: wie im bisherigen Portal nur Status «sent»
 * und keine älteren Dokumente (`_legacy`).
 */
export const canRespond = (p: Proposal) => p.status === "pending" && !p.legacy && (!p.rawStatus || p.rawStatus.toLowerCase() === "sent");

/** Meldung des Servers (json.error / json.message) anzeigen, sonst einen allgemeinen Text. */
export function errorText(err: unknown, t: PortalDictionary, fallback: string = t.common.errorText) {
  if (err instanceof ApiError) {
    if (err.code === "network") return t.common.errorNetwork;
    if (err.message && err.message !== err.code) return err.message;
  }
  return fallback;
}
export const ticketTone: Record<TicketStatus, Tone> = { open: "blue", progress: "violet", waiting: "orange", closed: "green" };
export const priorityTone: Record<TicketPriority, Tone> = { low: "gray", medium: "blue", high: "orange", critical: "red" };

export function contractLabel(c: Contract, t: PortalDictionary) {
  return c.status === "other" ? c.rawStatus || "–" : t.contracts.status[c.status];
}

const customer = (user: PortalUser | null, company?: string) => ({
  name: [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "",
  company: company || user?.companyName,
});

export function proposalDoc(p: Proposal, t: PortalDictionary, user: PortalUser | null): PrintableDoc {
  return {
    kind: "proposal",
    number: p.number,
    title: p.title,
    status: t.proposals.status[p.status] ?? p.rawStatus,
    createdAt: p.createdAt,
    validUntil: p.validUntil,
    customer: customer(user, p.companyName),
    items: p.items,
    subtotal: p.subtotal,
    discountPercent: p.discountPercent,
    taxTotal: p.taxTotal,
    total: p.total,
    notes: p.notes,
  };
}

export function invoiceDoc(i: Invoice, t: PortalDictionary, user: PortalUser | null): PrintableDoc {
  return {
    kind: "invoice",
    number: i.number,
    title: i.title || t.documents.invoice,
    status: t.invoices.status[i.status] ?? i.rawStatus,
    createdAt: i.createdAt,
    dueDate: i.dueDate,
    customer: customer(user, i.companyName),
    items: i.items,
    subtotal: i.subtotal,
    taxTotal: i.taxTotal,
    total: i.amount,
  };
}

export function contractDoc(c: Contract, t: PortalDictionary, user: PortalUser | null, lang: Locale): PrintableDoc {
  const items = c.items.length ? c.items : [{ title: c.title, quantity: 1, unitPrice: c.monthlyValue, totalPrice: c.monthlyValue, interval: "monthly" }];
  const recurring = items.some((i) => i.interval && i.interval !== "one_time");
  return {
    kind: "contract",
    number: c.number,
    title: c.title,
    status: contractLabel(c, t),
    createdAt: c.date,
    customer: customer(user, c.companyName),
    items,
    total: c.total ?? items.reduce((s, i) => s + i.totalPrice, 0),
    totalSuffix: recurring ? (lang === "de" ? "wiederkehrend" : "recurring") : undefined,
    notes: c.notes,
  };
}

export function greeting(t: PortalDictionary) {
  // formatToParts, weil "de-CH" die Stunde als «13 Uhr» formatiert (Number() ergäbe NaN)
  const part = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Zurich" }).formatToParts(new Date()).find((p) => p.type === "hour");
  const hour = Number(part?.value ?? new Date().getHours());
  if (hour < 11) return t.dashboard.greeting.morning;
  if (hour < 18) return t.dashboard.greeting.day;
  return t.dashboard.greeting.evening;
}
