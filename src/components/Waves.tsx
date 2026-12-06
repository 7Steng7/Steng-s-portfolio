type Props = {
  /** Id único para el <path> reutilizable (debe ser distinto en cada instancia). */
  id: string;
  /** Gira las olas para usarlas en el borde superior de una sección. */
  flip?: boolean;
  /** "back": olas lejanas y translúcidas; "front": olas cercanas y opacas. */
  variant?: "front" | "back";
  /** Debe incluir la altura (p. ej. h-[50px]) y la posición. */
  className?: string;
};

const palettes = {
  front: ["rgba(102,170,187,0.25)", "rgba(0,68,102,0.6)", "#003355", "#002144"],
  back: ["rgba(102,170,187,0.12)", "rgba(102,170,187,0.18)", "rgba(0,68,102,0.45)", "rgba(0,51,85,0.7)"],
};

/** Olas animadas en SVG. El movimiento se desactiva con prefers-reduced-motion. */
export default function Waves({ id, flip = false, variant = "front", className = "" }: Props) {
  const [c1, c2, c3, c4] = palettes[variant];
  return (
    <svg
      aria-hidden
      className={`block w-full ${flip ? "rotate-180" : ""} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 24 150 28"
      preserveAspectRatio="none"
    >
      <defs>
        <path id={id} d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z" />
      </defs>
      <g className="animate-moveForever1">
        <use href={`#${id}`} x="50" y="0" fill={c1} />
      </g>
      <g className="animate-moveForever2">
        <use href={`#${id}`} x="50" y="3" fill={c2} />
      </g>
      <g className="animate-moveForever3">
        <use href={`#${id}`} x="50" y="6" fill={c3} />
      </g>
      <g className="animate-moveForever4">
        <use href={`#${id}`} x="50" y="9" fill={c4} />
      </g>
    </svg>
  );
}
