/**
 * Fondo marino al final de Arsenal: arena, corales, algas, conchas, joyas y un
 * cofre del tesoro. Aquí aterriza el ancla (AnchorDescent.tsx).
 *
 * La arena es plana en el 12% izquierdo a la altura SAND_TOP, para que el ancla
 * siempre caiga sobre una superficie conocida sin importar el ancho de pantalla.
 */
export const SAND_TOP = 100 / 180;

function Coral({ className = "", color = "#b8697d" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 70" className={className} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round">
      <path d="M30 70 V38 M30 50 L16 34 V20 M16 34 L8 28 M30 44 L44 30 V14 M44 30 L52 22 M30 38 L26 18 M44 14 L40 6 M16 20 L20 10" />
    </svg>
  );
}

function Seaweed({ className = "", delay = "0s" }: { className?: string; delay?: string }) {
  return (
    <svg viewBox="0 0 30 90" className={`origin-bottom animate-sway ${className}`} style={{ animationDelay: delay }}>
      <path d="M15 90 C5 70 25 60 13 42 C3 28 22 18 14 0" fill="none" stroke="#2f6f5e" strokeWidth="5" strokeLinecap="round" />
      <path d="M17 90 C26 74 10 64 20 50" fill="none" stroke="#3d8a72" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Gem({ className = "", color, delay = "0s" }: { className?: string; color: string; delay?: string }) {
  return (
    <svg viewBox="0 0 16 14" className={`animate-twinkle ${className}`} style={{ animationDelay: delay }}>
      <path d="M3 1 H13 L16 5 L8 14 L0 5 Z" fill={color} />
      <path d="M3 1 L5 5 L8 1 L11 5 L13 1 M0 5 H16 M5 5 L8 14 L11 5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.7" fill="none" />
    </svg>
  );
}

function Chest({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className}>
      <defs>
        <radialGradient id="chest-glow">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="40" rx="58" ry="34" fill="url(#chest-glow)" />
      {/* Tapa abierta */}
      <path d="M22 38 L30 10 Q60 0 90 10 L98 38 Z" fill="#5a3a1f" stroke="#3b2412" strokeWidth="1.5" />
      <path d="M30 10 Q60 0 90 10" stroke="#e0b354" strokeWidth="3" fill="none" />
      <path d="M58 4 V36" stroke="#e0b354" strokeWidth="3" />
      {/* Monedas y joyas */}
      <ellipse cx="60" cy="42" rx="36" ry="8" fill="#e0b354" />
      <g fill="#f3cf6e" stroke="#b8923e" strokeWidth="0.8">
        <circle cx="44" cy="38" r="4" />
        <circle cx="54" cy="35" r="4" />
        <circle cx="66" cy="36" r="4" />
        <circle cx="76" cy="39" r="4" />
        <circle cx="60" cy="40" r="4" />
      </g>
      <path d="M48 33 h6 l2 3 l-5 5 l-5 -5 z" fill="#e05a6d" />
      <path d="M70 31 h6 l2 3 l-5 5 l-5 -5 z" fill="#4fb3a5" />
      {/* Cuerpo */}
      <rect x="22" y="44" width="76" height="40" rx="3" fill="#6b4423" stroke="#3b2412" strokeWidth="1.5" />
      <path d="M22 56 H98 M22 72 H98" stroke="#4a2e17" strokeWidth="1.5" />
      <rect x="34" y="44" width="5" height="40" fill="#e0b354" />
      <rect x="81" y="44" width="5" height="40" fill="#e0b354" />
      <rect x="53" y="52" width="14" height="14" rx="2" fill="#e0b354" />
      <circle cx="60" cy="58" r="2" fill="#3b2412" />
      <rect x="59" y="59" width="2" height="4" fill="#3b2412" />
    </svg>
  );
}

function Starfish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={className}>
      <path
        d="M15 2 L18.5 11 L28 11.5 L20.5 17.5 L23.5 27 L15 21.5 L6.5 27 L9.5 17.5 L2 11.5 L11.5 11 Z"
        fill="#c98656"
        stroke="#a86a40"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Shell({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 18" className={className}>
      <path d="M12 17 L2 9 Q12 -4 22 9 Z" fill="#d6c3a5" />
      <path d="M12 17 L6 5 M12 17 L12 2 M12 17 L18 5" stroke="#a8916f" strokeWidth="1" />
    </svg>
  );
}

export default function Seabed() {
  return (
    <div id="fondo-marino" aria-hidden className="pointer-events-none relative h-[130px] w-full overflow-hidden md:h-[180px]">
      {/* Burbujas que salen del cofre */}
      <span className="seabed-bubble left-[71%] md:left-[80%]" />
      <span className="seabed-bubble left-[72.5%] [animation-delay:1.2s] md:left-[81.5%]" />
      <span className="seabed-bubble left-[70%] [animation-delay:2.3s] md:left-[79%]" />

      {/* Objetos detrás de la duna principal */}
      <Seaweed className="absolute bottom-[38%] left-[26%] h-16 md:h-24" />
      <Seaweed className="absolute bottom-[40%] left-[54%] hidden h-20 md:block md:h-28" delay="1.4s" />
      <Coral className="absolute bottom-[36%] left-[15%] h-12 md:h-24" />
      <Coral className="absolute bottom-[38%] right-[3%] h-14 md:h-28" color="#a85b8c" />
      <Seaweed className="absolute bottom-[40%] left-[68%] h-14 md:h-20" delay="0.7s" />

      {/* Arena */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sand" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3b5566" />
            <stop offset="0.5" stopColor="#1f3547" />
            <stop offset="1" stopColor="#00172f" />
          </linearGradient>
        </defs>
        <path
          d="M0 112 C150 90 260 96 380 102 C520 110 640 86 760 90 C860 94 940 104 1000 98 L1000 180 L0 180 Z"
          fill="#2a4456"
          opacity="0.5"
        />
        <path
          d="M0 100 L120 100 C210 100 250 84 340 88 C440 92 480 112 590 106 C700 100 760 84 860 88 C930 91 970 98 1000 96 L1000 180 L0 180 Z"
          fill="url(#sand)"
        />
      </svg>

      {/* Objetos sobre la arena */}
      <Starfish className="absolute bottom-[34%] left-[40%] h-5 md:h-8" />
      <Shell className="absolute bottom-[36%] left-[60%] hidden h-3 md:block md:h-5" />
      <Shell className="absolute bottom-[38%] left-[33%] h-3 md:h-4" />
      <Gem className="absolute bottom-[38%] left-[56%] h-3 md:left-[71%] md:h-4" color="#e05a6d" />
      <Gem className="absolute bottom-[36%] left-[88%] h-3 md:h-4" color="#4fb3a5" delay="1s" />
      <Gem className="absolute bottom-[40%] left-[74%] hidden h-3 md:block" color="#7c8cf0" delay="2s" />
      <Chest className="absolute bottom-[30%] left-[62%] h-14 md:left-[75%] md:h-24" />
    </div>
  );
}
