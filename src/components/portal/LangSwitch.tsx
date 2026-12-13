"use client";

import { usePathname, useRouter } from "next/navigation";
import { switchLocalePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { IGlobe } from "./icons";
import { usePortal } from "./PortalProvider";

/** Sprache wechseln, Query-Parameter (z. B. ?token= oder ?id=) bleiben erhalten. */
export default function LangSwitch({ className, showIcon = true }: { className?: string; showIcon?: boolean }) {
  const { lang, t } = usePortal();
  const pathname = usePathname();
  const router = useRouter();
  const target = lang === "de" ? "en" : "de";
  const href = switchLocalePath(pathname || "/", target);
  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      onClick={(e) => {
        e.preventDefault();
        router.push(`${href}${window.location.search}`);
      }}
      aria-label={`${t.common.language}: ${t.common.switchTo}`}
      className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink", className)}
    >
      {showIcon && <IGlobe size={15} />}
      {target.toUpperCase()}
    </a>
  );
}
