import type { Metadata } from "next";
import Dashboard from "@/components/portal/pages/Dashboard";
import { getPortalDictionary } from "@/content/portal";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getPortalDictionary(lang);
  return { title: `${t.meta.dashboard} – ${t.meta.suffix}` };
}

export default function DashboardPage() {
  return <Dashboard />;
}