import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource/space-grotesk/files");

export default async function OpengraphImage() {
  const [bold, medium] = await Promise.all([
    readFile(join(fontDir, "space-grotesk-latin-700-normal.woff")),
    readFile(join(fontDir, "space-grotesk-latin-500-normal.woff")),
  ]);
  // Profile photo from public/ (set "photo" in src/content/profile.json).
  let photo: string | null = null;
  if (profile.photo) {
    try {
      const buf = await readFile(join(process.cwd(), "public", profile.photo.replace(/^\//, "")));
      const type = profile.photo.endsWith(".png") ? "image/png" : "image/jpeg";
      photo = `data:${type};base64,${buf.toString("base64")}`;
    } catch {
      photo = null;
    }
  }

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
          fontFamily: "Space Grotesk",
        }}
      >
        {/* Soft colour glows */}
        <div style={{ position: "absolute", top: -220, right: -160, width: 620, height: 620, borderRadius: 620, background: "#8B6CFF", opacity: 0.28, filter: "blur(90px)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -260, left: -120, width: 560, height: 560, borderRadius: 560, background: "#FF7A7A", opacity: 0.22, filter: "blur(90px)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -280, right: 180, width: 460, height: 460, borderRadius: 460, background: "#FFD166", opacity: 0.16, filter: "blur(90px)", display: "flex" }} />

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
              color: "#fff",
              background: "linear-gradient(135deg, #6D4AFF, #FF6B6B, #FFC94D)",
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 28, fontWeight: 500, color: "#A0A0B4" }}>{site.url.replace(/^https?:\/\//, "")}</div>
        </div>

        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={340}
            height={396}
            style={{
              position: "absolute",
              right: 72,
              top: 117,
              borderRadius: 32,
              border: "8px solid #1C1C2A",
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
        )}

        <div style={{ display: "flex", flexDirection: "column", maxWidth: photo ? 680 : 1056 }}>
          <div
            style={{
              fontSize: photo ? 96 : 112,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1,
              backgroundImage: "linear-gradient(90deg, #A08AFF, #FF7A7A 60%, #FFD166)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: photo ? 36 : 46, marginTop: 24, fontWeight: 700 }}>{profile.role}</div>
          <div style={{ fontSize: 28, marginTop: 18, fontWeight: 500, color: "#A0A0B4" }}>{site.meta.ogTagline}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
