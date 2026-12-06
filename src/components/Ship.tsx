/**
 * Galeón pirata original en SVG: casco negro, velas negras rasgadas y bordes
 * iluminados por la luna. Mira hacia la izquierda (su dirección de navegación).
 * El cañón de proa está en (24, 121) dentro del viewBox, por si se necesita
 * alinear efectos encima.
 */
export default function Ship({ className = "" }: { className?: string }) {
  const rim = "rgba(150,200,220,0.55)";
  return (
    <svg viewBox="0 0 240 170" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="ship-sail" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#263244" />
          <stop offset="1" stopColor="#0c131d" />
        </linearGradient>
        <linearGradient id="ship-hull" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a2433" />
          <stop offset="1" stopColor="#05090f" />
        </linearGradient>
        <radialGradient id="ship-glow">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Jarcia */}
      <g stroke="#05090f" strokeWidth="0.7" fill="none" opacity="0.9">
        <path d="M120 16 L40 114 M120 16 L214 100 M70 38 L4 95 M168 42 L216 100 M70 38 L120 16 M120 16 L168 42" />
      </g>

      {/* Bauprés */}
      <line x1="42" y1="114" x2="2" y2="94" stroke="#05090f" strokeWidth="3.2" strokeLinecap="round" />

      {/* Mástiles */}
      <g stroke="#05090f" strokeWidth="3.4" strokeLinecap="round">
        <line x1="70" y1="38" x2="70" y2="118" />
        <line x1="120" y1="14" x2="120" y2="118" />
        <line x1="168" y1="42" x2="168" y2="104" />
      </g>
      <path d="M113 50 h14 v4 h-14z" fill="#05090f" />

      {/* Velas negras rasgadas (evenodd abre agujeros en algunas) */}
      <g fill="url(#ship-sail)" stroke={rim} strokeWidth="0.6" strokeLinejoin="round" fillRule="evenodd">
        {/* Foque */}
        <path d="M68 44 L6 95 L28 99 L34 95 L44 102 Z" opacity="0.9" />
        {/* Trinquete */}
        <path d="M58 46 Q70 49 82 46 L80 60 L76 57 L71 62 L65 57 L60 60 Z" />
        <path d="M54 64 Q70 69 86 64 L84 86 L78 82 L72 88 L65 83 L58 87 L56 84 Z M67 72 l3 -1 l2 3 l-3 2 z" />
        <path d="M52 90 Q70 94 88 90 L86 108 L80 104 L73 110 L66 105 L59 109 L54 106 Z" />
        {/* Mayor */}
        <path d="M104 26 Q120 30 136 26 L134 44 L129 41 L125 46 L119 42 L113 46 L108 42 L106 44 Z" />
        <path d="M98 58 Q120 64 142 58 L139 82 L133 78 L128 85 L121 80 L114 86 L108 80 L101 83 Z M124 66 l4 -2 l3 4 l-4 3 z M106 70 l2 -2 l2 2 l-2 2 z" />
        <path d="M94 88 Q120 94 146 88 L143 110 L136 105 L129 112 L120 106 L112 112 L104 106 L97 109 Z" />
        {/* Mesana */}
        <path d="M158 52 Q168 55 178 52 L176 68 L171 65 L166 69 L160 66 Z" />
        <path d="M169 72 L200 98 L190 97 L186 101 L178 98 L170 100 Z" />
      </g>

      {/* Calavera tenue en la vela mayor */}
      <g opacity="0.5">
        <circle cx="120" cy="96" r="4.5" fill="#94a3b8" />
        <path d="M112 102 L128 106 M128 102 L112 106" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="118.3" cy="95.5" r="1.1" fill="#0c131d" />
        <circle cx="121.7" cy="95.5" r="1.1" fill="#0c131d" />
      </g>

      {/* Bandera ondeando hacia atrás (el viento viene de la derecha) */}
      <path d="M120 6 L100 5 L104 10 L99 15 L120 15 Z" fill="#05090f" stroke={rim} strokeWidth="0.5" />
      <circle cx="111" cy="10" r="2" fill="#e2e8f0" />

      {/* Casco */}
      <path
        d="M26 112 L60 118 L176 118 L188 102 L214 98 L219 108 L209 150 Q130 163 50 148 Z"
        fill="url(#ship-hull)"
        stroke={rim}
        strokeWidth="0.6"
      />
      {/* Mascarón y cañón de proa */}
      <path d="M26 112 L18 108 L22 116 Z" fill="#1a2433" />
      <rect x="24" y="119" width="12" height="4" rx="1.5" fill="#05090f" />

      {/* Molduras doradas */}
      <path d="M40 126 Q130 132 210 124" stroke="#b8923e" strokeWidth="1.2" fill="none" />
      <path d="M48 140 Q130 148 206 138" stroke="#b8923e" strokeWidth="0.8" fill="none" opacity="0.7" />

      {/* Portas de cañón */}
      <g fill="#05090f" stroke="#b8923e" strokeWidth="0.6">
        {[64, 80, 96, 112, 128, 144, 160, 176].map((x) => (
          <rect key={x} x={x} y="130" width="6" height="5" rx="0.5" />
        ))}
      </g>

      {/* Popa con ventanas encendidas y faroles */}
      <g fill="#ffd27a">
        <rect x="194" y="106" width="4" height="5" opacity="0.85" />
        <rect x="201" y="105" width="4" height="5" opacity="0.85" />
        <rect x="208" y="104" width="4" height="5" opacity="0.85" />
      </g>
      <circle cx="216" cy="94" r="10" fill="url(#ship-glow)" />
      <circle cx="216" cy="94" r="2.4" fill="#ffd27a" />
      <circle cx="186" cy="98" r="7" fill="url(#ship-glow)" />
      <circle cx="186" cy="98" r="1.8" fill="#ffd27a" />
    </svg>
  );
}
