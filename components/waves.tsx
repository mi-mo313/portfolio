/** Two curves that join a coloured field to the page below it. */
export function Waves({ short = false }: { short?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={short ? "waves waves-short" : "waves"}
    >
      <path className="wave-back" d="M0,90 C300,190 640,20 960,90 C1200,142 1340,120 1440,84 V200 H0 Z" />
      <path className="wave-front" d="M0,150 C340,70 700,210 1060,136 C1260,96 1370,120 1440,140 V220 H0 Z" />
    </svg>
  );
}
