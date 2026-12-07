"use client";

import { useRef, useState } from "react";
import Ship from "./Ship";
import { getAudio, playCannon } from "@/lib/sound";
import type { Content } from "@/data/profile";

/**
 * Easter egg: al hacer clic en el barco dispara el cañón de proa
 * (fogonazo, humo, bala, salpicadura, retroceso y sonido).
 */
export default function ShipCannon({ text }: { text: Content["ui"]["cannon"] }) {
  const [shot, setShot] = useState(0);
  const [found, setFound] = useState(false);
  const reloading = useRef(false);
  const shots = useRef(0);

  const fire = () => {
    if (reloading.current) return;
    reloading.current = true;
    setTimeout(() => (reloading.current = false), 700);

    shots.current += 1;
    setShot(shots.current);
    if (shots.current === 3) {
      setFound(true);
      setTimeout(() => setFound(false), 3500);
    }

    try {
      const audio = getAudio(true);
      if (audio) {
        void audio.resume();
        playCannon(audio);
      }
    } catch {
      // Sin audio disponible: el efecto visual basta.
    }
  };

  return (
    <button
      type="button"
      onClick={fire}
      aria-label={text.label}
      title={text.hint}
      className="pointer-events-auto relative block w-full cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <span key={`hull-${shot}`} className={`block ${shot ? "cannon-recoil" : ""}`}>
        <Ship className="w-full drop-shadow-[0_0_22px_rgba(102,170,187,0.3)]" />
      </span>

      {shot > 0 && (
        <span key={`fx-${shot}`} aria-hidden>
          {/* Fogonazo y humo, en las coordenadas del SVG del barco */}
          <svg viewBox="0 0 240 170" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <circle cx="20" cy="121" r="9" fill="#ffd27a" className="cannon-flash" />
            <circle cx="16" cy="120" r="6" fill="#cbd5e1" className="cannon-smoke" />
            <circle cx="10" cy="117" r="5" fill="#cbd5e1" className="cannon-smoke [animation-delay:80ms]" />
            <circle cx="14" cy="124" r="4" fill="#cbd5e1" className="cannon-smoke [animation-delay:160ms]" />
          </svg>
          {/* Bala: el eje X avanza lineal y el eje Y hace la parábola */}
          <span className="cannon-ball-x pointer-events-none absolute left-[8%] top-[71%]">
            <span className="cannon-ball-y block h-2 w-2 rounded-full bg-slate-900 shadow-[0_0_0_1px_rgba(203,213,225,0.5)] md:h-2.5 md:w-2.5" />
          </span>
          <span className="cannon-splash pointer-events-none absolute left-[8%] top-[71%] h-6 w-6 rounded-full border-2 border-slate-200/80" />
        </span>
      )}

      {found && (
        <span
          role="status"
          className="absolute -top-8 right-0 whitespace-nowrap rounded-full bg-gold px-3 py-1 font-pirate text-sm text-abyss shadow-lg md:-top-6 md:text-base"
        >
          {text.found}
        </span>
      )}
    </button>
  );
}
