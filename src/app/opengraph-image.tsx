import { ImageResponse } from "next/og";

export const alt = "Ganak – AI Calculator. It shows every step.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card (WhatsApp, Instagram DMs, X, LinkedIn). */
export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#17110f",
          color: "#fff7f2",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: -2 }}>ganak</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>
            It shows&nbsp;<span style={{ color: "#ffd43b", fontStyle: "italic" }}>every</span>&nbsp;step.
          </div>
          <div style={{ fontSize: 34, marginTop: 28, color: "rgba(255,247,242,.75)" }}>
            The AI calculator. Join the waitlist.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,247,242,.55)" }}>Designed &amp; assembled in India · Launching 2027</div>
      </div>
    ),
    size,
  );
}
