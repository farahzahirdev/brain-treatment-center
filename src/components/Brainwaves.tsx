import { eegPath } from "@/lib/wave";

const WIDTH = 1440;
const HEIGHT = 240;

/** Stacked brainwave traces in the logo's blue-to-cyan gradient. Decorative. */
export default function Brainwaves({
  id,
  lines = 6,
  className = "",
}: {
  id: string;
  lines?: number;
  className?: string;
}) {
  return (
    <svg
      className={`brainwaves ${className}`.trim()}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={WIDTH} y2="0">
          <stop offset="0" stopColor="#0f69a6" />
          <stop offset="0.55" stopColor="#0a9fca" />
          <stop offset="1" stopColor="#00d8ee" />
        </linearGradient>
      </defs>
      {Array.from({ length: lines }, (_, i) => (
        <path
          key={i}
          d={eegPath(WIDTH, 45 + (i * (HEIGHT - 90)) / Math.max(lines - 1, 1), 34, i)}
          stroke={`url(#${id})`}
        />
      ))}
    </svg>
  );
}
