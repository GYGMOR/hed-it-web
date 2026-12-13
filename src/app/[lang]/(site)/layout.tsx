import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import GlassCursor from "@/components/motion/GlassCursor";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";

/** Öffentliche Website: Header, Footer, weiches Scrollen und Glas-Cursor. */
export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const navServices = t.services.list.map(({ slug, title, short, number, image, imageAlt }) => ({ slug, title, short, number, image, imageAlt }));

  return (
    <>
      <SmoothScroll />
      <GlassCursor />
      <Header lang={lang} t={t.nav} theme={t.theme} slogan={t.brand.slogan} services={navServices} />
      <main id="main">{children}</main>
      <Footer lang={lang} t={t} />
    </>
  );
}
