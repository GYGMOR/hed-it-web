import type { PortalMode, PortalUser } from "./types";

/**
 * Sitzung im Browser.
 * Live: identische Schlüssel wie das bisherige Portal auf hed-it.ch
 * («hed_token», «hed_user»), damit angemeldete Kunden angemeldet bleiben.
 * Demo: nur sessionStorage, verschwindet beim Schliessen des Tabs.
 */
export const TOKEN_KEY = "hed_token";
export const USER_KEY = "hed_user";
const DEMO_KEY = "hedit-portal-demo-session";

export type Session = { mode: PortalMode; user: PortalUser; token?: string };

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export function getToken(): string | null {
  return safe(() => localStorage.getItem(TOKEN_KEY), null);
}

export function readSession(): Session | null {
  const demo = safe(() => sessionStorage.getItem(DEMO_KEY), null);
  if (demo) {
    const user = safe(() => JSON.parse(demo) as PortalUser, null);
    if (user) return { mode: "demo", user };
  }
  const token = getToken();
  const raw = safe(() => localStorage.getItem(USER_KEY), null);
  if (token && raw) {
    const user = safe(() => normalizeStoredUser(JSON.parse(raw)), null);
    if (user) return { mode: "live", user, token };
  }
  return null;
}

export function saveLiveSession(token: string, user: PortalUser) {
  safe(() => {
    sessionStorage.removeItem(DEMO_KEY);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }, undefined);
}

export function saveDemoSession(user: PortalUser) {
  safe(() => sessionStorage.setItem(DEMO_KEY, JSON.stringify(user)), undefined);
}

export function updateStoredUser(session: Session, user: PortalUser) {
  if (session.mode === "demo") saveDemoSession(user);
  else safe(() => localStorage.setItem(USER_KEY, JSON.stringify(user)), undefined);
}

export function clearSession() {
  safe(() => {
    sessionStorage.removeItem(DEMO_KEY);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, undefined);
}

/** Akzeptiert das Format des alten Portals (firstName/lastName) und snake_case. */
export function normalizeStoredUser(raw: unknown): PortalUser | null {
  if (!raw || typeof raw !== "object") return null;
  const u = raw as Record<string, unknown>;
  const str = (...keys: string[]) => {
    for (const k of keys) if (typeof u[k] === "string" && u[k]) return u[k] as string;
    return "";
  };
  const id = str("id", "_id", "userId") || String(u.id ?? "");
  const email = str("email");
  if (!id && !email) return null;
  return {
    id,
    email,
    firstName: str("firstName", "first_name"),
    lastName: str("lastName", "last_name"),
    role: str("role") || undefined,
    companyName: str("companyName", "company_name") || undefined,
    twoFactorEnabled: Boolean(u.twoFactorEnabled ?? u.two_factor_enabled),
  };
}
