import type { ReactNode } from "react";
import AppShell from "@/components/portal/AppShell";

export default function PortalAppLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}