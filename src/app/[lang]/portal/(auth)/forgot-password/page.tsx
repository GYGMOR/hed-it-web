import type { Metadata } from "next";
import ForgotForm from "@/components/portal/auth/ForgotForm";
import { getPortalDictionary } from "@/content/portal";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getPortalDictionary(lang);
  return { title: `${t.meta.forgot} – ${t.meta.suffix}` };
}

export default function ForgotPage() {
  return <ForgotForm />;
}