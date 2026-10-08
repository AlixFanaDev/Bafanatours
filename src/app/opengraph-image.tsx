import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ogLogoBox, ogLogoDataUri } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Bafanatours — Organized Adventure Trips Around Morocco";

/** Self-hosted display font for OG rendering (no network at request time).
 * Must be TTF/OTF/WOFF — satori (next/og) does not accept WOFF2. */
export async function loadOgFont() {
  const data = await readFile(
    join(process.cwd(), "src/assets/fonts/SpaceGrotesk-600.ttf"),
  );
  return [
    { name: "Space Grotesk", data, weight: 600 as const, style: "normal" as const },
  ];
}

export default async function OpengraphImage() {
  const [fonts, logo] = await Promise.all([loadOgFont(), ogLogoDataUri()]);
  const logoBox = ogLogoBox(64);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #0F0F12 0%, #1A1410 55%, #2A1A14 100%)",
        color: "#F4F0EA",
        fontFamily: "Space Grotesk",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={logo}
          alt="Bafanatours"
          width={logoBox.width}
          height={logoBox.height}
          style={{
            width: logoBox.width,
            height: logoBox.height,
            display: "block",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 940 }}>
        <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5 }}>
          Organized adventure trips around Morocco
        </div>
        <div style={{ fontSize: 30, color: "#A5A1AB", lineHeight: 1.35 }}>
          Sahara nights · Atlas passes · Blue medinas · Imperial cities — a family agency
          from Merzouga.
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#E3B568" }}>
        <span>SAHARA</span>
        <span style={{ color: "#57534E" }}>/</span>
        <span>ATLAS</span>
        <span style={{ color: "#57534E" }}>/</span>
        <span>MEDINAS</span>
        <span style={{ color: "#57534E" }}>/</span>
        <span>COAST</span>
      </div>
    </div>,
    { ...size, fonts },
  );
}
