import { ImageResponse } from "next/og";
import { svgDataUri, tileSvg } from "@/lib/brand-svg";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** App-Icon für iPhone/iPad (Startbildschirm): iOS rundet die Ecken selbst ab. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(tileSvg(180, 0))} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
}
