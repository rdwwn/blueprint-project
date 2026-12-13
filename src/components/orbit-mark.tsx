import { cn } from "@/lib/utils";

/**
 * The reference's hero graphic: a circular, slowly rotating composition that
 * sits at the bottom edge of the hero. Ours is drawn from the compass mark and
 * the palette, in SVG, so it needs no Lottie runtime.
 */
export function OrbitMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("orbit", className)}
      aria-hidden="true"
      fill="none"
    >
      <g className="orbit__spin-a">
        <circle
          cx="200"
          cy="200"
          r="192"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeDasharray="2 16"
          strokeLinecap="round"
        />
      </g>

      <circle cx="200" cy="200" r="132" fill="#DEF2AC" />
      <path d="M200 44a156 156 0 0 1 0 312 132 132 0 0 0 0-312Z" fill="#FFDECB" />

      <g className="orbit__spin-b">
        <path
          d="M200 66a134 134 0 0 1 116 67"
          stroke="#D0E5F4"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <circle cx="200" cy="66" r="9" fill="#00A3E1" />
      </g>

      <g className="orbit__spin-c">
        <circle cx="200" cy="14" r="8" fill="currentColor" />
        <circle cx="200" cy="386" r="6" fill="currentColor" fillOpacity="0.4" />
        <circle cx="372" cy="200" r="5" fill="currentColor" fillOpacity="0.25" />
      </g>

      <g className="orbit__pulse">
        <path
          d="M200 128 217 183 272 200 217 217 200 272 183 217 128 200 183 183Z"
          fill="currentColor"
        />
        <circle cx="200" cy="200" r="9" fill="#00A3E1" />
      </g>
    </svg>
  );
}
