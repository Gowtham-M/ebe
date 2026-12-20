/* Lightweight generative "architectural" artwork for the work cards —
   no external images, so it stays crisp and loads instantly. */

export default function CardArt({ variant = 0 }) {
  const id = `ca${variant}`;
  const art = [
    // 0 — stacked facade
    <g key="0">
      <rect width="400" height="300" fill={`url(#${id})`} />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect
          key={i}
          x={40 + i * 44}
          y={60 + (i % 3) * 18}
          width="30"
          height={200 - (i % 3) * 30}
          fill="rgba(0,0,0,0.18)"
          stroke="rgba(212,218,217,0.14)"
        />
      ))}
    </g>,
    // 1 — concentric rings (brand mark motif)
    <g key="1">
      <rect width="400" height="300" fill={`url(#${id})`} />
      {[150, 115, 80, 45].map((r, i) => (
        <circle
          key={i}
          cx="200"
          cy="150"
          r={r}
          fill="none"
          stroke="rgba(169,194,204,0.28)"
          strokeWidth={i === 1 ? 2 : 1}
        />
      ))}
    </g>,
    // 2 — perspective grid / masterplan
    <g key="2">
      <rect width="400" height="300" fill={`url(#${id})`} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={40 + i * 40}
          y1="40"
          x2={120 + i * 24}
          y2="260"
          stroke="rgba(212,218,217,0.12)"
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1="30"
          y1={60 + i * 36}
          x2="370"
          y2={60 + i * 36}
          stroke="rgba(212,218,217,0.08)"
        />
      ))}
    </g>,
    // 3 — tower silhouette
    <g key="3">
      <rect width="400" height="300" fill={`url(#${id})`} />
      {[
        [120, 120],
        [170, 70],
        [210, 150],
        [250, 40],
        [300, 110],
      ].map(([x, h], i) => (
        <rect
          key={i}
          x={x}
          y={300 - h}
          width="34"
          height={h}
          fill="rgba(0,0,0,0.22)"
          stroke="rgba(169,194,204,0.2)"
        />
      ))}
    </g>,
  ][variant % 4];

  return (
    <svg
      className="card__art"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b2124" />
          <stop offset="1" stopColor="#0d1012" />
        </linearGradient>
      </defs>
      {art}
    </svg>
  );
}
