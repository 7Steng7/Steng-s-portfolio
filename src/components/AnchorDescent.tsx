"use client";

import { useEffect, useRef } from "react";
import { getAudio, playClank } from "@/lib/sound";
import { SAND_TOP } from "./Seabed";

/** Ancho máximo del contenido (max-w-6xl) y breakpoint donde hay margen libre. */
const CONTENT_MAX = 1152;
const WIDE = 1280;
/** Punto del barco del que cuelga la cadena (proa), relativo a su caja (viewBox 240×170). */
const BOW_X = 30 / 240;
const BOW_Y = 118 / 170;
/** El barco termina su recorrido al 80% del scroll del hero. */
const TRAVEL_END = 0.8;
/** En pantallas angostas el barco se detiene a este margen del borde izquierdo. */
const NARROW_MARGIN = 8;
/** Posición del ancla dentro de la pantalla mientras baja (fracción del alto). */
const FOLLOW = 0.62;
/** Profundidad que marca el medidor al tocar fondo. */
const MAX_DEPTH_M = 100;
/** Suavizado por cuadro (0–1): más bajo = más inercia. */
const SHIP_EASE = 0.1;
const ANCHOR_EASE = 0.14;

/** Acelera y frena suave (sin arranque brusco y con velocidad máxima moderada). */
const easeInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

/**
 * Historia de scroll del hero hasta el fondo marino:
 *  1. El barco navega de derecha a izquierda (acelera y frena suave) y se
 *     detiene al 70% del hero. En móvil se detiene completo dentro de la pantalla.
 *  2. En pantallas anchas (≥1280px) suelta el ancla, que baja por el margen
 *     izquierdo detrás del contenido, con medidor de profundidad y burbujas.
 *  3. Aterriza en la arena del fondo marino al final de Arsenal (Seabed.tsx).
 * También publica --hero-p para el parallax. Todo se desactiva con
 * prefers-reduced-motion.
 */
export default function AnchorDescent() {
  const layerRef = useRef<HTMLDivElement>(null);
  const chainRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLSpanElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = document.getElementById("inicio");
    const seabed = document.getElementById("fondo-marino");
    const ship = document.querySelector<HTMLElement>("[data-ship-travel]");
    const layer = layerRef.current;
    const chain = chainRef.current;
    const anchor = anchorRef.current;
    const depth = depthRef.current;
    const rays = raysRef.current;
    if (!hero || !seabed || !ship || !layer || !chain || !anchor || !depth || !rays) return;

    const g = { wide: false, heroH: 1, travel: 0, x: 0, startY: 0, endY: 1, vh: 1, follow: FOLLOW };
    let shipX = 0;
    let shipTarget = 0;
    let y = 0;
    let target = 0;
    let frame = 0;
    let landed = false;
    let initialized = false;

    const renderAnchor = (moving: boolean) => {
      const len = Math.max(0, y - g.startY);
      chain.style.transform = `translate3d(${g.x}px, ${g.startY}px, 0)`;
      chain.style.height = `${len}px`;
      anchor.style.transform = `translate3d(${g.x}px, ${y}px, 0)`;
      anchor.classList.toggle("is-moving", moving);

      const atBottom = y >= g.endY - 0.5;
      const meters = atBottom
        ? MAX_DEPTH_M
        : Math.min(MAX_DEPTH_M - 1, Math.round((len / Math.max(g.endY - g.startY, 1)) * MAX_DEPTH_M));
      depth.textContent = `${meters} m`;

      if (atBottom && !landed) {
        landed = true;
        anchor.classList.remove("is-landed");
        void anchor.offsetWidth; // reinicia la animación de la arena
        anchor.classList.add("is-landed");
        const audio = getAudio();
        if (audio?.state === "running") playClank(audio);
      } else if (y < g.endY - 40 && landed) {
        landed = false;
        anchor.classList.remove("is-landed");
      }
    };

    // Ambos (barco y ancla) persiguen su objetivo con inercia.
    const step = () => {
      frame = 0;
      const ds = shipTarget - shipX;
      const shipMoving = Math.abs(ds) >= 0.3;
      shipX = shipMoving ? shipX + ds * SHIP_EASE : shipTarget;
      hero.style.setProperty("--ship-x", `${shipX.toFixed(1)}px`);

      let anchorMoving = false;
      if (g.wide) {
        const da = target - y;
        anchorMoving = Math.abs(da) >= 0.5;
        y = anchorMoving ? y + da * ANCHOR_EASE : target;
        renderAnchor(anchorMoving);
      }
      if (shipMoving || anchorMoving) frame = requestAnimationFrame(step);
    };

    const update = () => {
      const s = window.scrollY;
      hero.style.setProperty("--hero-p", Math.min(s / g.heroH, 1).toFixed(4));
      const t = Math.min(Math.max(s / (g.heroH * TRAVEL_END), 0), 1);
      shipTarget = easeInOut(t) * g.travel;
      target = t >= 1 ? Math.min(Math.max(s + g.vh * g.follow, g.startY), g.endY) : g.startY;
      if (!frame) frame = requestAnimationFrame(step);
    };

    const measure = () => {
      const vw = document.documentElement.clientWidth;
      g.wide = vw >= WIDE;
      g.vh = window.innerHeight;
      g.heroH = hero.offsetHeight;

      const w = ship.offsetWidth;
      // offsetLeft no incluye el transform: es la posición inicial del barco.
      if (g.wide) {
        g.x = Math.round((vw - CONTENT_MAX) / 4);
        g.travel = g.x - BOW_X * w - ship.offsetLeft;
      } else {
        g.travel = NARROW_MARGIN - ship.offsetLeft;
      }

      g.startY = ship.getBoundingClientRect().top + window.scrollY + BOW_Y * ship.offsetHeight;
      const seabedRect = seabed.getBoundingClientRect();
      // Las puntas del ancla quedan un poco enterradas en la arena.
      g.endY = seabedRect.top + window.scrollY + seabedRect.height * SAND_TOP - 28;

      // Ajusta dónde va el ancla en pantalla para que toque fondo justo antes del
      // final del scroll. Sin tope en FOLLOW: en pantallas muy altas (o con el
      // navegador alejado) hace falta bajarla más, o se queda en 97–98 m.
      const maxScroll = document.documentElement.scrollHeight - g.vh;
      g.follow = Math.min(1, Math.max(0.1, (g.endY - maxScroll) / g.vh + 0.02));

      layer.style.display = g.wide ? "" : "none";
      rays.style.top = `${g.heroH}px`;

      if (!initialized) {
        initialized = true;
        y = g.startY;
      }
      update();
    };

    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(document.body);

    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Todo va detrás del contenido (z-0, <main> es z-[1]): la cadena sale de
  // debajo del agua del hero y las puntas del ancla quedan tras la arena.
  return (
    <div aria-hidden className="pointer-events-none">
      <div ref={raysRef} className="underwater-rays absolute inset-x-0 z-0 h-[600px]" />

      <div ref={layerRef} className="absolute left-0 top-0 z-0" style={{ display: "none" }}>
        <div ref={chainRef} className="anchor-chain absolute left-0 top-0" />
        <div ref={anchorRef} className="anchor absolute left-0 top-0">
          <div className="anchor-body">
            <span className="anchor-bubble" />
            <span className="anchor-bubble [animation-delay:0.4s]" />
            <span className="anchor-bubble [animation-delay:0.8s]" />
            <svg viewBox="0 0 24 28" className="anchor-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="12" cy="3.2" r="2.2" />
              <path d="M12 5.4 V25 M7 9.5 H17 M3 16.5 Q4 25 12 25 Q20 25 21 16.5" />
              <path d="M1.2 18.6 L3 15.6 L5.2 18" />
              <path d="M22.8 18.6 L21 15.6 L18.8 18" />
            </svg>
            <span className="anchor-sand" />
            {/* Vacío en el HTML del servidor: renderAnchor lo llena. Si no, "0 m"
                aparece junto al encabezado en el texto que leen buscadores y lectores. */}
            <span ref={depthRef} className="anchor-depth" />
          </div>
        </div>
      </div>
    </div>
  );
}
