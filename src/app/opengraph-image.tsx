import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0B0B12",
          color: "#F3F3F7",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "radial-gradient(circle at 85% 15%, rgba(139,108,255,0.55), transparent 45%), radial-gradient(circle at 15% 90%, rgba(255,122,122,0.45), transparent 45%), radial-gradient(circle at 70% 95%, rgba(255,209,102,0.35), transparent 40%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              background: "linear-gradient(135deg, #6D4AFF, #FF6B6B, #FFC94D)",
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 28, color: "#A0A0B4" }}>Portfolio</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1,
              backgroundImage: "linear-gradient(135deg, #8B6CFF, #FF7A7A, #FFD166)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: 44, marginTop: 20, fontWeight: 600 }}>{profile.role}</div>
          <div style={{ fontSize: 28, marginTop: 20, color: "#A0A0B4", maxWidth: 900 }}>
            {site.meta.ogTagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
