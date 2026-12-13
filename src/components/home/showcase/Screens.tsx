"use client";

import { motion } from "framer-motion";
import Photo from "@/components/ui/Photo";
import type { Locale } from "@/lib/i18n";
import { EASE } from "@/lib/utils";

/*
 * Vier im Code gebaute Bildschirm-Oberflächen für den Laptop-Showcase.
 * Alle Masse in cqw (Container-Breite), damit sie mit dem Bildschirm skalieren.
 * Bewusst feste Farben: Sie sehen aus wie echte App-Screenshots, unabhängig vom Hell/Dunkel-Modus.
 */

const L = {
  de: {
    heroTitle: "Willkommen\nam Hallwilersee.",
    heroText: "Zimmer mit Seeblick, regionale Küche und Ruhe, nur 40 Minuten von Zürich.",
    book: "Jetzt buchen",
    more: "Mehr erfahren",
    siteNav: ["Zimmer", "Restaurant", "Events", "Kontakt"],
    features: ["Seeblick", "Spa & Wellness", "Regionale Küche"],
    shopNav: ["Rotwein", "Weisswein", "Schaumwein", "Geschenke"],
    cart: "Warenkorb",
    addToCart: "In den Warenkorb",
    inStock: "An Lager · Lieferung in 1–2 Tagen",
    vintage: "Jahrgang 2021 · 75 cl",
    total: "Total inkl. MWST",
    checkout: "Zur Kasse",
    added: "Hinzugefügt",
    status: "Systemstatus",
    allOk: "Alle Systeme laufen",
    uptime: "Verfügbarkeit (90 Tage)",
    response: "Antwortzeit",
    backup: "Letztes Backup",
    backupVal: "heute, 03:00",
    ssl: "SSL gültig",
    sslVal: "84 Tage",
    servers: "Server",
    portalNav: ["Übersicht", "Tickets", "Rechnungen", "Verträge", "Profil"],
    tickets: "Support-Tickets",
    newTicket: "+ Neues Ticket",
    cols: ["Nr.", "Betreff", "Status", "Aktualisiert"],
    ticketRows: [
      ["1048", "Neue E-Mail-Adresse einrichten", "progress", "vor 12 Min."],
      ["1047", "Text auf Startseite anpassen", "done", "heute"],
      ["1046", "SSL-Zertifikat erneuern", "done", "gestern"],
      ["1045", "Microsoft 365 Lizenz erweitern", "open", "gestern"],
      ["1044", "Backup wiederherstellen", "done", "Mo."],
    ],
    st: { open: "Offen", progress: "In Bearbeitung", done: "Gelöst" },
    reply: "Antwort von hed-it · vor 12 Min.",
    replyText: "Die Adresse ist eingerichtet. Zugangsdaten erhalten Sie separat.",
  },
  en: {
    heroTitle: "Welcome to\nLake Hallwil.",
    heroText: "Rooms with a lake view, regional cuisine and calm, just 40 minutes from Zurich.",
    book: "Book now",
    more: "Learn more",
    siteNav: ["Rooms", "Restaurant", "Events", "Contact"],
    features: ["Lake view", "Spa & wellness", "Regional cuisine"],
    shopNav: ["Red", "White", "Sparkling", "Gifts"],
    cart: "Cart",
    addToCart: "Add to cart",
    inStock: "In stock · delivery in 1–2 days",
    vintage: "Vintage 2021 · 75 cl",
    total: "Total incl. VAT",
    checkout: "Checkout",
    added: "Added",
    status: "System status",
    allOk: "All systems operational",
    uptime: "Uptime (90 days)",
    response: "Response time",
    backup: "Last backup",
    backupVal: "today, 03:00",
    ssl: "SSL valid",
    sslVal: "84 days",
    servers: "Servers",
    portalNav: ["Overview", "Tickets", "Invoices", "Contracts", "Profile"],
    tickets: "Support tickets",
    newTicket: "+ New ticket",
    cols: ["No.", "Subject", "Status", "Updated"],
    ticketRows: [
      ["1048", "Set up a new email address", "progress", "12 min ago"],
      ["1047", "Update homepage text", "done", "today"],
      ["1046", "Renew SSL certificate", "done", "yesterday"],
      ["1045", "Add Microsoft 365 licence", "open", "yesterday"],
      ["1044", "Restore a backup", "done", "Mon"],
    ],
    st: { open: "Open", progress: "In progress", done: "Resolved" },
    reply: "Reply from hed-it · 12 min ago",
    replyText: "The address is ready. You’ll receive the login details separately.",
  },
};

function Chrome({ url, dark }: { url: string; dark?: boolean }) {
  return (
    <div className={`flex h-[4.2cqw] items-center gap-[0.7cqw] px-[1.4cqw] ${dark ? "bg-[#17181c]" : "bg-[#f2f2f4]"}`}>
      <span className="h-[0.9cqw] w-[0.9cqw] rounded-full bg-[#ff5f57]" />
      <span className="h-[0.9cqw] w-[0.9cqw] rounded-full bg-[#febc2e]" />
      <span className="h-[0.9cqw] w-[0.9cqw] rounded-full bg-[#28c840]" />
      <span
        className={`mx-auto flex h-[2.5cqw] w-[34%] items-center justify-center rounded-[0.7cqw] text-[1.05cqw] ${dark ? "bg-[#24262b] text-[#9aa0a8]" : "bg-white text-[#6e6e73]"}`}
      >
        🔒 {url}
      </span>
      <span className="w-[3.5cqw]" />
    </div>
  );
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.15 + i * 0.06, ease: EASE },
});

/* 1 · Website ---------------------------------------------------------- */
export function WebScreen({ lang }: { lang: Locale }) {
  const l = L[lang];
  return (
    <div className="flex h-full flex-col bg-white text-[#1d1d1f]">
      <Chrome url={lang === "de" ? "seehotel-muster.ch" : "lakehotel-sample.ch"} />
      <div className="flex items-center justify-between px-[3cqw] py-[1.4cqw]">
        <span className="text-[1.6cqw] font-bold tracking-[-0.04em]">Seehotel Muster</span>
        <span className="flex gap-[2cqw] text-[1.1cqw] text-[#6e6e73]">
          {l.siteNav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="rounded-full bg-[#1d1d1f] px-[1.4cqw] py-[0.6cqw] text-[1.05cqw] text-white">{l.book}</span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-[2cqw] px-[3cqw] pb-[2cqw]">
        <div className="flex flex-col justify-center">
          <motion.p {...rise(0)} className="whitespace-pre-line text-[4.4cqw] font-bold leading-[1.02] tracking-[-0.05em]">
            {l.heroTitle}
          </motion.p>
          <motion.p {...rise(1)} className="mt-[1.4cqw] max-w-[90%] text-[1.3cqw] leading-[1.45] text-[#6e6e73]">
            {l.heroText}
          </motion.p>
          <motion.div {...rise(2)} className="mt-[2cqw] flex gap-[1cqw]">
            <span className="rounded-full bg-[#0071e3] px-[1.8cqw] py-[0.8cqw] text-[1.15cqw] font-medium text-white">{l.book}</span>
            <span className="rounded-full bg-[#f5f5f7] px-[1.8cqw] py-[0.8cqw] text-[1.15cqw] font-medium">{l.more}</span>
          </motion.div>
          <motion.div {...rise(3)} className="mt-[2.4cqw] flex gap-[1.4cqw] text-[1cqw] text-[#6e6e73]">
            {l.features.map((f) => (
              <span key={f} className="flex items-center gap-[0.5cqw]">
                <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-gradient-to-br from-[#2997ff] to-[#b45cff]" />
                {f}
              </span>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative overflow-hidden rounded-[1.6cqw]"
        >
          <Photo photo="hallwilSwan" alt="" sizes="40vw" />
        </motion.div>
      </div>
    </div>
  );
}

/* 2 · Webshop ---------------------------------------------------------- */
export function ShopScreen({ lang }: { lang: Locale }) {
  const l = L[lang];
  return (
    <div className="relative flex h-full flex-col bg-[#faf9f7] text-[#1d1d1f]">
      <Chrome url={lang === "de" ? "weinkeller-muster.ch" : "wine-cellar-sample.ch"} />
      <div className="flex items-center justify-between border-b border-black/5 px-[3cqw] py-[1.3cqw]">
        <span className="font-serif text-[1.7cqw] font-semibold italic tracking-[-0.02em]">Weinkeller Muster</span>
        <span className="flex gap-[2cqw] text-[1.1cqw] text-[#6e6e73]">
          {l.shopNav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="relative flex items-center gap-[0.6cqw] text-[1.1cqw] font-medium">
          {l.cart}
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 14, delay: 1.1 }}
            className="grid h-[1.9cqw] w-[1.9cqw] place-items-center rounded-full bg-[#7a1f3d] text-[0.95cqw] text-white"
          >
            2
          </motion.span>
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.05fr_1fr] gap-[3cqw] px-[3cqw] py-[2.4cqw]">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative overflow-hidden rounded-[1.4cqw] bg-[#ecebe8]"
        >
          <Photo photo="shopWine" alt="" sizes="40vw" />
        </motion.div>
        <div className="flex flex-col justify-center">
          <motion.p {...rise(0)} className="text-[1.05cqw] font-semibold uppercase tracking-[0.18em] text-[#7a1f3d]">
            Toscana DOCG
          </motion.p>
          <motion.p {...rise(1)} className="mt-[0.8cqw] text-[3.2cqw] font-bold leading-[1.05] tracking-[-0.04em]">
            Chianti Classico
          </motion.p>
          <motion.p {...rise(2)} className="mt-[0.6cqw] text-[1.2cqw] text-[#6e6e73]">
            {l.vintage}
          </motion.p>
          <motion.p {...rise(3)} className="mt-[1.6cqw] text-[2.4cqw] font-semibold tracking-[-0.03em]">
            CHF 24.90
          </motion.p>
          <motion.div {...rise(4)} className="mt-[1.6cqw] flex items-center gap-[1cqw]">
            <span className="flex h-[3.6cqw] items-center gap-[1.4cqw] rounded-full border border-black/10 px-[1.4cqw] text-[1.2cqw]">
              <span>−</span>2<span>+</span>
            </span>
            <span className="flex h-[3.6cqw] items-center rounded-full bg-[#7a1f3d] px-[2.2cqw] text-[1.2cqw] font-medium text-white">{l.addToCart}</span>
          </motion.div>
          <motion.p {...rise(5)} className="mt-[1.4cqw] flex items-center gap-[0.6cqw] text-[1.05cqw] text-[#1a7f3c]">
            <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#30d158]" />
            {l.inStock}
          </motion.p>
          <motion.div {...rise(6)} className="mt-[1.6cqw] flex gap-[0.8cqw]">
            {["TWINT", "VISA", "Mastercard", "PostFinance"].map((p) => (
              <span key={p} className="rounded-[0.5cqw] border border-black/10 bg-white px-[0.8cqw] py-[0.35cqw] text-[0.85cqw] font-semibold text-[#3a3a3c]">
                {p}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
      {/* Warenkorb-Hinweis */}
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.2, ease: EASE }}
        className="absolute right-[2.4cqw] top-[10cqw] w-[26cqw] rounded-[1.2cqw] bg-white p-[1.4cqw] shadow-[0_2cqw_5cqw_-1.5cqw_rgba(0,0,0,0.3)] ring-1 ring-black/5"
      >
        <p className="flex items-center gap-[0.6cqw] text-[1.05cqw] font-semibold text-[#1a7f3c]">✓ {l.added}</p>
        <div className="mt-[1cqw] flex items-center gap-[1cqw]">
          <span className="relative h-[4.6cqw] w-[4.6cqw] overflow-hidden rounded-[0.7cqw] bg-[#ecebe8]">
            <Photo photo="shopWine2" alt="" sizes="10vw" />
          </span>
          <span className="flex-1 text-[1.05cqw]">
            <span className="block font-semibold">Chianti Classico</span>
            <span className="text-[#6e6e73]">2 × CHF 24.90</span>
          </span>
        </div>
        <div className="mt-[1cqw] flex items-center justify-between border-t border-black/5 pt-[1cqw] text-[1.05cqw]">
          <span className="text-[#6e6e73]">{l.total}</span>
          <span className="font-semibold">CHF 49.80</span>
        </div>
        <span className="mt-[1cqw] flex h-[3cqw] items-center justify-center rounded-full bg-[#1d1d1f] text-[1.05cqw] font-medium text-white">{l.checkout}</span>
      </motion.div>
    </div>
  );
}

/* 3 · Cloud & Monitoring ------------------------------------------------ */
export function CloudScreen({ lang }: { lang: Locale }) {
  const l = L[lang];
  const kpis = [
    { k: l.uptime, v: "99.98%", d: "SLA 99.9%" },
    { k: l.response, v: "184 ms", d: "−22 ms" },
    { k: l.backup, v: l.backupVal, d: "✓ OK" },
    { k: l.ssl, v: l.sslVal, d: "Auto-Renew" },
  ];
  const bars = Array.from({ length: 45 }, (_, i) => (i === 31 ? 0.55 : 0.82 + ((i * 37) % 17) / 100));
  const servers = [
    ["web-01", "Hetzner · Falkenstein", "23%"],
    ["db-01", "Hetzner · Nürnberg", "41%"],
    ["mail", "Microsoft 365", "—"],
  ];
  return (
    <div className="flex h-full flex-col bg-[#0f1013] text-white">
      <Chrome url="status.hed-it.ch" dark />
      <div className="flex flex-1 flex-col overflow-hidden p-[2cqw]">
        <div className="flex items-center justify-between">
          <span className="text-[1.9cqw] font-semibold tracking-[-0.02em]">{l.status}</span>
          <span className="flex items-center gap-[0.6cqw] rounded-full bg-[#30d158]/15 px-[1.2cqw] py-[0.45cqw] text-[1.05cqw] font-medium text-[#30d158]">
            <motion.span
              className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#30d158]"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            {l.allOk}
          </span>
        </div>
        <div className="mt-[1.6cqw] grid grid-cols-4 gap-[1.1cqw]">
          {kpis.map((k, i) => (
            <motion.div key={k.k} {...rise(i)} className="rounded-[1cqw] bg-white/[0.06] p-[1.2cqw]">
              <p className="text-[1cqw] text-white/55">{k.k}</p>
              <p className="mt-[0.4cqw] text-[1.8cqw] font-semibold tracking-[-0.02em]">{k.v}</p>
              <p className="mt-[0.2cqw] text-[0.95cqw] text-[#30d158]">{k.d}</p>
            </motion.div>
          ))}
        </div>
        <motion.div {...rise(4)} className="mt-[1.2cqw] rounded-[1cqw] bg-white/[0.06] p-[1.4cqw]">
          <div className="flex h-[9cqw] items-end gap-[0.35cqw]">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className={`flex-1 rounded-[0.3cqw] ${h < 0.7 ? "bg-[#ffd60a]" : "bg-gradient-to-t from-[#2997ff] to-[#6f6bff]"}`}
                initial={{ height: 0 }}
                animate={{ height: `${h * 100}%` }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.012, ease: EASE }}
              />
            ))}
          </div>
          <div className="mt-[0.8cqw] flex justify-between text-[0.9cqw] text-white/40">
            <span>90 d</span>
            <span>60 d</span>
            <span>30 d</span>
            <span>{lang === "de" ? "heute" : "today"}</span>
          </div>
        </motion.div>
        <motion.div {...rise(5)} className="mt-[1.2cqw] overflow-hidden rounded-[1cqw] bg-white/[0.06]">
          {servers.map((s, i) => (
            <div key={s[0]} className={`grid grid-cols-[1.2fr_2fr_1fr_auto] items-center px-[1.4cqw] py-[0.9cqw] text-[1.05cqw] ${i ? "border-t border-white/5" : ""}`}>
              <span className="font-mono font-medium">{s[0]}</span>
              <span className="text-white/55">{s[1]}</span>
              <span className="text-white/55">CPU {s[2]}</span>
              <span className="h-[0.8cqw] w-[0.8cqw] rounded-full bg-[#30d158]" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* 4 · Kundenportal & Support -------------------------------------------- */
export function PortalScreen({ lang }: { lang: Locale }) {
  const l = L[lang];
  const chip = {
    open: "bg-[#fff4e5] text-[#b25e00]",
    progress: "bg-[#e8f1ff] text-[#0058c4]",
    done: "bg-[#e9f9ee] text-[#1a7f3c]",
  };
  return (
    <div className="relative flex h-full flex-col bg-[#f7f7f9] text-[#1d1d1f]">
      <Chrome url="hed-it.ch/portal" />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-[18%] border-r border-black/5 bg-white/70 p-[1.6cqw]">
          <div className="flex items-center gap-[0.7cqw]">
            <span className="text-[1.35cqw] font-extrabold tracking-[-0.02em]">
              HED<span className="bg-gradient-to-r from-[#2997ff] to-[#b45cff] bg-clip-text text-transparent">»IT</span>
            </span>
          </div>
          <ul className="mt-[2cqw] space-y-[0.5cqw] text-[1.1cqw]">
            {l.portalNav.map((n, i) => (
              <li key={n} className={`rounded-[0.6cqw] px-[0.9cqw] py-[0.6cqw] ${i === 1 ? "bg-[#0071e3]/10 font-semibold text-[#0071e3]" : "text-[#6e6e73]"}`}>
                {n}
              </li>
            ))}
          </ul>
        </aside>
        <main className="flex-1 p-[2cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[2.2cqw] font-bold tracking-[-0.03em]">{l.tickets}</span>
            <span className="rounded-[0.7cqw] bg-[#0071e3] px-[1.3cqw] py-[0.6cqw] text-[1.05cqw] font-medium text-white">{l.newTicket}</span>
          </div>
          <div className="mt-[1.4cqw] overflow-hidden rounded-[1cqw] bg-white ring-1 ring-black/5">
            <div className="grid grid-cols-[1fr_4fr_2fr_1.6fr] bg-[#fafafa] px-[1.4cqw] py-[0.9cqw] text-[0.95cqw] font-semibold text-[#86868b]">
              {l.cols.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            {l.ticketRows.map((r, i) => (
              <motion.div
                key={r[0]}
                {...rise(i)}
                className="grid grid-cols-[1fr_4fr_2fr_1.6fr] items-center border-t border-black/5 px-[1.4cqw] py-[1cqw] text-[1.1cqw]"
              >
                <span className="text-[#86868b]">#{r[0]}</span>
                <span className="truncate pr-[1cqw] font-medium">{r[1]}</span>
                <span>
                  <span className={`rounded-full px-[0.9cqw] py-[0.25cqw] text-[0.95cqw] font-medium ${chip[r[2] as keyof typeof chip]}`}>
                    {l.st[r[2] as keyof typeof l.st]}
                  </span>
                </span>
                <span className="text-[#6e6e73]">{r[3]}</span>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 1, ease: EASE }}
        className="absolute bottom-[2.2cqw] right-[2.2cqw] flex w-[34cqw] gap-[1cqw] rounded-[1.2cqw] bg-white p-[1.3cqw] shadow-[0_2cqw_5cqw_-1.5cqw_rgba(0,0,0,0.3)] ring-1 ring-black/5"
      >
        <span className="grid h-[3.4cqw] w-[3.4cqw] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2997ff] to-[#b45cff] text-[1.2cqw] font-bold text-white">JH</span>
        <span className="text-[1.05cqw] leading-[1.4]">
          <span className="block text-[0.95cqw] text-[#86868b]">{l.reply}</span>
          <span className="block font-medium">{l.replyText}</span>
        </span>
      </motion.div>
    </div>
  );
}
