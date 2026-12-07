import localFont from "next/font/local";
import { Pirata_One } from "next/font/google";
import "@/app/globals.css";
import Header from "./Header";
import Footer from "./Footer";
import AnchorDescent from "./AnchorDescent";
import { type Locale, getContent, homePath, otherLocale } from "@/data/profile";

const geist = localFont({
  src: "../app/fonts/GeistVF.woff",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../app/fonts/GeistMonoVF.woff",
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

/**
 * <html> y <body> compartidos. Cada idioma tiene su root layout
 * (app/(es)/layout.tsx y app/(en)/layout.tsx), que solo renderiza esto.
 */
export default function SiteShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  const { ui, cv } = getContent(lang);
  const other = otherLocale(lang);
  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable} ${pirata.variable}`}>
      <body className="bg-deepNavyBlue font-sans text-slate-200 antialiased">
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-abyss"
        >
          {ui.skipLink}
        </a>
        <Header
          ui={{
            nav: ui.nav,
            navLabel: ui.navLabel,
            openMenu: ui.openMenu,
            closeMenu: ui.closeMenu,
            downloadCv: ui.downloadCv,
            switchLang: ui.switchLang,
          }}
          cv={cv}
          other={{ lang: other, href: homePath[other] }}
        />
        {/* Fuera de <main> para poder quedar delante (z-40) o detrás (z-0) del contenido */}
        <AnchorDescent />
        {/* overflow-x-clip: las tarjetas laterales del carrusel salen del ancho de la página */}
        <main id="contenido" className="relative z-[1] overflow-x-clip">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
