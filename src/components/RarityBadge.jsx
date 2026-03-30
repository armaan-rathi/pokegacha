import { getRarityInfo } from '../data/rarities';

export default function RarityBadge({ rarity }) {
  const info = getRarityInfo(rarity);

  return (
    <span
      className="text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider"
      style={{ color: info.color, border: `1px solid ${info.color}`, backgroundColor: `${info.color}15` }}
    >
      {info.label}
    </span>
  );
}
