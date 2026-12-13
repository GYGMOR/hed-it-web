"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getPortalDictionary, type PortalDictionary } from "@/content/portal";
import { localePath, type Locale } from "@/lib/i18n";
import { DemoApi, demoUser, resetDemo } from "@/lib/portal/demo";
import { HttpApi, UNAUTHORIZED_EVENT } from "@/lib/portal/http";
import { clearQueryCache, useQuery } from "@/lib/portal/query";
import { clearSession, readSession, saveDemoSession, saveLiveSession, updateStoredUser, type Session } from "@/lib/portal/session";
import type { PortalApi, PortalUser } from "@/lib/portal/types";
import { cn, EASE } from "@/lib/utils";
import { ICheckCircle, IAlert, IX } from "./icons";

/* ---------------- Toasts ---------------- */

type Toast = { id: number; tone: "success" | "error" | "info"; text: string };
type ToastApi = (text: string, tone?: Toast["tone"]) => void;
const ToastContext = createContext<ToastApi>(() => {});
export const useToast = () => useContext(ToastContext);

function Toasts({ items, dismiss, closeLabel }: { items: Toast[]; dismiss: (id: number) => void; closeLabel: string }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[90] flex flex-col items-center gap-2 px-4 lg:bottom-6 lg:items-end lg:px-6"
    >
      <AnimatePresence initial={false}>
        {items.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.18 } }}
            transition={{ duration: 0.4, ease: EASE }}
            role={t.tone === "error" ? "alert" : "status"}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-white/10 bg-[#1d1d1f]/95 px-4 py-3.5 text-[0.9rem] text-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <span className={cn("mt-px shrink-0", t.tone === "success" ? "text-[#30d158]" : t.tone === "error" ? "text-[#ff6961]" : "text-[#64b5ff]")}>
              {t.tone === "error" ? <IAlert size={19} /> : <ICheckCircle size={19} />}
            </span>
            <span className="min-w-0 flex-1 leading-snug">{t.text}</span>
            <button type="button" onClick={() => dismiss(t.id)} aria-label={closeLabel} className="-mr-1 -mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white">
              <IX size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Portal-Kontext ---------------- */

type Status = "loading" | "anonymous" | "authenticated";

type PortalContextValue = {
  lang: Locale;
  t: PortalDictionary;
  status: Status;
  session: Session | null;
  user: PortalUser | null;
  api: PortalApi | null;
  isDemo: boolean;
  path: (p?: string) => string;
  signInLive: (token: string, user: PortalUser) => void;
  signInDemo: () => void;
  signOut: (opts?: { expired?: boolean }) => void;
  setUser: (user: PortalUser) => void;
};

const PortalContext = createContext<PortalContextValue | null>(null);

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used inside <PortalProvider>");
  return ctx;
}

/** Daten aus der API, automatisch je Sitzung (live/demo) und Sprache zwischengespeichert. */
export function usePortalQuery<T>(name: string, fetcher: (api: PortalApi) => Promise<T>) {
  const { api, session, lang } = usePortal();
  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });
  const key = api && session ? `${session.mode}:${lang}:${name}` : null;
  return useQuery<T>(key, () => fetcherRef.current(api as PortalApi));
}

export const EXPIRED_FLAG = "hedit-portal-expired";

export default function PortalProvider({ lang, children }: { lang: Locale; children: ReactNode }) {
  const t = getPortalDictionary(lang);
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    const s = readSession();
    setSession(s);
    setStatus(s ? "authenticated" : "anonymous");
  }, []);

  const api = useMemo<PortalApi | null>(() => {
    if (!session) return null;
    return session.mode === "demo" ? new DemoApi(lang) : new HttpApi();
  }, [session, lang]);

  const path = useCallback((p = "") => localePath(lang, `portal/${p}`), [lang]);

  const toast = useCallback<ToastApi>((text, tone = "success") => {
    const id = ++toastId.current;
    setToasts((list) => [...list.slice(-2), { id, tone, text }]);
    window.setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), tone === "error" ? 6500 : 4200);
  }, []);

  const signInLive = useCallback((token: string, user: PortalUser) => {
    clearQueryCache();
    saveLiveSession(token, user);
    setSession({ mode: "live", user, token });
    setStatus("authenticated");
  }, []);

  const signInDemo = useCallback(() => {
    clearQueryCache();
    resetDemo();
    const user = demoUser(lang);
    saveDemoSession(user);
    setSession({ mode: "demo", user });
    setStatus("authenticated");
  }, [lang]);

  const signOut = useCallback(
    (opts?: { expired?: boolean }) => {
      if (session?.mode === "demo") resetDemo();
      clearSession();
      clearQueryCache();
      setSession(null);
      setStatus("anonymous");
      if (opts?.expired) {
        try {
          sessionStorage.setItem(EXPIRED_FLAG, "1");
        } catch {}
      }
      router.replace(path("login"));
    },
    [router, path, session],
  );

  const setUser = useCallback(
    (user: PortalUser) => {
      setSession((s) => {
        if (!s) return s;
        const next = { ...s, user };
        updateStoredUser(next, user);
        return next;
      });
    },
    [],
  );

  useEffect(() => {
    const onUnauthorized = () => signOut({ expired: true });
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, [signOut]);

  const value = useMemo<PortalContextValue>(
    () => ({
      lang,
      t,
      status,
      session,
      user: session?.user ?? null,
      api,
      isDemo: session?.mode === "demo",
      path,
      signInLive,
      signInDemo,
      signOut,
      setUser,
    }),
    [lang, t, status, session, api, path, signInLive, signInDemo, signOut, setUser],
  );

  return (
    <PortalContext.Provider value={value}>
      <ToastContext.Provider value={toast}>
        {children}
        <Toasts items={toasts} dismiss={(id) => setToasts((l) => l.filter((x) => x.id !== id))} closeLabel={t.common.close} />
      </ToastContext.Provider>
    </PortalContext.Provider>
  );
}
