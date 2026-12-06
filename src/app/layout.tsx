import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Pirata_One } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnchorDescent from "@/components/AnchorDescent";
import { SITE_URL, profile } from "@/data/profile";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const pirata = Pirata_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pirata",
  display: "swap",
});

const title = `${profile.name} · ${profile.role}`;
const description = `${profile.role} en ${profile.location}. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.alias}` },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  keywords: [
    "Desarrollador Fullstack",
    "React",
    "Next.js",
    "Vue",
    "NestJS",
    "FastAPI",
    "React Native",
    "AWS",
    "Bogotá",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: `${profile.alias} · Portafolio`,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#002144",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${geist.variable} ${geistMono.variable} ${pirata.variable}`}>
      <body className="bg-deepNavyBlue font-sans text-slate-200 antialiased">
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-abyss"
        >
          Saltar al contenido
        </a>
        <Header />
        {/* Fuera de <main> para poder quedar delante (z-40) o detrás (z-0) del contenido */}
        <AnchorDescent />
        <main id="contenido" className="relative z-[1]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
