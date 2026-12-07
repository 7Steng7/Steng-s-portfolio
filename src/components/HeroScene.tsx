import type { Content } from "@/data/profile";
import ShipCannon from "./ShipCannon";
import Waves from "./Waves";

// Posiciones fijas para que el render del servidor y el cliente coincidan.
const stars = [
  [6, 12, 1.2], [14, 30, 0.8], [22, 8, 1], [31, 22, 0.7], [38, 5, 1.1], [47, 18, 0.8],
  [55, 9, 1.3], [61, 27, 0.7], [68, 14, 0.9], [76, 6, 1.1], [83, 24, 0.8], [91, 11, 1.2],
  [96, 32, 0.7], [10, 44, 0.8], [27, 38, 1], [44, 34, 0.7], [72, 38, 0.9], [88, 42, 0.8],
] as const;

/**
 * Escena del hero, por capas (de atrás hacia adelante):
 *   cielo → estrellas → luna → olas lejanas → barco → olas cercanas
 * Cada capa se desplaza a distinta velocidad con el scroll (--hero-p, ver
 * AnchorDescent.tsx) y el barco navega de derecha a izquierda. Al hacer clic en
 * el barco se dispara el cañón (ShipCannon.tsx).
 */
export default function HeroScene({ cannon }: { cannon: Content["ui"]["cannon"] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div aria-hidden>
        {/* Cielo */}
        <div className="absolute inset-0 bg-gradient-to-b from-abyss via-deepNavyBlue to-darkSeaGreen" />
        <div className="absolute inset-0 animate-lightning bg-softAqua opacity-0" />

        {/* Estrellas */}
        <div className="parallax-stars absolute inset-x-0 top-0 h-1/2">
          <svg
            className="h-full w-full [mask-image:linear-gradient(to_right,transparent_45%,black_70%)]"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 100 50"
          >
            {stars.map(([x, y, r], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={r * 0.18}
                fill="white"
                className="animate-twinkle"
                style={{ animationDelay: `${(i % 6) * 0.7}s` }}
              />
            ))}
          </svg>
        </div>

        {/* Luna. En móvil va a una distancia fija (en rem, crece con el texto),
            justo debajo del header y por encima del nombre: con un porcentaje
            del alto del hero quedaba en la línea del nombre, y con texto grande
            el nombre la tapaba. */}
        <div className="parallax-moon absolute right-6 top-[4.75rem] md:right-[30%] md:top-[14%]">
          <div className="h-12 w-12 rounded-full bg-slate-100 shadow-[0_0_50px_16px_rgba(203,213,225,0.25)] md:h-24 md:w-24 md:shadow-[0_0_60px_20px_rgba(203,213,225,0.25)]" />
        </div>
      </div>

      {/* Mar (z-10 para que el barco reciba clics por encima del contenido) */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-[170px] md:h-[250px]">
        <div aria-hidden className="parallax-back absolute inset-x-0 bottom-[56px] md:bottom-[84px]">
          <Waves id="sea-back" variant="back" className="h-[60px] md:h-[90px]" />
        </div>

        <div data-ship-travel className="ship-travel absolute bottom-[16px] right-2 w-[170px] sm:w-[220px] md:bottom-[20px] md:right-[6%] md:w-[380px]">
          <div className="animate-drift">
            <div className="origin-bottom animate-sail">
              <ShipCannon text={cannon} />
            </div>
          </div>
        </div>

        <Waves id="sea-front" className="pointer-events-none absolute bottom-0 h-[50px] md:h-[80px]" />
      </div>
    </div>
  );
}
