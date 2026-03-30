export const RARITIES = {
  common: {
    label: 'Common',
    color: '#9CA3AF',
    bgColor: '#374151',
    borderClass: 'border-gray-400',
    weight: 54,
    sellValue: 1,
  },
  uncommon: {
    label: 'Uncommon',
    color: '#22C55E',
    bgColor: '#14532d',
    borderClass: 'border-green-500',
    weight: 30,
    sellValue: 2,
  },
  rare: {
    label: 'Rare',
    color: '#3B82F6',
    bgColor: '#1e3a5f',
    borderClass: 'border-blue-500',
    weight: 10,
    sellValue: 5,
  },
  epic: {
    label: 'Epic',
    color: '#A855F7',
    bgColor: '#3b1764',
    borderClass: 'border-purple-500',
    weight: 5,
    sellValue: 10,
  },
  legendary: {
    label: 'Legendary',
    color: '#EAB308',
    bgColor: '#422006',
    borderClass: 'border-yellow-500',
    weight: 1,
    sellValue: 20,
  },
};

export function getRarityInfo(rarity) {
  return RARITIES[rarity] || RARITIES.common;
}
