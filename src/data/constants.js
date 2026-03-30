export const PULL_COST = 10;
export const MULTI_PULL_COUNT = 10;
export const STARTING_COINS = 1000;
export const EVOLVE_STAGE_2_COST = 3;
export const EVOLVE_STAGE_3_COST = 7;
export const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

export const SPRITE_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export function getSpriteUrl(pokemonId, shiny = false) {
  if (shiny) return `${SPRITE_BASE_URL}/shiny/${pokemonId}.png`;
  return `${SPRITE_BASE_URL}/${pokemonId}.png`;
}

export function getArtworkUrl(pokemonId) {
  return `${SPRITE_BASE_URL}/other/official-artwork/${pokemonId}.png`;
}

export const SHINY_ODDS = 4096;
