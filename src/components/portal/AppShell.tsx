"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { ThemeCycle } from "@/components/ui/ThemeToggle";
import { localePath } from "@/lib/i18n";
import { initials } from "@/lib/portal/format";
import { cn, EASE } from "@/lib/utils";
import { canRespond } from "./helpers";
import { IChevronRight, IContract, IExternal, IHome, IInvoice, ILogout, IMore, IProposal, ISupport, IUser } from "./icons";
import LangSwitch from "./LangSwitch";
import { usePortal, usePortalQuery } from "./PortalProvider";
import { Avatar, Btn, BtnLink, Count, IconBtn, Modal } from "./ui";

type NavKey = "dashboard" | "proposals" | "contracts" | "invoices" | "tickets" | "account";
const NAV: { key: NavKey; href: string; icon: typeof IHome }[] = [
  { key: "dashboard", href: "", icon: IHome },
  { key: "proposals", href: "proposals", icon: IProposal },
  { key: "contracts", href: "contracts", icon: IContract },
  { key: "invoices", href: "invoices", icon: IInvoice },
  { key: "tickets", href: "tickets", icon: ISupport },
  { key: "account", href: "account", icon: IUser },
];
const MOBILE: NavKey[] = ["dashboard", "proposals", "invoices", "tickets"];

function DemoBadge({ title }: { title: string }) {
  return (
    <span title={title} className="inline-flex h-[1.375rem] items-center gap-1.5 rounded-full bg-ink/[0.06] px-2 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink-soft">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
      Demo
    </span>
  );
}

function useCounts() {
  const summary = usePortalQuery("summary", (api) => api.summary());
  const proposals = usePortalQuery("proposals", (api) => api.proposals());
  const tickets = usePortalQuery("tickets", (api) => api.tickets());
  const contracts = usePortalQuery("contracts", (api) => api.contracts());
  return {
    proposals: proposals.data?.filter(canRespond).length ?? 0,
    invoices: summary.data?.openInvoices ?? 0,
    // Nur Tickets, die auf eine Antwort der Kundin / des Kunden warten
    tickets: tickets.data?.filter((x) => x.status === "waiting").length ?? 0,
    contracts: contracts.data?.filter((c) => c.status === "pending").length ?? 0,
  } as Record<NavKey, number>;
}

function Splash() {
  return (
    <div className="grid min-h-svh place-items-center bg-mist" aria-busy="true">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.6, repeat: Infinity }} className="text-ink">
        <Wordmark className="h-7 w-auto" />
      </motion.div>
    </div>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  const { t, lang, status, user, isDemo, path, signOut } = usePortal();
  const router = useRouter();
  const pathname = usePathname() ?? "";
  // Menü schliesst automatisch bei einem Seitenwechsel (gilt nur für die Seite, auf der es geöffnet wurde)
  const [moreOpenOn, setMoreOpenOn] = useState<string | null>(null);
  const moreOpen = moreOpenOn === pathname;
  const setMoreOpen = (open: boolean) => setMoreOpenOn(open ? pathname : null);
  const counts = useCounts();

  useEffect(() => {
    if (status === "anonymous") router.replace(path("login"));
  }, [status, router, path]);

  if (status !== "authenticated" || !user) return <Splash />;

  const base = path().replace(/\/$/, "");
  const isActive = (href: string) => {
    const target = `${base}/${href}`.replace(/\/+$/, "");
    const current = pathname.replace(/\/+$/, "");
    return href === "" ? current === base : current.startsWith(target);
  };
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email;
  const ini = initials(user.firstName, user.lastName, user.email);
  const label = (k: NavKey) => t.nav[k];

  return (
    <div className="min-h-svh bg-mist">
      {/* Seitenleiste (Desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[17rem] flex-col border-r border-line/70 bg-surface lg:flex">
        <div className="flex h-[4.5rem] items-center gap-3 px-6">
          <Link href={path()} className="group/logo rounded-md text-ink" aria-label={t.common.portal}>
            <Wordmark className="h-[19px] w-auto" />
          </Link>
          {isDemo && <DemoBadge title={t.common.demoHint} />}
        </div>
        <p className="px-6 pb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">{t.common.portal}</p>
        <nav aria-label={t.nav.main} className="flex-1 overflow-y-auto px-3">
          <ul className="space-y-0.5">
            {NAV.map(({ key, href, icon: Icon }) => {
              const active = isActive(href);
              return (
                <li key={key}>
                  <Link
                    href={path(href)}
                    aria-current={active ? "page" : undefined}
                    className={cn("relative flex h-11 items-center gap-3 rounded-xl px-3 text-[0.9375rem] transition-colors", active ? "font-semibold text-ink" : "text-ink-soft hover:bg-ink/[0.04] hover:text-ink")}
                  >
                    {active && <motion.span layoutId="portal-nav" className="absolute inset-0 rounded-xl bg-ink/[0.07]" transition={{ type: "spring", stiffness: 500, damping: 42 }} />}
                    <Icon size={20} className="relative" />
                    <span className="relative flex-1">{label(key)}</span>
                    <Count n={counts[key] ?? 0} className="relative" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-1 mt-6 rounded-2xl bg-mist p-4">
            <p className="text-[0.875rem] font-semibold text-ink">{t.nav.help}</p>
            <p className="mt-1 text-[0.8125rem] leading-snug text-ink-soft">{t.nav.helpText}</p>
            <BtnLink href={`${path("tickets")}?new=1`} variant="primary" size="sm" className="mt-3">
              {t.nav.helpButton}
            </BtnLink>
          </div>
        </nav>
        <div className="border-t border-line/70 p-3">
          <Link href={path("account")} className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink/[0.04]">
            <Avatar text={ini} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.875rem] font-semibold text-ink">{name}</span>
              <span className="block truncate text-[0.75rem] text-ink-mute">{user.companyName || user.email}</span>
            </span>
            <IChevronRight size={16} className="shrink-0 text-ink-mute" />
          </Link>
          <div className="mt-1 flex items-center justify-between px-1">
            <div className="flex items-center">
              <ThemeCycle labels={t.common.theme} />
              <LangSwitch showIcon={false} />
              <a href={localePath(lang)} className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink">
                {t.common.toWebsite}
                <IExternal size={13} />
              </a>
            </div>
            <IconBtn label={t.common.logout} onClick={() => signOut()}>
              <ILogout size={18} />
            </IconBtn>
          </div>
        </div>
      </aside>

      {/* Kopfzeile (Mobile) */}
      <header className="glass sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-line/60 px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <Link href={path()} className="group/logo rounded-md text-ink" aria-label={t.common.portal}>
            <Wordmark className="h-[17px] w-auto" />
          </Link>
          {isDemo && <DemoBadge title={t.common.demoHint} />}
        </div>
        <button type="button" onClick={() => setMoreOpen(true)} aria-label={t.common.menu} className="rounded-full">
          <Avatar text={ini} className="h-8 w-8 text-[0.75rem]" />
        </button>
      </header>

      <main id="main" className="lg:pl-[17rem]">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-auto w-full max-w-[72rem] px-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-7 sm:px-8 sm:pt-10 lg:px-12 lg:pb-16 lg:pt-14"
        >
          {children}
        </motion.div>
      </main>

      {/* Tab-Leiste (Mobile) */}
      <nav aria-label={t.nav.main} className="fixed inset-x-0 bottom-0 z-40 border-t border-line/60 bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <ul className="mx-auto grid h-16 max-w-lg grid-cols-5">
          {MOBILE.map((key) => {
            const item = NAV.find((n) => n.key === key)!;
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <li key={key}>
                <Link href={path(item.href)} aria-current={active ? "page" : undefined} className={cn("relative flex h-full flex-col items-center justify-center gap-1 text-[0.6875rem] font-medium transition-colors", active ? "text-ink" : "text-ink-mute")}>
                  <span className="relative">
                    <Icon size={22} strokeWidth={active ? 2 : 1.7} />
                    {(counts[key] ?? 0) > 0 && <span className="absolute -right-1.5 -top-1 h-2.5 w-2.5 rounded-full border-2 border-surface bg-[var(--p-red)]" />}
                  </span>
                  {label(key)}
                  {active && <motion.span layoutId="portal-tab" className="absolute top-0 h-0.5 w-8 rounded-full bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                </Link>
              </li>
            );
          })}
          <li>
            <button type="button" onClick={() => setMoreOpen(true)} className={cn("flex h-full w-full flex-col items-center justify-center gap-1 text-[0.6875rem] font-medium", isActive("contracts") || isActive("account") ? "text-ink" : "text-ink-mute")}>
              <IMore size={22} />
              {t.common.more}
            </button>
          </li>
        </ul>
      </nav>

      <Modal open={moreOpen} onClose={() => setMoreOpen(false)} title={name} description={user.companyName || user.email} size="sm" closeLabel={t.common.close}>
        <ul className="-mx-2 space-y-0.5">
          {NAV.map(({ key, href, icon: Icon }) => (
            <li key={key}>
              <Link href={path(href)} aria-current={isActive(href) ? "page" : undefined} className={cn("flex h-12 items-center gap-3 rounded-xl px-3 text-[1rem] transition-colors", isActive(href) ? "bg-ink/[0.06] font-semibold text-ink" : "text-ink hover:bg-ink/[0.04]")}>
                <Icon size={20} className="text-ink-soft" />
                <span className="flex-1">{label(key)}</span>
                <Count n={counts[key] ?? 0} />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-mist px-3 py-2">
          <span className="text-[0.875rem] text-ink-soft">
            {t.common.language} · {t.common.theme.label}
          </span>
          <div className="flex items-center gap-1">
            <LangSwitch />
            <ThemeCycle labels={t.common.theme} />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <BtnLink href={localePath(lang)} variant="secondary" className="w-full">
            {t.common.toWebsite}
          </BtnLink>
          <Btn variant="danger" className="w-full" onClick={() => signOut()}>
            <ILogout size={17} />
            {t.common.logout}
          </Btn>
        </div>
      </Modal>
    </div>
  );
}
