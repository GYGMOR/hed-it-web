/** Datenmodell des Kundenportals (normalisiert aus der hed-it-API bzw. den Demo-Daten). */

export type PortalMode = "live" | "demo";

export type PortalUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role?: string;
  companyName?: string;
  twoFactorEnabled?: boolean;
};

export type LineItem = {
  title: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  /** one_time | monthly | quarterly | yearly */
  interval?: string;
};

export type InvoiceStatus = "open" | "overdue" | "paid" | "draft" | "cancelled";
export type Invoice = {
  id: string;
  number: string;
  title: string;
  status: InvoiceStatus;
  rawStatus: string;
  amount: number;
  subtotal?: number;
  taxTotal?: number;
  items: LineItem[];
  createdAt: string;
  dueDate?: string;
  paidAt?: string;
  companyName?: string;
};

export type ProposalStatus = "pending" | "accepted" | "rejected" | "expired" | "draft";
export type Proposal = {
  id: string;
  number: string;
  title: string;
  status: ProposalStatus;
  rawStatus: string;
  total: number;
  subtotal?: number;
  taxTotal?: number;
  discountPercent?: number;
  items: LineItem[];
  createdAt: string;
  validUntil?: string;
  notes?: string;
  companyName?: string;
  /** Älteres Dokument der API (`_legacy`): nur ansehen, nicht unterschreiben oder ablehnen */
  legacy?: boolean;
};

/** pending = wartet auf Unterschrift (API: pending_signature), review = angefragt, in Prüfung bei hed-it (API: pending) */
export type ContractStatus = "active" | "pending" | "review" | "cancelled" | "ended" | "document" | "other";
export type Contract = {
  id: string;
  number: string;
  title: string;
  status: ContractStatus;
  rawStatus: string;
  source: "contract" | "file";
  /** Monatlicher Wert in CHF */
  monthlyValue: number;
  total?: number;
  paymentCycle?: string;
  date: string;
  nextBilling?: string;
  items: LineItem[];
  notes?: string;
  /** Link auf ein hochgeladenes Dokument (source = file) */
  path?: string;
  companyName?: string;
};

export type TicketStatus = "open" | "progress" | "waiting" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "critical";
export type TicketType = "support" | "incident" | "request" | "billing" | "cancellation";
export type Ticket = {
  id: string;
  number: string;
  title: string;
  description: string;
  status: TicketStatus;
  rawStatus: string;
  priority: TicketPriority;
  type: string;
  createdAt: string;
  updatedAt?: string;
};

export type TicketMessage = {
  id: string;
  senderId: string;
  message: string;
  createdAt: string;
  firstName?: string;
  lastName?: string;
  /** "customer" = Kundin/Kunde, alles andere = hed-it */
  role?: string;
  attachmentName?: string;
  attachmentUrl?: string;
};

export type TicketDetail = Ticket & { messages: TicketMessage[] };

export type Summary = {
  activeContracts: number;
  openTickets: number;
  openInvoices: number;
};

export type Profile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  industry: string;
  address: string;
};

export type LoginResult =
  | { kind: "success"; token: string; user: PortalUser }
  | { kind: "twoFactor"; userId: string };

export type RegisterInput = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  companyName: string;
  domain: string;
  address: string;
};

export type NewTicketInput = {
  title: string;
  description: string;
  priority: TicketPriority;
  type: TicketType;
};

/** Body von POST /api/portal/contracts/upgrade (Feldnamen wie im bisherigen Portal) */
export type ServiceRequest = {
  serviceId: string;
  serviceName: string;
  /** Freitext wie bisher, z. B. "490 einmalig + 49 / Monat" */
  price: string;
  type: "monthly" | "onetime";
};

export type PaymentSession = { publishableKey: string; clientSecret: string };

export type TwoFactorSetup = { qrCodeUrl: string; secret: string };

export type DocumentKind = "proposal" | "invoice" | "contract";

/** Eine Schnittstelle, zwei Umsetzungen: echte API (http) und Demo (sessionStorage). */
export interface PortalApi {
  readonly mode: PortalMode;
  summary(): Promise<Summary>;
  invoices(): Promise<Invoice[]>;
  proposals(): Promise<Proposal[]>;
  contracts(): Promise<Contract[]>;
  tickets(): Promise<Ticket[]>;
  ticket(id: string): Promise<TicketDetail>;
  createTicket(input: NewTicketInput): Promise<{ id?: string }>;
  sendMessage(ticketId: string, message: string): Promise<TicketMessage>;
  uploadAttachment(ticketId: string, file: File): Promise<TicketMessage>;
  signProposal(id: string, signatureData: string): Promise<void>;
  rejectProposal(id: string, reason: string): Promise<void>;
  signContract(id: string, signatureData: string): Promise<void>;
  requestService(input: ServiceRequest): Promise<string | undefined>;
  startPayment(invoiceId: string): Promise<PaymentSession>;
  markPaid(invoiceId: string): Promise<void>;
  profile(): Promise<Profile>;
  updateProfile(profile: Profile): Promise<void>;
  me(): Promise<PortalUser>;
  setupTwoFactor(): Promise<TwoFactorSetup>;
  enableTwoFactor(code: string): Promise<void>;
  requestPasswordChange(email: string): Promise<void>;
  /** URL eines serverseitig erzeugten PDFs (falls vorhanden) */
  documentUrl(kind: DocumentKind, id: string): string | null;
}
