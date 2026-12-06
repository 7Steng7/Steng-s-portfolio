import { GiSpyglass } from "react-icons/gi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiDownload, FiMail } from "react-icons/fi";
import { profile } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contacto" className="relative bg-abyss">
      <Reveal className="section flex flex-col items-center text-center">
        <SectionHeading
          center
          icon={GiSpyglass}
          eyebrow="¡Hablemos a bordo!"
          title="¿Tienes un proyecto o una vacante?"
          description="Estoy abierto a nuevas oportunidades como desarrollador fullstack. Escríbeme y te respondo lo antes posible."
        />

        <a href={`mailto:${profile.email}`} className="btn-primary max-w-full break-all md:!px-8 md:!py-3.5">
          <FiMail aria-hidden className="i-md" /> {profile.email}
        </a>

        <ul className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8 md:gap-4">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FaLinkedin aria-hidden className="i-sm" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FaGithub aria-hidden className="i-sm" /> GitHub
            </a>
          </li>
          <li>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FiDownload aria-hidden className="i-sm" /> CV (PDF)
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
