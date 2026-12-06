import { GiScrollUnfurled } from "react-icons/gi";
import { experience } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <Reveal>
        <SectionHeading
          icon={GiScrollUnfurled}
          eyebrow="Bitácora del capitán"
          title="Experiencia"
          description="Dónde he trabajado y qué resultados he conseguido."
        />
      </Reveal>

      <ol className="relative space-y-6 border-l border-gold/30 pl-6 md:space-y-8 md:pl-10">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden
              className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-gold bg-deepNavyBlue md:-left-[48px] md:top-7 md:h-4 md:w-4"
            />
            <Reveal delay={i * 100} className="card">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
                <h3 className="t-h4">
                  {job.role}{" "}
                  <span className="text-gold">
                    · <span className="whitespace-nowrap">{job.company}</span>
                  </span>
                </h3>
                <span className="t-meta shrink-0 normal-case">{job.period}</span>
              </div>
              <p className="t-body mt-3">{job.summary}</p>
              <ul className="t-body mt-4 space-y-2">
                {job.achievements.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-softAqua" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
                {job.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
