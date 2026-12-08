import Image from "next/image";
import { GiPirateHat } from "react-icons/gi";
import portrait from "../../public/assets/steng-avatar.webp";
import { type Locale, getContent } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  return (
    <section id="sobre-mi" className="section">
      <Reveal className="grid items-center gap-10 md:grid-cols-[1fr_260px] md:gap-16">
        <div>
          <SectionHeading icon={GiPirateHat} eyebrow={c.ui.about.eyebrow} title={c.ui.about.title} />
          <div className="t-lead space-y-4">
            {c.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="grid-gap mt-10 grid sm:grid-cols-3">
            {c.highlights.map((h) => (
              <div
                key={h.label}
                className="flex items-baseline gap-3 rounded-xl border border-white/10 bg-darkSeaGreen/30 px-4 py-3 sm:flex-col sm:gap-1 sm:p-4"
              >
                <dt className="order-2 text-sm text-slate-400">{h.label}</dt>
                <dd className="order-1 text-2xl font-bold text-gold md:text-3xl">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative order-first mx-auto w-44 sm:w-52 md:order-none md:w-full">
          <div aria-hidden className="absolute -inset-2 rounded-full border border-gold/30 md:-inset-3" />
          <Image
            src={portrait}
            alt={c.ui.about.portraitAlt}
            sizes="(min-width: 768px) 260px, 208px"
            className="relative aspect-square w-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
          />
        </figure>
      </Reveal>
    </section>
  );
}
