import { RARITIES } from '../data/rarities';
import { POKEMON_BY_RARITY, POKEMON_BY_GEN_RARITY } from '../data/pokemon';

function rollRarity() {
  const rand = Math.random() * 100;
  let cumulative = 0;
  for (const [key, rarity] of Object.entries(RARITIES)) {
    cumulative += rarity.weight;
    if (rand < cumulative) return key;
  }
  return 'common';
}

const SHINY_ODDS = 4096;

function pullOne(gen = null) {
  const rarity = rollRarity();

  // Pick from gen-specific pool or all Pokemon
  let candidates;
  if (gen && POKEMON_BY_GEN_RARITY[gen] && POKEMON_BY_GEN_RARITY[gen][rarity]) {
    candidates = POKEMON_BY_GEN_RARITY[gen][rarity];
  } else {
    candidates = POKEMON_BY_RARITY[rarity];
  }

  // Fallback if a rarity pool is empty for a gen (shouldn't happen but safety)
  if (!candidates || candidates.length === 0) {
    candidates = POKEMON_BY_RARITY[rarity];
  }

  const selected = candidates[Math.floor(Math.random() * candidates.length)];
  const isShiny = Math.floor(Math.random() * SHINY_ODDS) === 0;
  return {
    pokemonId: selected.id,
    rarity,
    isShiny,
    timestamp: Date.now(),
  };
}

export function executePull(count = 1, gen = null) {
  const results = [];
  for (let i = 0; i < count; i++) {
    results.push(pullOne(gen));
  }
  // Sort so rarer/shiny cards come last (more dramatic reveal)
  const rarityOrder = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };
  results.sort((a, b) => {
    if (a.isShiny !== b.isShiny) return a.isShiny ? 1 : -1;
    return rarityOrder[a.rarity] - rarityOrder[b.rarity];
  });
  return results;
}
