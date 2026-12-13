/**
 * The reference's headline device, copied: one letter of the sentence is
 * replaced by a shape that springs in, and the number in the sentence is
 * re-drawn as a rotated badge floating over the line. Both are pure CSS, so
 * the headline still reads if scripting fails.
 */
export function TitleDecoration() {
  return (
    <h1 className="t-display td">
      <span className="sr-only">Opportunity in 50 states</span>
      <span aria-hidden>
        <span className="td__word">
          <span className="td__letter">
            <span className="td__char">O</span>
            <span className="td__icon">
              <svg viewBox="0 0 100 100" fill="none" className="td__icon-spin">
                <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="9" />
                <path
                  d="M50 6v13M50 81v13M6 50h13M81 50h13"
                  stroke="currentColor"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <circle cx="50" cy="50" r="7" fill="#00A3E1" />
              </svg>
            </span>
          </span>
          pportunity
        </span>{" "}
        in{" "}
        <span className="td__num">
          <span className="td__num-ghost">50</span>
          <span className="td__num-float">50</span>
        </span>{" "}
        states
      </span>
    </h1>
  );
}
