import { useState } from 'react';
import { PULL_COST, MULTI_PULL_COUNT } from '../data/constants';
import { PACK_LIST } from '../data/packs';
import PullAnimation from '../components/PullAnimation';
import PokemonCard from '../components/PokemonCard';

function PackCard({ pack, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`relative cursor-pointer transition-all duration-300 group ${
        selected ? 'scale-105' : 'hover:scale-105 opacity-70 hover:opacity-100'
      }`}
    >
      <div
        className={`w-full h-48 rounded-2xl bg-gradient-to-br ${pack.gradient} border-2 ${
          selected ? 'border-white/60 ring-2 ring-white/30' : pack.borderColor
        } shadow-2xl ${pack.shadowColor} flex flex-col items-center justify-center gap-4 transition-all duration-300 ${
          selected ? '' : `group-hover:${pack.hoverShadow}`
        }`}
      >
        {/* Pokeball design on pack */}
        <div className="w-14 h-14 rounded-full border-2 border-white/30 relative overflow-hidden">
          <div className="h-1/2 bg-white/20" />
          <div className="h-1/2 bg-black/20" />
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/30 -translate-y-1/2" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white/30 bg-white/40 z-10" />
        </div>
        <div className="text-center">
          <p className="text-white/90 font-black text-sm tracking-wider">{pack.label}</p>
          <p className="text-white/60 text-[9px] tracking-widest uppercase">{pack.subtitle}</p>
        </div>
      </div>
      {/* Selection indicator */}
      {selected && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-lg shadow-white/50" />
      )}
      {/* Glow effect */}
      <div
        className={`absolute -inset-4 bg-gradient-to-r ${pack.glowFrom} ${pack.glowVia} ${pack.glowTo} rounded-3xl blur-xl transition-opacity duration-300 -z-10 ${
          selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
        }`}
      />
    </div>
  );
}

export default function PullPage({ collectionHook }) {
  const { coins, canPull, canMultiPull, doPull, doMultiPull } = collectionHook;
  const [selectedPack, setSelectedPack] = useState(PACK_LIST[0]);
  const [pullResults, setPullResults] = useState(null);
  const [lastResults, setLastResults] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  function handlePull(multi = false) {
    const gen = selectedPack.gen;
    const results = multi ? doMultiPull(gen) : doPull(gen);
    if (results.length > 0) {
      setPullResults(results);
      setIsAnimating(true);
    }
  }

  function handleAnimationComplete() {
    setLastResults(pullResults);
    setPullResults(null);
    setIsAnimating(false);
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Pull animation overlay */}
      {isAnimating && pullResults && (
        <PullAnimation results={pullResults} onComplete={handleAnimationComplete} />
      )}

      {/* Pack selection */}
      <div className="text-center">
        <h2 className="text-2xl font-black text-white mb-1">Choose Your Pack</h2>
        <p className="text-slate-400 text-sm mb-6">Select a generation to pull from</p>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 max-w-3xl mx-auto">
          {PACK_LIST.map(pack => (
            <PackCard
              key={pack.id}
              pack={pack}
              selected={selectedPack.id === pack.id}
              onClick={() => setSelectedPack(pack)}
            />
          ))}
        </div>

        <p className="text-slate-500 text-xs mt-4">
          {selectedPack.description}
        </p>
      </div>

      {/* Pull buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => handlePull(false)}
          disabled={!canPull}
          className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
            canPull
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white shadow-lg shadow-blue-500/25 hover:scale-105 active:scale-95'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span className="block">Pull ×1</span>
          <span className="text-sm opacity-75">{PULL_COST} ⦿</span>
        </button>

        <button
          onClick={() => handlePull(true)}
          disabled={!canMultiPull}
          className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
            canMultiPull
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:scale-105 active:scale-95'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span className="block">Pull ×{MULTI_PULL_COUNT}</span>
          <span className="text-sm opacity-75">{PULL_COST * MULTI_PULL_COUNT} ⦿</span>
        </button>
      </div>

      {/* Rarity rates */}
      <div className="flex gap-3 text-xs text-slate-500 flex-wrap justify-center">
        <span><span className="inline-block w-2 h-2 rounded-full bg-gray-400 mr-1" />Common 54%</span>
        <span><span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-1" />Uncommon 30%</span>
        <span><span className="inline-block w-2 h-2 rounded-full bg-blue-500 mr-1" />Rare 10%</span>
        <span><span className="inline-block w-2 h-2 rounded-full bg-purple-500 mr-1" />Epic 5%</span>
        <span><span className="inline-block w-2 h-2 rounded-full bg-yellow-500 mr-1" />Legendary 1%</span>
      </div>

      {/* Last pull results */}
      {lastResults && (
        <div className="w-full mt-4">
          <h3 className="text-lg font-bold text-slate-300 mb-4 text-center">Last Pull</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {lastResults.map((result, i) => (
              <div key={i} className="fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <PokemonCard
                  pokemonId={result.pokemonId}
                  rarity={result.rarity}
                  isNew={result.isNew}
                  isShiny={result.isShiny}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
