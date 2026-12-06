import type { IconType } from "react-icons";
import { GiCrossedSwords } from "react-icons/gi";
import { FaAws } from "react-icons/fa";
import {
  SiAngular,
  SiApache,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGooglecloud,
  SiJest,
  SiJsonwebtokens,
  SiMariadb,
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
import { stack } from "@/data/profile";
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
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  MariaDB: SiMariadb,
  Firebase: SiFirebase,
  AWS: FaAws,
  GCP: SiGooglecloud,
  Docker: SiDocker,
  Apache: SiApache,
  Git: SiGit,
  Jest: SiJest,
  Postman: SiPostman,
};

export default function Stack() {
  return (
    <section id="stack" className="section">
      <Reveal>
        <SectionHeading
          icon={GiCrossedSwords}
          eyebrow="Arsenal"
          title="Stack técnico"
          description="Las herramientas con las que construyo, despliego y mantengo software en producción."
        />
      </Reveal>

      <div className="grid-gap grid sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 75} className="h-full">
            <div className="card h-full">
              <h3 className="t-h4 mb-4">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((s) => {
                  const Icon = icons[s];
                  return (
                    <li key={s} className="chip !border-white/10 !bg-abyss/40 !text-slate-200">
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
    </section>
  );
}
