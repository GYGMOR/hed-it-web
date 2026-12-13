import { ImageResponse } from "next/og";
import { svgDataUri, wordmarkSvg } from "@/lib/brand-svg";

export const ogSize = { width: 1200, height: 630 };

/** Gemeinsames Vorschaubild (WhatsApp, LinkedIn, Slack …) im hed-it-Look. */
export function renderOg({ eyebrow, title, subtitle, slogan }: { eyebrow: string; title: string; subtitle: string; slogan: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            backgroundImage:
              "radial-gradient(circle at 82% 28%, rgba(111,107,255,0.5) 0%, rgba(180,92,255,0.22) 22%, rgba(0,0,0,0) 48%), radial-gradient(circle at 98% 92%, rgba(255,106,141,0.25) 0%, rgba(0,0,0,0) 30%)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={svgDataUri(wordmarkSvg({ text: "#ffffff", height: 52 }))} width={268} height={52} alt="" />
          <div style={{ color: "#a1a1a6", fontSize: 17, fontWeight: 600, letterSpacing: 4.5, marginTop: 14, textTransform: "uppercase" }}>{slogan}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              backgroundImage: "linear-gradient(90deg, #2997ff, #b45cff, #ff6a8d)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ marginTop: 14, fontSize: 76, fontWeight: 800, color: "white", letterSpacing: -3, lineHeight: 1.05, display: "flex", maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ marginTop: 20, fontSize: 30, color: "#a1a1a6", display: "flex", maxWidth: 980 }}>{subtitle}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
