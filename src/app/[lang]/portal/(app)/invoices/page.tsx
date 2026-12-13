import type { Metadata } from "next";
import { Suspense } from "react";
import Invoices from "@/components/portal/pages/Invoices";
import { getPortalDictionary } from "@/content/portal";
import { hasLocale } from "@/lib/i18n";
import { ListSkeleton } from "@/components/portal/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getPortalDictionary(lang);
  return { title: `${t.meta.invoices} – ${t.meta.suffix}` };
}

export default function InvoicesPage() {
  return (
    <Suspense fallback={<ListSkeleton rows={3} />}>
      <Invoices />
    </Suspense>
  );
}