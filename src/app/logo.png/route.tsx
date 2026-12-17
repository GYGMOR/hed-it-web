import { ImageResponse } from "next/og";
import { svgDataUri, tileSvg } from "@/lib/brand-svg";

export const dynamic = "force-static";

/** 512×512-PNG-Logo für Google (Unternehmenslogo in strukturierten Daten), Verzeichnisse & Profile. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(tileSvg(512, 8))} width={512} height={512} alt="" />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
