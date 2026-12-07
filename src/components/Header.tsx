"use client";

import { useEffect, useState } from "react";
import { GiShipWheel, GiTreasureMap } from "react-icons/gi";
import { FiX } from "react-icons/fi";
import { type Content, type Locale, profile } from "@/data/profile";

type Props = {
  ui: Pick<Content["ui"], "nav" | "navLabel" | "openMenu" | "closeMenu" | "downloadCv" | "switchLang">;
  cv: string;
  /** Idioma y ruta de la otra versión del sitio. */
  other: { lang: Locale; href: string };
};

export default function Header({ ui, cv, other }: Props) {
  const links = [
    { href: "#sobre-mi", label: ui.nav.about },
    { href: "#experiencia", label: ui.nav.experience },
    { href: "#proyectos", label: ui.nav.projects },
    { href: "#stack", label: ui.nav.stack },
    { href: "#contacto", label: ui.nav.contact },
  ];
  // <a> normal y no <Link>: cada idioma tiene su propio root layout, así que
  // el cambio es una carga completa de todas formas.
  const langLink = (className: string) => (
    <a href={other.href} hrefLang={other.lang} lang={other.lang} aria-label={ui.switchLang.label} title={ui.switchLang.label} className={className}>
      {ui.switchLang.short}
    </a>
  );

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-abyss/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label={ui.navLabel} className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 md:px-10">
        <a href="#inicio" className="group flex items-center gap-2 font-pirate text-2xl text-white">
          <GiShipWheel aria-hidden className="i-lg text-gold transition-transform duration-500 group-hover:rotate-90" />
          {profile.alias}
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-slate-300 transition-colors hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-1.5 !text-sm">
              CV
            </a>
          </li>
          <li>{langLink("font-mono text-xs tracking-wider text-slate-300 transition-colors hover:text-gold")}</li>
        </ul>

        <div className="flex items-center gap-4 md:hidden">
          {langLink("font-mono text-xs tracking-wider text-slate-300 hover:text-gold")}
          <button
            type="button"
            className="-mr-1 p-1 text-gold"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX className="i-lg" /> : <GiTreasureMap className="h-7 w-7" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="menu-movil" className="flex flex-col gap-1 border-t border-white/10 px-5 pb-6 pt-2 sm:px-6 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-base text-slate-200 hover:bg-white/5 hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">
              {ui.downloadCv}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
