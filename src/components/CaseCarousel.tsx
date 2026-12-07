"use client";

import { useRef, useState, type CSSProperties } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { CaseStudy, Content } from "@/data/profile";

type Props = {
  items: CaseStudy[];
  t: Pick<Content["ui"]["projects"], "challenge" | "solution" | "carousel"> & { technologies: string };
};

/** Desplazamiento mínimo (px) para que un arrastre cuente como deslizar. */
const SWIPE = 40;

/**
 * Carrusel en arco (medio círculo, como la parte de arriba de un timón): la
 * tarjeta activa queda arriba y al frente, y las demás giran hacia los lados
 * alrededor de un centro que está debajo (ver .arc-card en globals.css).
 * Se maneja con flechas, puntos, teclado (← →), deslizando o haciendo clic en
 * una tarjeta lateral.
 */
export default function CaseCarousel({ items, t }: Props) {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const n = items.length;

  const go = (delta: number) => setActive((a) => (a + delta + n) % n);
  const position = (i: number) =>
    t.carousel.position.replace("{n}", String(i + 1)).replace("{total}", String(n));

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.carousel.label}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div
        className="arc-stage"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) >= SWIPE) {
            swiped.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
      >
        {items.map((c, i) => {
          // Distancia circular a la activa: con 5 casos va de -2 a 2.
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const isActive = off === 0;
          return (
            <article
              key={c.title}
              aria-roledescription="slide"
              aria-label={position(i)}
              aria-hidden={!isActive}
              data-off={Math.abs(off)}
              style={{ "--off": off } as CSSProperties}
              className={`arc-card card flex flex-col ${isActive ? "is-active" : ""}`}
              onClick={() => {
                if (!isActive && !swiped.current) setActive(i);
              }}
            >
              <p className="t-meta">{c.context}</p>
              <h3 className="t-h4 mt-2">{c.title}</h3>
              {/* Todas las tarjetas miden lo mismo: en los casos con menos texto,
                  reto y solución se reparten el espacio sobrante en vez de dejar
                  un hueco antes del resultado. */}
              <dl className="t-body my-4 flex flex-1 flex-col justify-evenly gap-3">
                <div>
                  <dt className="font-semibold text-slate-400">{t.challenge}</dt>
                  <dd>{c.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-400">{t.solution}</dt>
                  <dd>{c.solution}</dd>
                </div>
              </dl>
              <p className="t-body rounded-lg border border-gold/30 bg-gold/10 px-4 py-2.5 font-semibold !text-gold">
                {c.result}
              </p>
              <ul className="flex flex-wrap gap-2 pt-4" aria-label={t.technologies}>
                {c.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label={t.carousel.prev} className="arc-btn">
          <FiChevronLeft aria-hidden className="i-md" />
        </button>
        <ul className="flex items-center gap-2">
          {items.map((c, i) => (
            <li key={c.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${position(i)}: ${c.title}`}
                aria-current={i === active}
                className={`block h-2.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-gold" : "w-2.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => go(1)} aria-label={t.carousel.next} className="arc-btn">
          <FiChevronRight aria-hidden className="i-md" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {position(active)}: {items[active].title}
      </p>
    </div>
  );
}
