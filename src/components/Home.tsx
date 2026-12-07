import type { Locale } from "@/data/profile";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Stack from "./Stack";
import Contact from "./Contact";
import Seabed from "./Seabed";

/** Página de inicio, la misma para ambos idiomas. */
export default function Home({ lang }: { lang: Locale }) {
  return (
    <>
      <Hero lang={lang} />
      <About lang={lang} />
      <Experience lang={lang} />
      <Projects lang={lang} />
      <Stack lang={lang} />
      <Seabed />
      <Contact lang={lang} />
    </>
  );
}
