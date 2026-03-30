import { PULL_COST, MULTI_PULL_COUNT, RARITY_ORDER, EVOLVE_STAGE_2_COST, EVOLVE_STAGE_3_COST } from '../data/constants';
import { RARITIES } from '../data/rarities';
import { POKEMON_BY_ID } from '../data/pokemon';
import { executePull } from './useGacha';

export function useCollection(userData, updateUserData) {
  if (!userData) {
    return {
      coins: 0,
      collection: {},
      totalPulls: 0,
      canPull: false,
      canMultiPull: false,
      doPull: () => [],
      doMultiPull: () => [],
      sellPokemon: () => {},
      evolvePokemon: () => {},
    };
  }

  const { coins, collection, totalPulls } = userData;
  const canPull = coins >= PULL_COST;
  const canMultiPull = coins >= PULL_COST * MULTI_PULL_COUNT;

  function processPullResults(results) {
    updateUserData(prev => {
      const newCollection = { ...prev.collection };
      const cost = results.length * PULL_COST;

      results.forEach(result => {
        const key = result.pokemonId;
        if (newCollection[key]) {
          newCollection[key] = {
            ...newCollection[key],
            count: newCollection[key].count + 1,
            // Mark shiny if this pull was shiny (once shiny, always shiny)
            shiny: newCollection[key].shiny || result.isShiny,
          };
        } else {
          newCollection[key] = {
            count: 1,
            firstPulled: Date.now(),
            evolved: false,
            evolvedRarity: null,
            shiny: result.isShiny || false,
          };
        }
      });

      return {
        ...prev,
        coins: prev.coins - cost,
        collection: newCollection,
        totalPulls: prev.totalPulls + results.length,
      };
    });
  }

  function doPull(gen = null) {
    if (!canPull) return [];
    const results = executePull(1, gen);
    const resultsWithNew = results.map(r => ({
      ...r,
      isNew: !collection[r.pokemonId],
    }));
    processPullResults(results);
    return resultsWithNew;
  }

  function doMultiPull(gen = null) {
    if (!canMultiPull) return [];
    const results = executePull(MULTI_PULL_COUNT, gen);
    const seen = new Set(Object.keys(collection).map(Number));
    const resultsWithNew = results.map(r => {
      const isNew = !seen.has(r.pokemonId);
      seen.add(r.pokemonId);
      return { ...r, isNew };
    });
    processPullResults(results);
    return resultsWithNew;
  }

  function sellPokemon(pokemonId, quantity = 1) {
    const entry = collection[pokemonId];
    if (!entry || entry.count <= quantity) return false;

    const pokemon = POKEMON_BY_ID[pokemonId];
    const effectiveRarity = entry.evolved && entry.evolvedRarity ? entry.evolvedRarity : pokemon.rarity;
    const value = RARITIES[effectiveRarity].sellValue * quantity;

    updateUserData(prev => {
      const newCollection = { ...prev.collection };
      newCollection[pokemonId] = {
        ...newCollection[pokemonId],
        count: newCollection[pokemonId].count - quantity,
      };
      return {
        ...prev,
        coins: prev.coins + value,
        collection: newCollection,
      };
    });
    return true;
  }

  function evolvePokemon(pokemonId) {
    const pokemon = POKEMON_BY_ID[pokemonId];
    if (!pokemon || !pokemon.evolvesTo) return { success: false, error: 'Cannot evolve' };

    const target = POKEMON_BY_ID[pokemon.evolvesTo];
    if (!target) return { success: false, error: 'Evolution target not found' };

    const requiredBurns = target.stage === 2 ? EVOLVE_STAGE_2_COST : EVOLVE_STAGE_3_COST;
    const entry = collection[pokemonId];
    if (!entry || entry.count < requiredBurns + 1) {
      return { success: false, error: `Need ${requiredBurns + 1} copies (have ${entry?.count || 0})` };
    }

    const currentRarityIdx = RARITY_ORDER.indexOf(target.rarity);
    const promotedRarity = RARITY_ORDER[Math.min(currentRarityIdx + 1, RARITY_ORDER.length - 1)];

    updateUserData(prev => {
      const newCollection = { ...prev.collection };

      newCollection[pokemonId] = {
        ...newCollection[pokemonId],
        count: newCollection[pokemonId].count - requiredBurns,
      };

      const targetKey = target.id;
      if (newCollection[targetKey]) {
        newCollection[targetKey] = {
          ...newCollection[targetKey],
          count: newCollection[targetKey].count + 1,
          evolved: true,
          evolvedRarity: promotedRarity,
        };
      } else {
        newCollection[targetKey] = {
          count: 1,
          firstPulled: Date.now(),
          evolved: true,
          evolvedRarity: promotedRarity,
        };
      }

      return { ...prev, collection: newCollection };
    });

    return { success: true, evolvedTo: target };
  }

  function getEffectiveRarity(pokemonId) {
    const entry = collection[pokemonId];
    const pokemon = POKEMON_BY_ID[pokemonId];
    if (entry?.evolved && entry.evolvedRarity) return entry.evolvedRarity;
    return pokemon?.rarity || 'common';
  }

  function addCoins(amount) {
    updateUserData(prev => ({ ...prev, coins: prev.coins + amount }));
  }

  return {
    coins,
    collection,
    totalPulls,
    canPull,
    canMultiPull,
    doPull,
    doMultiPull,
    sellPokemon,
    evolvePokemon,
    getEffectiveRarity,
    addCoins,
  };
}
