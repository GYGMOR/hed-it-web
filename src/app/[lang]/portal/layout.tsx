import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import PortalProvider from "@/components/portal/PortalProvider";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Statusfarben (Apple-Systemfarben), abgestimmt auf Hell- und Dunkelmodus. */
const portalCss = `
.portal-root{--p-green:#248a3d;--p-green-bg:rgba(52,199,89,.14);--p-orange:#b25000;--p-orange-bg:rgba(255,149,0,.15);--p-red:#d70015;--p-red-bg:rgba(255,59,48,.11);--p-blue:#0066cc;--p-blue-bg:rgba(0,113,227,.1);--p-violet:#8944ab;--p-violet-bg:rgba(175,82,222,.12);--p-gray:#6e6e73;--p-gray-bg:rgba(120,120,128,.12)}
:root[data-theme="dark"] .portal-root{--p-green:#30d158;--p-green-bg:rgba(48,209,88,.16);--p-orange:#ffb340;--p-orange-bg:rgba(255,159,10,.17);--p-red:#ff6961;--p-red-bg:rgba(255,69,58,.17);--p-blue:#64b5ff;--p-blue-bg:rgba(10,132,255,.2);--p-violet:#da8fff;--p-violet-bg:rgba(191,90,242,.2);--p-gray:#a1a1a6;--p-gray-bg:rgba(120,120,128,.24)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .portal-root{--p-green:#30d158;--p-green-bg:rgba(48,209,88,.16);--p-orange:#ffb340;--p-orange-bg:rgba(255,159,10,.17);--p-red:#ff6961;--p-red-bg:rgba(255,69,58,.17);--p-blue:#64b5ff;--p-blue-bg:rgba(10,132,255,.2);--p-violet:#da8fff;--p-violet-bg:rgba(191,90,242,.2);--p-gray:#a1a1a6;--p-gray-bg:rgba(120,120,128,.24)}}
.portal-root input:-webkit-autofill,.portal-root input:-webkit-autofill:hover,.portal-root input:-webkit-autofill:focus{-webkit-text-fill-color:var(--color-ink);-webkit-box-shadow:0 0 0 1000px var(--color-surface) inset;caret-color:var(--color-ink)}
@media print{.portal-noprint{display:none!important}}
`;

export default async function PortalLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <div className="portal-root min-h-svh bg-surface">
      <style dangerouslySetInnerHTML={{ __html: portalCss }} />
      <PortalProvider lang={lang}>{children}</PortalProvider>
    </div>
  );
}
