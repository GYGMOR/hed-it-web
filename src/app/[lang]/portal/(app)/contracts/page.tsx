import type { Metadata } from "next";
import { Suspense } from "react";
import Contracts from "@/components/portal/pages/Contracts";
import { getPortalDictionary } from "@/content/portal";
import { hasLocale } from "@/lib/i18n";
import { ListSkeleton } from "@/components/portal/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getPortalDictionary(lang);
  return { title: `${t.meta.contracts} – ${t.meta.suffix}` };
}

export default function ContractsPage() {
  return (
    <Suspense fallback={<ListSkeleton rows={3} />}>
      <Contracts />
    </Suspense>
  );
}