const voiceBars = [10, 22, 34, 18, 40, 28, 14, 30, 20, 9];

/** A lesson page, a voice message and an equation: the things I build, drawn flat. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 480 440" aria-hidden="true" className="hero-art">
      <path d="M84 900V210a156 156 0 01312 0v690z" fill="var(--highlight)" />
      <path
        d="M30 330c40-70 96-20 118-92s110-100 168-62 74-22 128-96"
        fill="none"
        stroke="var(--on-primary)"
        strokeWidth="2"
        strokeDasharray="3 10"
        strokeLinecap="round"
      />
      <g className="hero-note">
        <g transform="rotate(-6 236 236)">
          <rect x="122" y="112" width="228" height="248" rx="7" fill="var(--canvas)" />
          <path d="M122 156h228" stroke="var(--line)" strokeWidth="2" />
          <circle cx="144" cy="134" r="6" fill="var(--secondary)" />
          <circle cx="164" cy="134" r="6" fill="var(--primary)" />
          <path
            d="M150 330V186M150 330h172"
            fill="none"
            stroke="var(--muted)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M154 316c44-4 48-104 82-104s34 74 82 80"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="236" cy="212" r="8" fill="var(--secondary)" />
          <path d="M236 224v106" stroke="var(--secondary)" strokeWidth="2" strokeDasharray="4 6" />
        </g>
      </g>
      <g transform="rotate(4 350 140)">
        <path d="M268 88h160a7 7 0 017 7v66a7 7 0 01-7 7H306l-22 20v-20h-16a7 7 0 01-7-7V95a7 7 0 017-7z" fill="var(--peach)" />
        <circle cx="290" cy="128" r="14" fill="var(--primary)" />
        <path d="M286 121l10 7-10 7z" fill="var(--on-primary)" />
        {voiceBars.map((height, index) => (
          <rect
            key={index}
            x={316 + index * 11}
            y={128 - height / 2}
            width="5"
            height={height}
            rx="2.5"
            fill="var(--ink)"
          />
        ))}
      </g>
      <g transform="rotate(5 140 356)">
        <rect x="52" y="318" width="176" height="66" rx="7" fill="var(--surface)" />
        <text x="140" y="360" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--ink)">
          a² + b² = c²
        </text>
      </g>
      <path className="hero-spark" d="M64 150l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill="var(--highlight)" />
      <path className="hero-spark" d="M424 272l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="var(--on-primary)" />
    </svg>
  );
}
