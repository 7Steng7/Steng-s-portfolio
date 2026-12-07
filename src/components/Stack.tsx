import type { IconType } from "react-icons";
import { GiCrossedSwords } from "react-icons/gi";
import { FaAws } from "react-icons/fa";
import { RiOpenaiFill } from "react-icons/ri";
import { TbDatabaseSearch, TbRobot } from "react-icons/tb";
import {
  SiAngular,
  SiAnthropic,
  SiApache,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGooglecloud,
  SiJest,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { type Locale, getContent } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons: Record<string, IconType> = {
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  Vue: SiVuedotjs,
  Angular: SiAngular,
  "Tailwind CSS": SiTailwindcss,
  "React Native": SiReact,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  Express: SiExpress,
  FastAPI: SiFastapi,
  Python: SiPython,
  JWT: SiJsonwebtokens,
  RAG: TbDatabaseSearch,
  Agentes: TbRobot,
  Agents: TbRobot,
  "MongoDB Vector Search": SiMongodb,
  OpenAI: RiOpenaiFill,
  Anthropic: SiAnthropic,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Firebase: SiFirebase,
  AWS: FaAws,
  GCP: SiGooglecloud,
  Docker: SiDocker,
  Apache: SiApache,
  Git: SiGit,
  Jest: SiJest,
  Postman: SiPostman,
};

/**
 * Las tarjetas van en filas de a dos (en el orden de es.ts / en.ts). En cada
 * fila, cada tarjeta parte del ancho que piden sus tecnologías en una línea
 * (flex-auto) y el espacio sobrante se reparte, así ninguna queda medio vacía.
 */
export default function Stack({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const rows = [];
  for (let i = 0; i < c.stack.length; i += 2) rows.push(c.stack.slice(i, i + 2));

  return (
    <section id="stack" className="section">
      <Reveal>
        <SectionHeading icon={GiCrossedSwords} {...c.ui.stack} />
      </Reveal>

      <div className="grid-gap flex flex-col">
        {rows.map((row, r) => (
          <div key={r} className="grid-gap flex flex-col md:flex-row">
            {row.map((group, i) => (
              <Reveal key={group.title} delay={i * 75} className="min-w-0 md:flex-auto">
                <div className="card h-full">
                  <h3 className="t-h4 mb-4">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((s) => {
                      const Icon = icons[s];
                      return (
                        <li key={s} className="chip whitespace-nowrap !border-white/10 !bg-abyss/40 !text-slate-200">
                          {Icon && <Icon aria-hidden className="i-sm text-softAqua" />}
                          {s}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
