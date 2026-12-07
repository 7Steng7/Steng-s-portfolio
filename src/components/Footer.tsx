import { GiAnchor } from "react-icons/gi";
import { type Locale, getContent, profile } from "@/data/profile";

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="border-t border-white/10 bg-abyss">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-center text-xs text-slate-500 sm:px-6 md:flex-row md:px-10 md:text-sm">
        <p className="flex items-center gap-2">
          <GiAnchor aria-hidden className="i-sm text-gold" />
          {profile.name} · {new Date().getFullYear()}
        </p>
        <p>{getContent(lang).ui.footer}</p>
      </div>
    </footer>
  );
}
