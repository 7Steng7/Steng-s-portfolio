import { GiOpenTreasureChest } from "react-icons/gi";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { type Locale, getContent } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CaseCarousel from "./CaseCarousel";

export default function Projects({ lang }: { lang: Locale }) {
  const { caseStudies, sideProjects, ui } = getContent(lang);
  const t = ui.projects;
  return (
    <section id="proyectos" className="section">
      <Reveal>
        <SectionHeading
          icon={GiOpenTreasureChest}
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
      </Reveal>

      {/* Casos de estudio: tarjetas grandes en un carrusel en arco */}
      <Reveal>
        <CaseCarousel
          items={caseStudies}
          t={{
            challenge: t.challenge,
            solution: t.solution,
            carousel: t.carousel,
            technologies: ui.technologies,
          }}
        />
      </Reveal>

      {/* Proyectos personales: lista compacta tipo repositorio, para que se
          distinga a simple vista de los casos de estudio */}
      <Reveal className="mt-12 md:mt-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 md:mb-8">
          <h3 className="t-h3">{t.personal}</h3>
          <p className="t-meta flex items-center gap-2 normal-case">
            <FaGithub aria-hidden className="i-sm" />
            {t.personalDescription}
          </p>
        </div>
        <ul className="grid gap-x-10 border-t border-white/10 md:grid-cols-2">
          {sideProjects.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 border-b border-white/10 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="font-mono text-base font-semibold text-white">{p.title}</h4>
                <div className="flex shrink-0 gap-4 text-sm">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.code} ${p.title}`}
                    className="inline-flex items-center gap-1 text-softAqua hover:text-gold"
                  >
                    {t.codeLink} <FiArrowUpRight aria-hidden className="i-sm" />
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.demo} ${p.title}`}
                      className="inline-flex items-center gap-1 text-softAqua hover:text-gold"
                    >
                      {t.demoLink} <FiArrowUpRight aria-hidden className="i-sm" />
                    </a>
                  )}
                </div>
              </div>
              <p className="t-body">{p.description}</p>
              <p className="font-mono text-xs text-slate-500">
                {p.stack.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
