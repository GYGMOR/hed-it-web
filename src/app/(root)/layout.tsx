import type { Metadata } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "hed-it – Webentwicklung, Cloud & IT-Support aus Seengen (AG)",
  description:
    "hed-it aus Seengen (AG): massgeschneiderte Webseiten und Web-Apps, Cloud & Hosting, SEO, IT-Security und persönlicher IT-Support zum Festpreis.",
  alternates: {
    canonical: "/de/",
    languages: { "de-CH": "/de/", en: "/en/", "x-default": "/" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de-CH" className={fontVars}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
