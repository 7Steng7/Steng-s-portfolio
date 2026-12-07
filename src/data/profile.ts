// Contenido del portafolio.
// - Este archivo: datos que no cambian con el idioma (nombre, enlaces) y los tipos.
// - es.ts y en.ts: todos los textos, con la misma forma (tipo Content).
// Para actualizar experiencia, proyectos o stack, edita es.ts y en.ts a la par.

import { es } from "./es";
import { en } from "./en";

export const SITE_URL = "https://www.stengdeveloper.online";

export const profile = {
  name: "Sebastian Moreno",
  alias: "Steng",
  email: "stengdeveloper@gmail.com",
  github: "https://github.com/7Steng7",
  linkedin: "https://www.linkedin.com/in/7steng7/",
};

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

/** Ruta de inicio de cada idioma: el español se queda en la raíz. */
export const homePath: Record<Locale, string> = { es: "/", en: "/en" };

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  achievements: string[];
  stack: string[];
};

export type CaseStudy = {
  title: string;
  context: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
};

export type SideProject = {
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
};

/**
 * En escritorio el stack se muestra en filas de a dos, en el orden de la lista
 * (ver Stack.tsx). Empareja un grupo largo con uno corto para que las filas
 * queden parejas.
 */
export type SkillGroup = { title: string; skills: string[] };

type Heading = { eyebrow: string; title: string; description?: string };

export type Content = {
  /** Locale de Open Graph, p. ej. "es_CO". */
  ogLocale: string;
  keywords: string[];
  role: string;
  location: string;
  cv: string;
  tagline: string;
  about: string[];
  highlights: { value: string; label: string }[];
  experience: Experience[];
  caseStudies: CaseStudy[];
  sideProjects: SideProject[];
  stack: SkillGroup[];
  ui: {
    skipLink: string;
    nav: { about: string; experience: string; projects: string; stack: string; contact: string };
    navLabel: string;
    openMenu: string;
    closeMenu: string;
    downloadCv: string;
    /** Enlace a la otra versión del sitio. */
    switchLang: { short: string; label: string };
    hero: { greeting: string; viewProjects: string; contact: string };
    cannon: { label: string; hint: string; found: string };
    about: Heading & { portraitAlt: string };
    experience: Heading;
    projects: Heading & {
      challenge: string;
      solution: string;
      personal: string;
      personalDescription: string;
      /** Texto visible de los enlaces de cada proyecto personal. */
      codeLink: string;
      demoLink: string;
      /** Prefijos de aria-label: "<code> <título>". */
      code: string;
      demo: string;
      carousel: {
        label: string;
        prev: string;
        next: string;
        /** "Caso {n} de {total}" */
        position: string;
      };
    };
    stack: Heading;
    contact: Heading & { cvPdf: string };
    technologies: string;
    footer: string;
  };
};

const content: Record<Locale, Content> = { es, en };

export const getContent = (lang: Locale) => content[lang];

/** El otro idioma, para el selector. */
export const otherLocale = (lang: Locale): Locale => (lang === "es" ? "en" : "es");
