import type { Metadata } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Webdesign & IT-Support im Aargau – hed-it, Seengen",
  description:
    "Webseite erstellen lassen, Hosting & IT-Support für KMU im Aargau – von hed-it aus Seengen am Hallwilersee. Festpreise ab CHF 1’500.",
  alternates: {
    canonical: "/de/",
    languages: { "de-CH": "/de/", en: "/en/", "x-default": "/de/" },
  },
  // Sprachweiche ohne eigenen Inhalt – der Server leitet «/» direkt auf /de/ um
  robots: { index: false, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de-CH" className={fontVars}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
