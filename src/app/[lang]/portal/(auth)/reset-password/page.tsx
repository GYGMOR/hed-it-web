import type { Metadata } from "next";
import { Suspense } from "react";
import ResetForm from "@/components/portal/auth/ResetForm";
import { getPortalDictionary } from "@/content/portal";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getPortalDictionary(lang);
  return { title: `${t.meta.reset} – ${t.meta.suffix}` };
}

export default function ResetPage() {
  return (
    <Suspense fallback={<div className="h-80" aria-hidden="true" />}>
      <ResetForm />
    </Suspense>
  );
}