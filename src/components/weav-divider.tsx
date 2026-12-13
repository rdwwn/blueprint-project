/**
 * The structural break between the hero and the directory: one repeating
 * geometric line — a continuous rule with rising structural ticks above it and
 * a fainter baseline below. Purely decorative, so it is hidden from AT.
 */
export function WeavDivider() {
  return (
    <div aria-hidden className="relative w-full overflow-hidden py-8">
      <svg
        width="100%"
        height="64"
        className="block text-ink/15"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="weav-line"
            width="56"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 40h56" stroke="currentColor" strokeWidth="1" />
            <path
              d="M14 40V18M28 40V8M42 40V18"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.75"
            />
            <path
              d="M0 52h56"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.4"
            />
            <path d="M28 3v5" stroke="#2563eb" strokeWidth="3" />
          </pattern>
        </defs>
        <rect width="100%" height="64" fill="url(#weav-line)" />
      </svg>

      {/* Fade the ends into the paper so the band never starts on a hard edge. */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f7f5f0] to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#f7f5f0] to-transparent" />
    </div>
  );
}
