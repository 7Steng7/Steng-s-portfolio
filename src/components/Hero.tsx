import { FiArrowDown, FiDownload, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { type Locale, getContent, profile } from "@/data/profile";
import HeroScene from "./HeroScene";

export default function Hero({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <HeroScene cannon={c.ui.cannon} />

      {/* pb deja libre la franja del mar para que el barco no tape el texto */}
      <div className="relative mx-auto my-auto w-full max-w-6xl px-5 pb-[190px] pt-32 sm:px-6 md:px-10 md:pb-[270px] md:pt-32">
        <p className="t-eyebrow">
          {c.ui.hero.greeting} {profile.alias}
        </p>
        <h1 className="t-display mt-3">{profile.name}</h1>
        <p className="mt-3 text-xl font-semibold text-softAqua md:text-2xl">
          {c.role}{" "}
          <span className="block text-slate-400 sm:inline">
            <span className="hidden sm:inline">· </span>
            {c.location}
          </span>
        </p>
        <p className="t-lead mt-5 max-w-2xl text-slate-200 md:mt-6">{c.tagline}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-10 md:gap-4">
          <a href="#proyectos" className="btn-primary">
            {c.ui.hero.viewProjects} <FiArrowDown aria-hidden className="i-sm" />
          </a>
          <a href={c.cv} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <FiDownload aria-hidden className="i-sm" /> {c.ui.downloadCv}
          </a>
          <a href="#contacto" className="btn-ghost">
            <FiMail aria-hidden className="i-sm" /> {c.ui.hero.contact}
          </a>
          <div className="flex items-center justify-center gap-5 pt-2 text-slate-300 sm:ml-2 sm:pt-0">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-gold">
              <FaGithub className="i-lg" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-gold">
              <FaLinkedin className="i-lg" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
