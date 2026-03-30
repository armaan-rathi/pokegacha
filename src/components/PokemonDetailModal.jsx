import { useState } from 'react';
import { POKEMON_BY_ID } from '../data/pokemon';
import { getRarityInfo, RARITIES } from '../data/rarities';
import { getSpriteUrl, EVOLVE_STAGE_2_COST, EVOLVE_STAGE_3_COST, RARITY_ORDER } from '../data/constants';
import TypeIcon from './TypeIcon';
import RarityBadge from './RarityBadge';

function EvolutionChain({ pokemon, collection }) {
  // Walk back to find the base
  let base = pokemon;
  while (base.evolvesFrom) {
    base = POKEMON_BY_ID[base.evolvesFrom];
  }

  // Walk forward to build chain
  const chain = [base];
  let current = base;
  while (current.evolvesTo) {
    // Handle Eevee branching - just show current line
    const next = POKEMON_BY_ID[current.evolvesTo];
    if (next) {
      chain.push(next);
      current = next;
    } else break;
  }

  if (chain.length <= 1) return null;

  return (
    <div className="flex items-center gap-2 justify-center">
      {chain.map((p, i) => {
        const owned = !!collection[p.id];
        return (
          <div key={p.id} className="flex items-center gap-2">
            {i > 0 && <span className="text-slate-500 text-lg">→</span>}
            <div className={`flex flex-col items-center gap-1 ${!owned ? 'opacity-40' : ''}`}>
              <img
                src={getSpriteUrl(p.id)}
                alt={p.name}
                className="w-12 h-12"
                style={{ imageRendering: 'pixelated', filter: owned ? 'none' : 'grayscale(1)' }}
              />
              <span className="text-[10px] text-slate-400">{p.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function PokemonDetailModal({ pokemonId, collection, onSell, onEvolve, onClose }) {
  const [sellQty, setSellQty] = useState(1);
  const [evolveResult, setEvolveResult] = useState(null);

  const pokemon = POKEMON_BY_ID[pokemonId];
  if (!pokemon) return null;

  const entry = collection[pokemonId];
  const count = entry?.count || 0;
  const effectiveRarity = entry?.evolved && entry?.evolvedRarity ? entry.evolvedRarity : pokemon.rarity;
  const rarityInfo = getRarityInfo(effectiveRarity);
  const sellValue = rarityInfo.sellValue;

  // Evolution info
  const canEvolve = pokemon.evolvesTo !== null;
  const target = canEvolve ? POKEMON_BY_ID[pokemon.evolvesTo] : null;
  const evolveCost = target ? (target.stage === 2 ? EVOLVE_STAGE_2_COST : EVOLVE_STAGE_3_COST) : 0;
  const hasEnoughToEvolve = count >= evolveCost + 1;

  // For Eevee special case - show all evolutions
  const eeveeEvolutions = pokemon.id === 133
    ? [134, 135, 136].map(id => POKEMON_BY_ID[id])
    : null;

  function handleSell() {
    onSell(pokemonId, sellQty);
    if (count - sellQty <= 0) onClose();
  }

  function handleEvolve() {
    const result = onEvolve(pokemonId);
    if (result.success) {
      setEvolveResult(result.evolvedTo);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-slate-800 rounded-2xl border-2 p-6 max-w-md w-full mx-4 relative"
        style={{ borderColor: rarityInfo.color, boxShadow: `0 0 30px ${rarityInfo.color}30` }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
        >
          ✕
        </button>

        {/* Evolution success message */}
        {evolveResult && (
          <div className="absolute inset-0 bg-slate-800/95 rounded-2xl flex flex-col items-center justify-center gap-4 z-10 fade-in-up">
            <h3 className="text-xl font-bold text-green-400">Evolution Successful!</h3>
            <img
              src={getSpriteUrl(evolveResult.id)}
              alt={evolveResult.name}
              className="w-32 h-32"
              style={{ imageRendering: 'pixelated' }}
            />
            <p className="text-white font-bold text-lg">{evolveResult.name}</p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-white font-bold transition-colors"
            >
              Nice!
            </button>
          </div>
        )}

        {/* Pokemon sprite */}
        <div className="flex justify-center mb-4">
          <img
            src={getSpriteUrl(pokemonId)}
            alt={pokemon.name}
            className="w-32 h-32 drop-shadow-lg"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* Name + info */}
        <div className="text-center mb-4">
          <h3 className="text-2xl font-black text-white mb-1">
            {pokemon.name}
            <span className="text-sm text-slate-400 font-normal ml-2">#{String(pokemon.id).padStart(3, '0')}</span>
          </h3>
          <div className="flex gap-1.5 justify-center mb-2">
            {pokemon.types.map(t => <TypeIcon key={t} type={t} size="md" variant="full" />)}
          </div>
          <RarityBadge rarity={effectiveRarity} />
          <p className="text-slate-400 text-sm mt-2">
            Owned: <span className="text-white font-bold">{count}</span>
          </p>
        </div>

        {/* Evolution chain */}
        <div className="mb-4 p-3 bg-slate-900/50 rounded-lg">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-bold">Evolution</p>
          {pokemon.evolvesTo === null && pokemon.evolvesFrom === null && !eeveeEvolutions ? (
            <p className="text-sm text-slate-400">Does not evolve</p>
          ) : (
            <EvolutionChain pokemon={pokemon} collection={collection} />
          )}

          {/* Evolve button */}
          {canEvolve && !eeveeEvolutions && (
            <div className="mt-3 pt-3 border-t border-slate-700">
              <p className="text-xs text-slate-400 mb-2">
                Burn <span className="text-white font-bold">{evolveCost}</span> copies to evolve into{' '}
                <span className="text-white font-bold">{target?.name}</span>
                {' '}(keep 1 + burn {evolveCost})
              </p>
              <button
                onClick={handleEvolve}
                disabled={!hasEnoughToEvolve}
                className={`w-full py-2 rounded-lg font-bold text-sm transition-all duration-200 ${
                  hasEnoughToEvolve
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white shadow-lg shadow-green-500/25'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                {hasEnoughToEvolve
                  ? `Evolve to ${target?.name}`
                  : `Need ${evolveCost + 1} copies (have ${count})`}
              </button>
            </div>
          )}
        </div>

        {/* Sell section */}
        {count > 1 && (
          <div className="p-3 bg-slate-900/50 rounded-lg">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-bold">Sell Duplicates</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSellQty(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded bg-slate-700 hover:bg-slate-600 text-white font-bold transition-colors"
                >
                  -
                </button>
                <span className="text-white font-bold w-8 text-center">{sellQty}</span>
                <button
                  onClick={() => setSellQty(q => Math.min(count - 1, q + 1))}
                  className="w-8 h-8 rounded bg-slate-700 hover:bg-slate-600 text-white font-bold transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleSell}
                className="flex-1 py-2 rounded-lg bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white font-bold text-sm transition-all duration-200 shadow-lg shadow-yellow-500/25"
              >
                Sell for {sellValue * sellQty} ⦿
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {sellValue} ⦿ each • Must keep at least 1
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
