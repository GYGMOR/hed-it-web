import { guideBySlug, guides } from "@/content/guides";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "hed-it Ratgeber";
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return guides.map((g) => ({ lang: "de", slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const a = guideBySlug(slug) ?? guides[0];
  return renderOg({ slogan: "Innovative IT Solutions", eyebrow: `Ratgeber · ${a.eyebrow}`, title: a.title, subtitle: a.description });
}
