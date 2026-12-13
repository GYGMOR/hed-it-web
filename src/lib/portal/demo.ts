import type { Locale } from "@/lib/i18n";
import type {
  Contract,
  Invoice,
  LineItem,
  NewTicketInput,
  PortalApi,
  PortalUser,
  Profile,
  Proposal,
  ServiceRequest,
  Ticket,
  TicketDetail,
  TicketMessage,
} from "./types";

/**
 * Demo-Modus: realistische Beispieldaten einer Schweizer KMU-Kundin.
 * Alles bleibt im sessionStorage dieses Tabs, es wird nichts übertragen.
 */

/** hed-it ist nicht MWST-pflichtig: Beispielbelege ohne MWST. */
export const VAT_RATE = 0;
const DAY = 86_400_000;
const HOUR = 3_600_000;
const TEAM_ID = "team-joel";

type DemoState = {
  version: 2;
  user: PortalUser;
  profile: Profile;
  proposals: Proposal[];
  contracts: Contract[];
  invoices: Invoice[];
  tickets: TicketDetail[];
  counters: { invoice: number; ticket: number; contract: number };
};

const round = (n: number) => Math.round(n * 100) / 100;
const iso = (offsetMs: number) => new Date(Date.now() + offsetMs).toISOString();
const item = (title: string, quantity: number, unitPrice: number, interval = "one_time", description?: string): LineItem => ({
  title,
  description,
  quantity,
  unitPrice,
  totalPrice: round(quantity * unitPrice),
  interval,
});
const sum = (items: LineItem[]) => round(items.reduce((s, i) => s + i.totalPrice, 0));
const withVat = (net: number) => ({ subtotal: net, taxTotal: round(net * VAT_RATE), total: round(net * (1 + VAT_RATE)) });

function firstOfNextMonth() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth() + 1, 1, 9).toISOString();
}
function monthName(lang: Locale, offset = 0) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + offset);
  return d.toLocaleDateString(lang === "de" ? "de-CH" : "en-GB", { month: "long", year: "numeric" });
}

function seed(lang: Locale): DemoState {
  const de = lang === "de";
  const user: PortalUser = {
    id: "demo-anna",
    email: "anna.muster@muster-ag.ch",
    firstName: "Anna",
    lastName: "Muster",
    role: "customer",
    companyName: "Muster AG",
    twoFactorEnabled: false,
  };
  const msg = (m: Partial<TicketMessage> & { message: string; at: number; team?: boolean }): TicketMessage => ({
    id: `m-${Math.random().toString(36).slice(2, 9)}`,
    senderId: m.team ? TEAM_ID : user.id,
    message: m.message,
    createdAt: iso(m.at),
    firstName: m.team ? "Joel" : user.firstName,
    lastName: m.team ? "Hediger" : user.lastName,
    role: m.team ? "admin" : "customer",
    attachmentName: m.attachmentName,
    attachmentUrl: m.attachmentUrl,
  });

  const p1Items = [
    item(de ? "Konzept & individuelles Screendesign" : "Concept & custom screen design", 1, 2000, "one_time", de ? "Workshop, Sitemap, Design für Desktop und Smartphone" : "Workshop, sitemap, design for desktop and mobile"),
    item(de ? "Unternehmenswebseite (bis 15 Seiten)" : "Corporate website (up to 15 pages)", 1, 3500, "one_time", "Next.js, responsive, Core Web Vitals"),
    item(de ? "CMS – Inhalte selbst pflegen" : "CMS – edit content yourself", 1, 1400),
    item(de ? "SEO Pro – sichtbar bei Google" : "SEO Pro – visible on Google", 1, 800, "one_time", de ? "Keyword-Recherche, On-Page-SEO, Schema.org" : "Keyword research, on-page SEO, schema.org"),
    item(de ? "Zusätzliche Sprache (Englisch)" : "Additional language (German)", 1, 600),
    item(de ? "Hosting Business inkl. SSL, Backup & E-Mail" : "Business hosting incl. SSL, backup & email", 1, 189, "yearly"),
  ];
  const p2Items = [
    item(de ? "Analyse & Migrationsplan" : "Analysis & migration plan", 1, 450),
    item(de ? "Migration Postfächer" : "Mailbox migration", 12, 85),
    item(de ? "Einrichtung Teams & SharePoint" : "Teams & SharePoint setup", 1, 600),
    item(de ? "Mitarbeiterschulung (Std.)" : "Staff training (hours)", 2, 150),
  ];
  const p3Items = [
    item(de ? "B2B-Login & kundenspezifische Preislisten" : "B2B login & customer price lists", 1, 3200),
    item(de ? "Schnittstelle zum ERP (Abacus)" : "ERP integration (Abacus)", 1, 1500),
  ];
  const v1 = withVat(sum(p1Items));
  const v2 = withVat(sum(p2Items));
  const v3 = withVat(sum(p3Items));

  const proposals: Proposal[] = [
    { id: "p-018", number: "OF-2026-018", title: de ? "Relaunch Unternehmenswebseite" : "Corporate website relaunch", status: "pending", rawStatus: "sent", total: v1.total, subtotal: v1.subtotal, taxTotal: v1.taxTotal, items: p1Items, createdAt: iso(-3 * DAY), validUntil: iso(27 * DAY), notes: de ? "Umsetzung in 6 bis 8 Wochen ab Unterschrift. Zahlbar 50 % bei Auftrag, 50 % bei Livegang." : "Delivery within 6 to 8 weeks of signing. 50% payable on order, 50% at launch.", companyName: "Muster AG" },
    { id: "p-012", number: "OF-2026-012", title: de ? "Microsoft-365-Migration (12 Postfächer)" : "Microsoft 365 migration (12 mailboxes)", status: "accepted", rawStatus: "converted", total: v2.total, subtotal: v2.subtotal, taxTotal: v2.taxTotal, items: p2Items, createdAt: iso(-48 * DAY), validUntil: iso(-18 * DAY), companyName: "Muster AG" },
    { id: "p-009", number: "OF-2026-009", title: de ? "Online-Shop-Erweiterung (B2B-Bereich)" : "Online shop extension (B2B area)", status: "rejected", rawStatus: "rejected", total: v3.total, subtotal: v3.subtotal, taxTotal: v3.taxTotal, items: p3Items, createdAt: iso(-75 * DAY), validUntil: iso(-45 * DAY), companyName: "Muster AG" },
  ];

  const contracts: Contract[] = [
    { id: "c-004", number: "VT-2026-004", title: "Hosting Business", status: "active", rawStatus: "active", source: "contract", monthlyValue: 15.75, paymentCycle: de ? "Jährlich" : "Yearly", date: iso(-120 * DAY), nextBilling: iso(245 * DAY), items: [item(de ? "Hosting Business inkl. SSL, Backup, CH-Domain & E-Mail" : "Business hosting incl. SSL, backup, .ch domain & email", 1, 189, "yearly")], companyName: "Muster AG" },
    { id: "c-007", number: "VT-2026-007", title: de ? "Wartung Pro" : "Maintenance Pro", status: "active", rawStatus: "active", source: "contract", monthlyValue: 210, paymentCycle: de ? "Monatlich" : "Monthly", date: iso(-60 * DAY), nextBilling: firstOfNextMonth(), items: [item(de ? "Wartung Pro: 2 Std. Anpassungen, Monitoring, 4 Std. Reaktionszeit" : "Maintenance Pro: 2 h of changes, monitoring, 4 h response time", 1, 210, "monthly")], companyName: "Muster AG" },
    { id: "c-011", number: "VT-2026-011", title: "Extended Security", status: "pending", rawStatus: "pending_signature", source: "contract", monthlyValue: 29, paymentCycle: de ? "Monatlich" : "Monthly", date: iso(-2 * DAY), items: [item(de ? "Web Application Firewall, DDoS-Schutz, 24/7-Überwachung" : "Web application firewall, DDoS protection, 24/7 monitoring", 1, 29, "monthly")], companyName: "Muster AG" },
  ];

  const inv = (id: string, number: string, title: string, items: LineItem[], createdAt: number, due: number, status: Invoice["status"], paidAt?: number): Invoice => {
    const v = withVat(sum(items));
    return { id, number, title, status, rawStatus: status, amount: v.total, subtotal: v.subtotal, taxTotal: v.taxTotal, items, createdAt: iso(createdAt), dueDate: iso(due), paidAt: paidAt !== undefined ? iso(paidAt) : undefined, companyName: "Muster AG" };
  };
  const maint = (m: number) => [item(`${de ? "Wartung Pro" : "Maintenance Pro"} – ${monthName(lang, m)}`, 1, 210, "monthly")];
  const invoices: Invoice[] = [
    inv("i-031", "RE-2026-0031", `${de ? "Wartung Pro" : "Maintenance Pro"} – ${monthName(lang)}`, maint(0), -5 * DAY, 25 * DAY, "open"),
    inv("i-027", "RE-2026-0027", de ? "Anzahlung 50 % – Microsoft-365-Migration" : "50% deposit – Microsoft 365 migration", [item(de ? "Anzahlung 50 % gemäss Offerte OF-2026-012" : "50% deposit as per proposal OF-2026-012", 1, round(sum(p2Items) / 2))], -40 * DAY, -10 * DAY, "overdue"),
    inv("i-024", "RE-2026-0024", `${de ? "Wartung Pro" : "Maintenance Pro"} – ${monthName(lang, -1)}`, maint(-1), -35 * DAY, -5 * DAY, "paid", -30 * DAY),
    inv("i-018", "RE-2026-0018", de ? "Hosting Business – Jahresgebühr" : "Business hosting – annual fee", contracts[0].items, -120 * DAY, -90 * DAY, "paid", -116 * DAY),
    inv("i-015", "RE-2026-0015", de ? "Logo-Design & Visitenkarten" : "Logo design & business cards", [item(de ? "Logo-Design inkl. Formate" : "Logo design incl. formats", 1, 800), item(de ? "Visitenkarten-Layout" : "Business card layout", 1, 250)], -150 * DAY, -120 * DAY, "paid", -141 * DAY),
  ];

  const tickets: TicketDetail[] = [
    {
      id: "t-1046", number: "1046", title: de ? "Teamfotos auf der Über-uns-Seite ersetzen" : "Replace team photos on the about page", description: "", status: "open", rawStatus: "open", priority: "low", type: "request", createdAt: iso(-4 * HOUR), updatedAt: iso(-4 * HOUR),
      messages: [
        msg({ at: -4 * HOUR, message: de ? "Hallo Joel, wir haben neue Teamfotos vom Fotografen erhalten. Könnten Sie die Bilder auf der Über-uns-Seite austauschen? Die Dateien hänge ich an." : "Hi Joel, we received new team photos from the photographer. Could you replace the images on the about page? I have attached the files." }),
        msg({ at: -4 * HOUR + 60_000, message: "", attachmentName: "teamfotos-2026.zip", attachmentUrl: "#" }),
      ],
    },
    {
      id: "t-1045", number: "1045", title: de ? "Kontaktformular sendet keine Bestätigung" : "Contact form sends no confirmation", description: "", status: "waiting", rawStatus: "waiting", priority: "high", type: "incident", createdAt: iso(-27 * HOUR), updatedAt: iso(-3 * HOUR),
      messages: [
        msg({ at: -27 * HOUR, message: de ? "Guten Tag Joel, seit gestern erhalten Kundinnen und Kunden nach dem Absenden des Kontaktformulars keine Bestätigungs-E-Mail mehr. Die Anfragen selbst kommen bei uns an. Können Sie das bitte prüfen?" : "Hello Joel, since yesterday customers no longer receive a confirmation email after submitting the contact form. The enquiries themselves still reach us. Could you please check?" }),
        msg({ team: true, at: -26 * HOUR, message: de ? "Hallo Frau Muster, danke für die Meldung. Ursache gefunden: Nach einer DNS-Änderung hat der Versanddienst die Mails wegen eines fehlenden SPF-Eintrags zurückgehalten. Ich korrigiere das jetzt und melde mich, sobald alles wieder läuft." : "Hello Ms Muster, thanks for letting me know. I found the cause: after a DNS change, the mail service held back the emails because of a missing SPF record. I am fixing it now and will get back to you once everything works again." }),
        msg({ team: true, at: -26 * HOUR + 120_000, message: "", attachmentName: "dns-spf-anpassung.pdf", attachmentUrl: "#" }),
        msg({ team: true, at: -3 * HOUR, message: de ? "Update: Der SPF-Eintrag ist angepasst, meine Testmails kommen wieder an. Könnten Sie bitte selbst eine Testanfrage senden und mir kurz bestätigen, dass die Bestätigung ankommt?" : "Update: the SPF record is fixed and my test emails arrive again. Could you please send a test enquiry yourself and briefly confirm that the confirmation arrives?" }),
      ],
    },
    {
      id: "t-1039", number: "1039", title: de ? "Neue Mitarbeiterin: Microsoft-365-Konto einrichten" : "New employee: set up Microsoft 365 account", description: "", status: "closed", rawStatus: "resolved", priority: "medium", type: "support", createdAt: iso(-12 * DAY), updatedAt: iso(-11 * DAY),
      messages: [
        msg({ at: -12 * DAY, message: de ? "Ab Montag arbeitet Lea Keller bei uns im Verkauf. Bitte richten Sie ihr ein Microsoft-365-Konto mit Zugriff auf Teams und die gemeinsame Ablage ein." : "Lea Keller joins our sales team on Monday. Please set up a Microsoft 365 account for her with access to Teams and the shared drive." }),
        msg({ team: true, at: -11 * DAY - 2 * HOUR, message: de ? "Erledigt: Das Konto für Lea Keller ist eingerichtet, inklusive Teams, gemeinsamer Ablage und E-Mail-Signatur. Die Zugangsdaten hat sie per SMS erhalten." : "Done: Lea Keller’s account is set up, including Teams, the shared drive and her email signature. She received her credentials by text message." }),
        msg({ at: -11 * DAY, message: de ? "Perfekt, vielen Dank für die schnelle Hilfe!" : "Perfect, thank you for the quick help!" }),
      ],
    },
  ];
  for (const t of tickets) t.description = t.messages[0]?.message ?? "";

  return {
    version: 2,
    user,
    profile: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: "+41 41 760 12 34",
      companyName: "Muster AG",
      website: "muster-ag.ch",
      industry: de ? "Handel & Dienstleistungen" : "Trade & services",
      address: de ? "Industriestrasse 12\n5600 Lenzburg" : "Industriestrasse 12\n5600 Lenzburg, Switzerland",
    },
    proposals,
    contracts,
    invoices,
    tickets,
    counters: { invoice: 31, ticket: 1046, contract: 11 },
  };
}

const KEY = (lang: Locale) => `hedit-portal-demo-data-${lang}`;

export function demoUser(lang: Locale): PortalUser {
  return seed(lang).user;
}

export function resetDemo(lang?: Locale) {
  try {
    if (lang) sessionStorage.removeItem(KEY(lang));
    else (["de", "en"] as const).forEach((l) => sessionStorage.removeItem(KEY(l)));
  } catch {}
}

const wait = (ms = 260 + Math.random() * 240) => new Promise((r) => setTimeout(r, ms));
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const pad = (n: number, len = 4) => String(n).padStart(len, "0");

export class DemoApi implements PortalApi {
  readonly mode = "demo" as const;
  private lang: Locale;
  private state: DemoState;

  constructor(lang: Locale) {
    this.lang = lang;
    let state: DemoState | null = null;
    try {
      const raw = sessionStorage.getItem(KEY(lang));
      if (raw) state = JSON.parse(raw) as DemoState;
    } catch {}
    this.state = state && state.version === 2 ? state : seed(lang);
    this.persist();
  }

  private persist() {
    try {
      sessionStorage.setItem(KEY(this.lang), JSON.stringify(this.state));
    } catch {}
  }

  private get de() {
    return this.lang === "de";
  }

  private addInvoice(title: string, items: LineItem[], dueInDays = 30) {
    this.state.counters.invoice += 1;
    const v = withVat(sum(items));
    const id = `i-${pad(this.state.counters.invoice, 3)}`;
    this.state.invoices.unshift({
      id,
      number: `RE-2026-${pad(this.state.counters.invoice)}`,
      title,
      status: "open",
      rawStatus: "open",
      amount: v.total,
      subtotal: v.subtotal,
      taxTotal: v.taxTotal,
      items,
      createdAt: iso(0),
      dueDate: iso(dueInDays * DAY),
      companyName: this.state.profile.companyName,
    });
  }

  async summary() {
    await wait(180);
    const s = this.state;
    return {
      activeContracts: s.contracts.filter((c) => c.status === "active").length,
      openTickets: s.tickets.filter((t) => t.status !== "closed").length,
      openInvoices: s.invoices.filter((i) => i.status === "open" || i.status === "overdue").length,
    };
  }

  async invoices() {
    await wait();
    return clone(this.state.invoices);
  }

  async proposals() {
    await wait();
    return clone(this.state.proposals);
  }

  async contracts() {
    await wait();
    return clone(this.state.contracts);
  }

  async tickets(): Promise<Ticket[]> {
    await wait();
    return clone(this.state.tickets)
      .map(({ messages, ...t }) => ({ ...t, updatedAt: messages.at(-1)?.createdAt ?? t.updatedAt }))
      .sort((a, b) => (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt));
  }

  async ticket(id: string) {
    await wait(200);
    const t = this.state.tickets.find((x) => x.id === id);
    if (!t) throw new Error("not found");
    return clone(t);
  }

  async createTicket(input: NewTicketInput) {
    await wait(500);
    this.state.counters.ticket += 1;
    const n = this.state.counters.ticket;
    const id = `t-${n}`;
    const u = this.state.user;
    this.state.tickets.unshift({
      id,
      number: String(n),
      title: input.title,
      description: input.description,
      status: "open",
      rawStatus: "open",
      priority: input.priority,
      type: input.type,
      createdAt: iso(0),
      updatedAt: iso(0),
      messages: [
        { id: `m-${Date.now()}`, senderId: u.id, message: input.description, createdAt: iso(0), firstName: u.firstName, lastName: u.lastName, role: "customer" },
        {
          id: `m-${Date.now() + 1}`,
          senderId: TEAM_ID,
          message: this.de
            ? `Vielen Dank, Ihr Ticket #${n} ist bei uns eingegangen. Wir melden uns in der Regel innert 4 Stunden, bei kritischen Störungen sofort.`
            : `Thank you, your ticket #${n} has been received. We usually reply within 4 hours, immediately for critical issues.`,
          createdAt: iso(1000),
          firstName: "Joel",
          lastName: "Hediger",
          role: "admin",
        },
      ],
    });
    this.persist();
    return { id };
  }

  async sendMessage(ticketId: string, message: string) {
    await wait(300);
    const t = this.state.tickets.find((x) => x.id === ticketId);
    if (!t) throw new Error("not found");
    const u = this.state.user;
    const m: TicketMessage = { id: `m-${Date.now()}`, senderId: u.id, message, createdAt: iso(0), firstName: u.firstName, lastName: u.lastName, role: "customer" };
    t.messages.push(m);
    t.updatedAt = m.createdAt;
    if (t.status === "closed" || t.status === "waiting") {
      t.status = "open";
      t.rawStatus = "open";
    }
    this.persist();
    return m;
  }

  async uploadAttachment(ticketId: string, file: File) {
    await wait(700);
    const t = this.state.tickets.find((x) => x.id === ticketId);
    if (!t) throw new Error("not found");
    const u = this.state.user;
    let url = "#";
    try {
      url = URL.createObjectURL(file);
    } catch {}
    const m: TicketMessage = { id: `m-${Date.now()}`, senderId: u.id, message: "", createdAt: iso(0), firstName: u.firstName, lastName: u.lastName, role: "customer", attachmentName: file.name, attachmentUrl: url };
    t.messages.push(m);
    t.updatedAt = m.createdAt;
    this.persist();
    return m;
  }

  async signProposal(id: string) {
    await wait(700);
    const p = this.state.proposals.find((x) => x.id === id);
    if (!p) throw new Error("not found");
    p.status = "accepted";
    p.rawStatus = "signed";
    const oneTime = p.items.filter((i) => !i.interval || i.interval === "one_time");
    const net = sum(oneTime);
    if (net > 0) {
      this.addInvoice(
        this.de ? `Anzahlung 50 % – ${p.title}` : `50% deposit – ${p.title}`,
        [{ title: this.de ? `Anzahlung 50 % gemäss Offerte ${p.number}` : `50% deposit as per proposal ${p.number}`, quantity: 1, unitPrice: round(net / 2), totalPrice: round(net / 2), interval: "one_time" }],
      );
    }
    this.persist();
  }

  async rejectProposal(id: string) {
    await wait(500);
    const p = this.state.proposals.find((x) => x.id === id);
    if (!p) throw new Error("not found");
    p.status = "rejected";
    p.rawStatus = "rejected";
    this.persist();
  }

  async signContract(id: string) {
    await wait(700);
    const c = this.state.contracts.find((x) => x.id === id);
    if (!c) throw new Error("not found");
    c.status = "active";
    c.rawStatus = "active";
    c.date = iso(0);
    c.nextBilling = firstOfNextMonth();
    const items = c.items.length ? c.items : [{ title: c.title, quantity: 1, unitPrice: c.monthlyValue, totalPrice: c.monthlyValue, interval: "monthly" }];
    this.addInvoice(`${c.title} – ${monthName(this.lang)}`, items);
    this.persist();
  }

  async requestService(input: ServiceRequest) {
    await wait(600);
    this.state.counters.contract += 1;
    const n = this.state.counters.contract;
    const match = input.price.match(/([0-9][0-9'’.]*)\s*\/\s*(Monat|month)/i);
    const value = match ? parseFloat(match[1].replace(/['’]/g, "")) || 0 : 0;
    this.state.contracts.unshift({
      id: `c-${pad(n, 3)}`,
      number: `VT-2026-${pad(n, 3)}`,
      title: input.serviceName,
      status: "pending",
      rawStatus: "pending_signature",
      source: "contract",
      monthlyValue: value,
      paymentCycle: this.de ? "Monatlich" : "Monthly",
      date: iso(0),
      items: [{ title: input.serviceName, quantity: 1, unitPrice: value, totalPrice: value, interval: "monthly" }],
      companyName: this.state.profile.companyName,
    });
    this.persist();
    return undefined;
  }

  async startPayment() {
    await wait(400);
    return { publishableKey: "demo", clientSecret: "demo" };
  }

  async markPaid(invoiceId: string) {
    await wait(900);
    const i = this.state.invoices.find((x) => x.id === invoiceId);
    if (!i) throw new Error("not found");
    i.status = "paid";
    i.rawStatus = "paid";
    i.paidAt = iso(0);
    this.persist();
  }

  async profile() {
    await wait(200);
    return clone(this.state.profile);
  }

  async updateProfile(p: Profile) {
    await wait(450);
    this.state.profile = { ...p, email: this.state.profile.email };
    this.state.user = { ...this.state.user, firstName: p.firstName, lastName: p.lastName, companyName: p.companyName };
    for (const c of [...this.state.invoices, ...this.state.proposals, ...this.state.contracts]) c.companyName = p.companyName;
    this.persist();
  }

  async me() {
    await wait(150);
    return clone(this.state.user);
  }

  async setupTwoFactor() {
    await wait(500);
    return { qrCodeUrl: "", secret: "HEDITDEMO4Q7K2PXM" };
  }

  async enableTwoFactor(code: string) {
    await wait(500);
    if (!/^\d{6}$/.test(code)) throw new Error("invalid");
    this.state.user.twoFactorEnabled = true;
    this.persist();
  }

  async requestPasswordChange() {
    await wait(600);
  }

  documentUrl() {
    return null;
  }
}
