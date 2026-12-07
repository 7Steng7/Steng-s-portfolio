import type { Metadata, Viewport } from "next";
import { ImageResponse } from "next/og";
import { SITE_URL, type Locale, getContent, homePath, profile } from "@/data/profile";

export const viewport: Viewport = { themeColor: "#002144" };

/** Metadatos de la página de inicio de cada idioma, enlazadas entre sí con hreflang. */
export function buildMetadata(lang: Locale): Metadata {
  const c = getContent(lang);
  const title = `${profile.name} · ${c.role}`;
  const description = `${c.role} · ${c.location}. ${c.tagline}`;
  const url = `${SITE_URL}${homePath[lang] === "/" ? "" : homePath[lang]}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${profile.alias}` },
    description,
    authors: [{ name: profile.name, url: SITE_URL }],
    keywords: c.keywords,
    alternates: {
      canonical: homePath[lang],
      languages: { es: homePath.es, en: homePath.en, "x-default": homePath.es },
    },
    openGraph: {
      type: "website",
      locale: c.ogLocale,
      alternateLocale: lang === "es" ? getContent("en").ogLocale : getContent("es").ogLocale,
      url,
      siteName: `${profile.alias} · ${lang === "es" ? "Portafolio" : "Portfolio"}`,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = (lang: Locale) => `${profile.name} · ${getContent(lang).role}`;

/** Imagen que se muestra al compartir el enlace en LinkedIn, WhatsApp, X, etc. */
export function renderOgImage(lang: Locale) {
  const c = getContent(lang);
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
        <div style={{ fontSize: 34, color: "#e0b354", display: "flex" }}>
          {c.ui.hero.greeting} {profile.alias}
        </div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 16, display: "flex" }}>{profile.name}</div>
        <div style={{ fontSize: 44, color: "#66aabb", marginTop: 8, display: "flex" }}>
          {c.role} · {c.location}
        </div>
        <div style={{ fontSize: 28, color: "#cbd5e1", marginTop: 40, display: "flex" }}>
          React · Vue · NestJS · FastAPI · RAG · AWS
        </div>
      </div>
    ),
    ogSize,
  );
}
