import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen que se muestra al compartir el enlace en LinkedIn, WhatsApp, X, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #00172f 0%, #002144 55%, #004466 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 34, color: "#e0b354", display: "flex" }}>¡Ahoy! Soy {profile.alias}</div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 16, display: "flex" }}>{profile.name}</div>
        <div style={{ fontSize: 44, color: "#66aabb", marginTop: 8, display: "flex" }}>
          {profile.role} · {profile.location}
        </div>
        <div style={{ fontSize: 28, color: "#cbd5e1", marginTop: 40, display: "flex" }}>
          React · Vue · NestJS · FastAPI · React Native · AWS
        </div>
      </div>
    ),
    size,
  );
}
