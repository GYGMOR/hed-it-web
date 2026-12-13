import type { Metadata } from "next";
import { Suspense } from "react";
import Proposals from "@/components/portal/pages/Proposals";
import { getPortalDictionary } from "@/content/portal";
import { hasLocale } from "@/lib/i18n";
import { ListSkeleton } from "@/components/portal/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getPortalDictionary(lang);
  return { title: `${t.meta.proposals} – ${t.meta.suffix}` };
}

export default function ProposalsPage() {
  return (
    <Suspense fallback={<ListSkeleton rows={3} />}>
      <Proposals />
    </Suspense>
  );
}