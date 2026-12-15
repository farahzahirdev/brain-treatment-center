import { LeafIcon, ShieldIcon, StarIcon, WaveIcon } from "@/components/Icons";
import { TRUST_ITEMS } from "@/lib/constants";

const ICONS = { shield: ShieldIcon, leaf: LeafIcon, wave: WaveIcon, star: StarIcon } as const;

export default function TrustBar() {
  return (
    <section className="trust" aria-label="Why patients trust us">
      <ul className="wrap trust-list">
        {TRUST_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title}>
              <Icon className="trust-icon" />
              <div>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
