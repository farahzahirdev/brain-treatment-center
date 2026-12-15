/** Deterministic EEG-style trace as an SVG path. `seed` shifts phase, so stacked lines stay related but distinct. */
export function eegPath(width: number, base: number, amp: number, seed: number): string {
  const points: string[] = [];
  for (let x = 0; x <= width; x += 6) {
    const t = x / width;
    const envelope = 0.35 + 0.65 * Math.abs(Math.sin(t * Math.PI * 2.5 + seed * 0.35));
    const y =
      base +
      amp *
        envelope *
        (0.6 * Math.sin(t * 46 + seed * 0.5) +
          0.28 * Math.sin(t * 113 + seed * 1.3) +
          0.12 * Math.sin(t * 211 + seed * 2.1));
    points.push(`${x},${y.toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}
