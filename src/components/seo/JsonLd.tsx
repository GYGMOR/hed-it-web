/** Strukturierte Daten (schema.org) für Google, Bing, Apple & KI-Suchen. `data` kommt aus `graph()` in lib/seo.ts. */
export default function JsonLd({ data }: { data: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
