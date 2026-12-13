import { getToken, normalizeStoredUser } from "./session";
import type {
  Contract,
  ContractStatus,
  DocumentKind,
  Invoice,
  InvoiceStatus,
  LineItem,
  LoginResult,
  NewTicketInput,
  PaymentSession,
  PortalApi,
  PortalUser,
  Profile,
  Proposal,
  ProposalStatus,
  RegisterInput,
  ServiceRequest,
  Summary,
  Ticket,
  TicketDetail,
  TicketMessage,
  TicketPriority,
  TicketStatus,
  TwoFactorSetup,
} from "./types";

/**
 * Anbindung an die bestehende hed-it-API (Node.js, JWT im Authorization-Header).
 * Standard: gleiche Domain (/api/…). Für eine andere Adresse NEXT_PUBLIC_PORTAL_API setzen,
 * z. B. "https://hed-it.ch" (dann muss der Server CORS erlauben).
 */
export const API_BASE = (process.env.NEXT_PUBLIC_PORTAL_API ?? "").replace(/\/+$/, "");

export type ApiErrorCode = "network" | "unauthorized" | "server" | "stripe";

export class ApiError extends Error {
  code: ApiErrorCode;
  status?: number;
  constructor(code: ApiErrorCode, message?: string, status?: number) {
    super(message || code);
    this.code = code;
    this.status = status;
  }
}

export const UNAUTHORIZED_EVENT = "hedit:portal-unauthorized";

type Json = Record<string, unknown>;

/** Fehlertext wie im bisherigen Portal: json.error, sonst json.message */
const errorOf = (json: Json) => (typeof json.error === "string" && json.error ? json.error : typeof json.message === "string" && json.message ? json.message : undefined);

/**
 * Relative Pfade aus der API (z. B. Vertrags-PDFs, Ticket-Anhänge unter /uploads/…) auf API_BASE beziehen.
 * Ohne API_BASE (gleiche Domain) bleibt der Pfad unverändert, wie im bisherigen Portal.
 */
export function apiUrl(path?: string): string | undefined {
  if (!path) return undefined;
  if (!API_BASE || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

/**
 * @param expireOn401 false: ein 401 beendet die Sitzung nicht, sondern zeigt die Meldung des Servers
 *   (z. B. falls /api/auth/2fa/enable einen falschen Code mit 401 beantwortet).
 */
async function request(path: string, init: { method?: string; body?: unknown; form?: FormData; auth?: boolean; expireOn401?: boolean } = {}): Promise<Json> {
  const { method = "GET", body, form, auth = true, expireOn401 = true } = init;
  const headers: Record<string, string> = { Accept: "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw new ApiError("network");
  }

  if (auth && expireOn401 && res.status === 401) {
    if (typeof window !== "undefined") window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    throw new ApiError("unauthorized", undefined, 401);
  }

  let json: Json;
  try {
    json = ((await res.json()) ?? {}) as Json;
  } catch {
    // z. B. HTML-Fehlerseite, wenn die API unter dieser Adresse nicht erreichbar ist
    throw new ApiError(res.ok ? "server" : "network", undefined, res.status);
  }
  if (!res.ok || json.success === false) {
    throw new ApiError("server", errorOf(json), res.status);
  }
  return json;
}

/* ---------- Normalisierung ---------- */

const num = (v: unknown) => {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? "").replace(/[^0-9.\-]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const str = (v: unknown) => (v === null || v === undefined ? "" : String(v));
const opt = (v: unknown) => (v === null || v === undefined || v === "" ? undefined : String(v));
const shortId = (id: string) => id.replace(/-/g, "").slice(0, 8).toUpperCase();
const isPast = (date?: string) => {
  if (!date) return false;
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return false;
  d.setHours(23, 59, 59, 999);
  return d.getTime() < Date.now();
};

function parseItems(raw: unknown): LineItem[] {
  let list: unknown = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw);
    } catch {
      list = [];
    }
  }
  if (!Array.isArray(list)) return [];
  return list.map((entry) => {
    const it = (entry ?? {}) as Json;
    const quantity = num(it.quantity ?? it.qty) || 1;
    const unitPrice = num(it.unit_price ?? it.unitPrice ?? it.price);
    const totalPrice = num(it.total_price ?? it.totalPrice ?? it.total) || quantity * unitPrice;
    return {
      title: str(it.title ?? it.name ?? it.description),
      description: it.title ? opt(it.description) : undefined,
      quantity,
      unitPrice,
      totalPrice,
      interval: opt(it.billing_interval ?? it.interval),
    };
  });
}

function invoiceStatus(raw: string, due?: string): InvoiceStatus {
  const s = raw.toLowerCase();
  if (s === "paid") return "paid";
  if (["cancelled", "canceled", "void", "storniert"].includes(s)) return "cancelled";
  if (s === "draft") return "draft";
  if (s === "overdue") return "overdue";
  return isPast(due) ? "overdue" : "open";
}

export function toInvoice(r: Json): Invoice {
  const id = str(r.id);
  const due = opt(r.due_date);
  const rawStatus = str(r.status);
  return {
    id,
    number: str(r.invoice_number) || `RE-${shortId(id)}`,
    title: str(r.title) || "",
    status: invoiceStatus(rawStatus, due),
    rawStatus,
    amount: num(r.amount ?? r.total),
    subtotal: r.subtotal !== undefined ? num(r.subtotal) : undefined,
    taxTotal: r.tax_total !== undefined ? num(r.tax_total) : undefined,
    items: parseItems(r.items),
    createdAt: str(r.created_at ?? r.date),
    dueDate: due,
    paidAt: opt(r.paid_at),
    companyName: opt(r.company_name),
  };
}

function proposalStatus(raw: string, validUntil?: string): ProposalStatus {
  const s = raw.toLowerCase();
  if (["accepted", "signed", "converted"].includes(s)) return "accepted";
  if (["rejected", "declined"].includes(s)) return "rejected";
  if (s === "expired") return "expired";
  if (s === "draft") return "draft";
  return isPast(validUntil) ? "expired" : "pending";
}

export function toProposal(r: Json): Proposal {
  const id = str(r.id);
  const validUntil = opt(r.valid_until);
  const rawStatus = str(r.status);
  return {
    id,
    number: str(r.proposal_number) || `OF-${shortId(id)}`,
    title: str(r.title) || "",
    status: proposalStatus(rawStatus, validUntil),
    rawStatus,
    total: num(r.total),
    subtotal: r.subtotal !== undefined ? num(r.subtotal) : undefined,
    taxTotal: r.tax_total !== undefined ? num(r.tax_total) : undefined,
    discountPercent: num(r.discount_percent) || undefined,
    items: parseItems(r.items),
    createdAt: str(r.created_at),
    validUntil,
    notes: opt(r.notes),
    companyName: opt(r.company_name),
    legacy: r._legacy ? true : undefined,
  };
}

function contractStatus(raw: string, source: string): ContractStatus {
  if (source === "file") return "document";
  const s = raw.toLowerCase();
  if (s === "active") return "active";
  // Unterschreiben nur bei pending_signature (wie bisher); "pending" = angefragt, wartet auf hed-it
  if (s.includes("signature")) return "pending";
  if (s.includes("pending") || s === "sent" || s === "requested") return "review";
  if (["cancelled", "canceled", "terminated", "gekündigt"].includes(s)) return "cancelled";
  if (["expired", "ended", "completed", "inactive"].includes(s)) return "ended";
  return "other";
}

export function toContract(r: Json): Contract {
  const id = str(r.id);
  const source = r.source === "file" ? "file" : "contract";
  const rawStatus = str(r.status);
  return {
    id,
    number: str(r.contract_number) || `CON-${shortId(id)}`,
    title: str(r.name ?? r.title),
    status: contractStatus(rawStatus, source),
    rawStatus,
    source,
    monthlyValue: num(r.monthly_value),
    total: r.total !== undefined ? num(r.total) : undefined,
    paymentCycle: opt(r.payment_cycle),
    date: str(r.date ?? r.start_date ?? r.created_at),
    nextBilling: opt(r.next_billing_date ?? r.next_billing),
    items: parseItems(r.items),
    notes: opt(r.notes),
    path: apiUrl(opt(r.path)),
    companyName: opt(r.company_name),
  };
}

function ticketStatus(raw: string): TicketStatus {
  const s = raw.toLowerCase();
  if (["closed", "resolved", "done"].includes(s)) return "closed";
  if (["in_progress", "progress", "working"].includes(s)) return "progress";
  if (s.startsWith("waiting") || s === "pending") return "waiting";
  return "open";
}

function ticketPriority(raw: string): TicketPriority {
  const s = raw.toLowerCase();
  if (s === "urgent") return "critical";
  return (["low", "medium", "high", "critical"].includes(s) ? s : "medium") as TicketPriority;
}

export function toTicket(r: Json): Ticket {
  const id = str(r.id);
  const rawStatus = str(r.status);
  return {
    id,
    number: str(r.ticket_number) || shortId(id),
    title: str(r.title ?? r.subject),
    description: str(r.description),
    status: ticketStatus(rawStatus),
    rawStatus,
    priority: ticketPriority(str(r.priority)),
    type: str(r.type) || "support",
    createdAt: str(r.created_at),
    updatedAt: opt(r.updated_at),
  };
}

export function toMessage(r: Json): TicketMessage {
  const url = opt(r.attachment_url);
  // Das bisherige Portal zeigt einen Anhang an, sobald attachment_url gesetzt ist
  const last = url ? url.split(/[?#]/)[0].split("/").pop() || "" : "";
  let fileName: string | undefined = last || undefined;
  try {
    fileName = decodeURIComponent(last) || undefined;
  } catch {}
  return {
    id: str(r.id) || String(Date.now()),
    senderId: str(r.sender_id),
    message: str(r.message),
    createdAt: str(r.created_at) || new Date().toISOString(),
    firstName: opt(r.first_name),
    lastName: opt(r.last_name),
    role: opt(r.role),
    attachmentName: opt(r.attachment_name) ?? fileName,
    attachmentUrl: apiUrl(url),
  };
}

const list = (json: Json) => (Array.isArray(json.data) ? (json.data as Json[]) : []);

/* ---------- Authentifizierung (ohne Token) ---------- */

export async function apiLogin(email: string, password: string): Promise<LoginResult> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, password, botVerificationChecked: true }),
    });
  } catch {
    throw new ApiError("network");
  }
  let json: Json;
  try {
    json = ((await res.json()) ?? {}) as Json;
  } catch {
    throw new ApiError("network", undefined, res.status);
  }
  // Wie bisher: zuerst requires2FA (zweiter Schritt mit userId), dann success + token + user
  if (json.requires2FA) return { kind: "twoFactor", userId: str(json.userId) };
  if (json.success && typeof json.token === "string") {
    const user = normalizeStoredUser(json.user) ?? { id: "", email, firstName: "", lastName: "" };
    return { kind: "success", token: json.token, user: { ...user, email: user.email || email } };
  }
  throw new ApiError("server", errorOf(json), res.status);
}

export async function apiVerifyTwoFactor(userId: string, code: string): Promise<LoginResult> {
  const json = await request("/api/auth/2fa/login-verify", { method: "POST", body: { userId, code }, auth: false });
  const user = normalizeStoredUser(json.user);
  if (typeof json.token !== "string" || !user) throw new ApiError("server");
  return { kind: "success", token: json.token, user };
}

export async function apiRegister(input: RegisterInput): Promise<void> {
  await request("/api/auth/register", { method: "POST", body: { ...input, botVerificationChecked: true }, auth: false });
}

export async function apiForgotPassword(email: string): Promise<void> {
  await request("/api/auth/forgot-password", { method: "POST", body: { email }, auth: false });
}

export async function apiResetPassword(token: string, password: string): Promise<void> {
  await request("/api/auth/reset-password", { method: "POST", body: { token, password }, auth: false });
}

/* ---------- Portal ---------- */

export class HttpApi implements PortalApi {
  readonly mode = "live" as const;

  async summary(): Promise<Summary> {
    const json = await request("/api/portal/dashboard");
    const d = (json.data ?? {}) as Json;
    return { activeContracts: num(d.activeContracts), openTickets: num(d.openTickets), openInvoices: num(d.openInvoices) };
  }

  async invoices() {
    return list(await request("/api/portal/invoices")).map(toInvoice);
  }

  async proposals() {
    return list(await request("/api/portal/proposals")).map(toProposal);
  }

  async contracts() {
    return list(await request("/api/portal/contracts")).map(toContract);
  }

  async tickets() {
    return list(await request("/api/portal/tickets")).map(toTicket);
  }

  async ticket(id: string): Promise<TicketDetail> {
    const json = await request(`/api/portal/tickets/${encodeURIComponent(id)}`);
    const d = (json.data ?? {}) as Json;
    const base = toTicket({ id, ...((d.ticket as Json) ?? d) });
    const messages = Array.isArray(d.messages) ? (d.messages as Json[]).map(toMessage) : [];
    return { ...base, messages };
  }

  async createTicket(input: NewTicketInput) {
    // Body wie bisher: { title, description, priority, type }
    const json = await request("/api/portal/tickets", { method: "POST", body: input });
    // Das bisherige Portal hat die Antwort nicht ausgewertet; die ID wird nur für Anhänge gebraucht
    const d = json.data && typeof json.data === "object" ? (json.data as Json) : {};
    const nested = (d.ticket ?? json.ticket ?? {}) as Json;
    return { id: opt(d.id ?? nested.id ?? json.ticketId ?? json.id ?? d.ticketId) };
  }

  async sendMessage(ticketId: string, message: string) {
    const json = await request(`/api/portal/tickets/${encodeURIComponent(ticketId)}/messages`, { method: "POST", body: { message } });
    const d = json.data && typeof json.data === "object" ? (json.data as Json) : {};
    return toMessage({ message, role: "customer", created_at: new Date().toISOString(), ...d });
  }

  async uploadAttachment(ticketId: string, file: File) {
    const form = new FormData();
    form.append("file", file);
    const json = await request(`/api/portal/tickets/${encodeURIComponent(ticketId)}/attachments`, { method: "POST", form });
    const d = json.data && typeof json.data === "object" ? (json.data as Json) : {};
    return toMessage({ attachment_name: file.name, role: "customer", ...d });
  }

  async signProposal(id: string, signatureData: string) {
    await request(`/api/portal/proposals/${encodeURIComponent(id)}/sign`, { method: "POST", body: { signatureData } });
  }

  async rejectProposal(id: string, reason: string) {
    await request(`/api/portal/proposals/${encodeURIComponent(id)}/reject`, { method: "POST", body: { reason } });
  }

  async signContract(id: string, signatureData: string) {
    await request(`/api/portal/contracts/${encodeURIComponent(id)}/sign`, { method: "POST", body: { signatureData } });
  }

  async requestService(input: ServiceRequest) {
    const json = await request("/api/portal/contracts/upgrade", { method: "POST", body: input });
    return typeof json.message === "string" ? json.message : undefined;
  }

  async startPayment(invoiceId: string): Promise<PaymentSession> {
    const [config, intent] = await Promise.all([
      request("/api/stripe/config"),
      request("/api/stripe/payment-intent", { method: "POST", body: { invoice_id: invoiceId } }),
    ]);
    const publishableKey = str(config.publishable_key ?? config.publishableKey);
    const clientSecret = str(intent.client_secret ?? intent.clientSecret);
    if (!publishableKey || publishableKey.includes("REPLACE") || !clientSecret) throw new ApiError("stripe");
    return { publishableKey, clientSecret };
  }

  async markPaid() {
    // Der Zahlungsstatus wird serverseitig (Stripe-Webhook) gesetzt.
  }

  async profile(): Promise<Profile> {
    const json = await request("/api/portal/profile");
    const d = (json.data ?? {}) as Json;
    const c = (d.contact ?? {}) as Json;
    const co = (d.company ?? {}) as Json;
    return {
      firstName: str(c.first_name),
      lastName: str(c.last_name),
      email: str(c.email),
      phone: str(c.phone),
      companyName: str(co.name),
      website: str(co.website),
      industry: str(co.industry),
      address: str(co.address),
    };
  }

  async updateProfile(p: Profile) {
    await request("/api/portal/profile", {
      method: "PATCH",
      body: {
        firstName: p.firstName,
        lastName: p.lastName,
        phone: p.phone,
        companyName: p.companyName,
        website: p.website,
        industry: p.industry,
        address: p.address,
      },
    });
  }

  async me(): Promise<PortalUser> {
    const json = await request("/api/users/me");
    const user = normalizeStoredUser(json.user ?? json.data);
    if (!user) throw new ApiError("server");
    return user;
  }

  async setupTwoFactor(): Promise<TwoFactorSetup> {
    const json = await request("/api/auth/2fa/setup", { method: "POST", body: {} });
    return { qrCodeUrl: str(json.qrCodeUrl), secret: str(json.secret) };
  }

  async enableTwoFactor(code: string) {
    // Ein falscher Code darf nicht als abgelaufene Sitzung gelten (bisher: Meldung json.error anzeigen)
    await request("/api/auth/2fa/enable", { method: "POST", body: { code }, expireOn401: false });
  }

  async requestPasswordChange(email: string) {
    await apiForgotPassword(email);
  }

  documentUrl(kind: DocumentKind, id: string) {
    const token = getToken();
    if (!token) return null;
    const q = `?token=${encodeURIComponent(token)}`;
    if (kind === "proposal") return `${API_BASE}/api/proposals/${encodeURIComponent(id)}/document${q}`;
    if (kind === "invoice") return `${API_BASE}/api/invoices/${encodeURIComponent(id)}/document${q}`;
    return null;
  }
}
