import { ImageResponse } from "next/og";
import { getTrip } from "@/lib/trips";
import { regionLabel } from "@/config/regions";
import { ogLogoBox, ogLogoDataUri } from "@/lib/og";
import { loadOgFont, size } from "../../../opengraph-image";

export { alt, size, contentType } from "../../../opengraph-image";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Dynamic OG image per trip (title, region, duration, rating). */
export default async function TripOpengraphImage({ params }: Props) {
  const { slug } = await params;
  const trip = await getTrip(slug);
  const [fonts, logo] = await Promise.all([loadOgFont(), ogLogoDataUri()]);
  const logoBox = ogLogoBox(40);

  if (!trip) {
    return new ImageResponse(
      <div
        style={{ width: "100%", height: "100%", background: "#0F0F12", display: "flex" }}
      />,
      { ...size, fonts },
    );
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "linear-gradient(135deg, #0F0F12 0%, #1A1410 60%, #2A1A14 100%)",
        color: "#F4F0EA",
        fontFamily: "Space Grotesk",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 26,
        }}
      >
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
        <span
          style={{
            padding: "8px 22px",
            borderRadius: 999,
            background: "rgba(210,118,78,0.18)",
            border: "2px solid rgba(210,118,78,0.55)",
            color: "#D2764E",
            fontSize: 22,
          }}
        >
          {regionLabel(trip.region)}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1000 }}>
        <div
          style={{
            fontSize: trip.title.length > 34 ? 66 : 76,
            lineHeight: 1.06,
            letterSpacing: -2.5,
          }}
        >
          {trip.title}
        </div>
        <div style={{ fontSize: 28, color: "#A5A1AB", lineHeight: 1.35, maxWidth: 950 }}>
          {trip.summary.length > 130 ? `${trip.summary.slice(0, 127)}…` : trip.summary}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 40, fontSize: 28 }}>
        <span style={{ color: "#A5A1AB" }}>{trip.durationDays} days</span>
        <span
          style={{
            color: "#A5A1AB",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {/* Space Grotesk has no ★ glyph — satori would fetch a fallback font
              (failing at render time) and print a placeholder box, so the star
              is drawn as an SVG path instead. */}
          <svg width={30} height={30} viewBox="0 0 24 24" fill="#E3B568">
            <path d="M12 1.8l3.1 6.9 7.4.7-5.6 5 1.7 7.3L12 17.9 5.4 21.7l1.7-7.3-5.6-5 7.4-.7z" />
          </svg>
          {trip.rating.toFixed(1)} ({trip.reviewCount} reviews)
        </span>
      </div>
    </div>,
    { ...size, fonts },
  );
}
