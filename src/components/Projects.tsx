import { GiOpenTreasureChest } from "react-icons/gi";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { caseStudies, sideProjects } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <Reveal>
        <SectionHeading
          icon={GiOpenTreasureChest}
          eyebrow="Tesoros encontrados"
          title="Proyectos destacados"
          description="Casos reales de mi trabajo profesional. El código es privado, pero el problema, la solución y el resultado sí se pueden contar."
        />
      </Reveal>

      <div className="grid-gap grid md:grid-cols-2">
        {caseStudies.map((c, i) => (
          <Reveal key={c.title} delay={(i % 2) * 100} className="h-full">
            <article className="card flex h-full flex-col">
              <p className="t-meta">{c.context}</p>
              <h3 className="t-h4 mt-2">{c.title}</h3>
              <dl className="t-body mt-4 space-y-3">
                <div>
                  <dt className="font-semibold text-slate-400">Reto</dt>
                  <dd>{c.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-400">Solución</dt>
                  <dd>{c.solution}</dd>
                </div>
              </dl>
              <p className="t-body mt-4 rounded-lg border border-gold/30 bg-gold/10 px-4 py-2.5 font-semibold !text-gold">
                {c.result}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Tecnologías">
                {c.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="t-h3 mb-6 mt-16 md:mb-8 md:mt-20">Proyectos personales</h3>
      </Reveal>
      <div className="grid-gap grid sm:grid-cols-2">
        {sideProjects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100} className="h-full">
            <article className="card flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <h4 className="t-h4">{p.title}</h4>
                <div className="flex shrink-0 gap-3 pt-0.5 text-slate-400">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`Código de ${p.title} en GitHub`} className="hover:text-gold">
                    <FaGithub className="i-md" />
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo de ${p.title}`} className="hover:text-gold">
                      <FiExternalLink className="i-md" />
                    </a>
                  )}
                </div>
              </div>
              <p className="t-body mt-3">{p.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Tecnologías">
                {p.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
