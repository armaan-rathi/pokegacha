import { useState, useMemo } from 'react';
import POKEMON, { POKEMON_BY_ID, GEN_COUNTS } from '../data/pokemon';
import { RARITIES } from '../data/rarities';
import { getSpriteUrl } from '../data/constants';
import PokemonCard from '../components/PokemonCard';
import PokemonDetailModal from '../components/PokemonDetailModal';
import TypeIcon from '../components/TypeIcon';

const ALL_TYPES = ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];

export default function CollectionPage({ collectionHook }) {
  const { collection, totalPulls, sellPokemon, evolvePokemon, getEffectiveRarity } = collectionHook;

  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [filter, setFilter] = useState('all'); // all, owned, unowned
  const [rarityFilter, setRarityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [genFilter, setGenFilter] = useState('all'); // all, 1, 2
  const [search, setSearch] = useState('');
  const [shinyFilter, setShinyFilter] = useState('all'); // all, shiny, nonshiny
  const [sortBy, setSortBy] = useState('id'); // id, rarity, count, name

  const totalPokemon = POKEMON.length;

  const ownedCount = useMemo(() =>
    Object.keys(collection).length,
    [collection]
  );

  // Owned counts per gen
  const ownedByGen = useMemo(() => {
    const counts = {};
    Object.keys(collection).forEach(id => {
      const p = POKEMON_BY_ID[Number(id)];
      if (p) {
        counts[p.gen] = (counts[p.gen] || 0) + 1;
      }
    });
    return counts;
  }, [collection]);

  const filteredPokemon = useMemo(() => {
    let list = [...POKEMON];

    // Gen filter
    if (genFilter !== 'all') {
      list = list.filter(p => p.gen === Number(genFilter));
    }

    // Ownership filter
    if (filter === 'owned') {
      list = list.filter(p => !!collection[p.id]);
    } else if (filter === 'unowned') {
      list = list.filter(p => !collection[p.id]);
    }

    // Rarity filter
    if (rarityFilter !== 'all') {
      list = list.filter(p => {
        const entry = collection[p.id];
        const eff = entry?.evolved && entry?.evolvedRarity ? entry.evolvedRarity : p.rarity;
        return eff === rarityFilter;
      });
    }

    // Type filter
    if (typeFilter !== 'all') {
      list = list.filter(p => p.types.includes(typeFilter));
    }

    // Shiny filter
    if (shinyFilter === 'shiny') {
      list = list.filter(p => collection[p.id]?.shiny);
    } else if (shinyFilter === 'nonshiny') {
      list = list.filter(p => collection[p.id] && !collection[p.id]?.shiny);
    }

    // Search
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(s) || String(p.id).includes(s));
    }

    // Sort
    if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'rarity') {
      const order = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };
      list.sort((a, b) => order[b.rarity] - order[a.rarity]);
    } else if (sortBy === 'count') {
      list.sort((a, b) => (collection[b.id]?.count || 0) - (collection[a.id]?.count || 0));
    }

    return list;
  }, [filter, rarityFilter, typeFilter, genFilter, shinyFilter, search, sortBy, collection]);

  // Dynamic progress based on gen filter
  const displayTotal = genFilter === 'all' ? totalPokemon : (GEN_COUNTS[Number(genFilter)] || 0);
  const displayOwned = genFilter === 'all' ? ownedCount : (ownedByGen[Number(genFilter)] || 0);

  return (
    <div>
      {/* Stats bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">Collection</h2>
          <p className="text-slate-400 text-sm">
            {displayOwned}/{displayTotal} collected • {totalPulls} total pulls
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-3">
          <div className="w-48 h-3 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${(displayOwned / displayTotal) * 100}%` }}
            />
          </div>
          <span className="text-sm font-bold text-slate-300">
            {Math.round((displayOwned / displayTotal) * 100)}%
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or #..."
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors w-48"
        />

        {/* Generation filter */}
        <select
          value={genFilter}
          onChange={e => setGenFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="all">All Generations</option>
          <option value="1">Gen I - Kanto</option>
          <option value="2">Gen II - Johto</option>
          <option value="3">Gen III - Hoenn</option>
          <option value="4">Gen IV - Sinnoh</option>
          <option value="5">Gen V - Unova</option>
          <option value="6">Gen VI - Kalos</option>
          <option value="7">Gen VII - Alola</option>
          <option value="8">Gen VIII - Galar</option>
          <option value="9">Gen IX - Paldea</option>
        </select>

        {/* Ownership filter */}
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="all">All Pokémon</option>
          <option value="owned">Owned</option>
          <option value="unowned">Not Owned</option>
        </select>

        {/* Rarity filter */}
        <select
          value={rarityFilter}
          onChange={e => setRarityFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="all">All Rarities</option>
          {Object.entries(RARITIES).map(([key, r]) => (
            <option key={key} value={key}>{r.label}</option>
          ))}
        </select>

        {/* Type filter */}
        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="all">All Types</option>
          {ALL_TYPES.map(t => (
            <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>

        {/* Shiny filter */}
        <select
          value={shinyFilter}
          onChange={e => setShinyFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="all">All ✦</option>
          <option value="shiny">✦ Shiny Only</option>
          <option value="nonshiny">Non-Shiny</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="id">Sort by #</option>
          <option value="name">Sort by Name</option>
          <option value="rarity">Sort by Rarity</option>
          <option value="count">Sort by Count</option>
        </select>
      </div>

      {/* Pokemon grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredPokemon.map(pokemon => {
          const entry = collection[pokemon.id];
          const owned = !!entry;

          if (!owned) {
            // Silhouette for unowned
            return (
              <div
                key={pokemon.id}
                className="w-full p-3 rounded-xl bg-slate-800/40 border-2 border-slate-700/50 flex flex-col items-center gap-1.5 opacity-40"
              >
                <div className="w-24 h-24 flex items-center justify-center">
                  <img
                    src={getSpriteUrl(pokemon.id)}
                    alt="???"
                    className="w-full h-full object-contain"
                    style={{ imageRendering: 'pixelated', filter: 'brightness(0) invert(0.3)' }}
                    loading="lazy"
                  />
                </div>
                <p className="font-bold text-slate-600 text-sm">???</p>
                <p className="text-slate-700 text-xs">#{String(pokemon.id).padStart(3, '0')}</p>
              </div>
            );
          }

          const effectiveRarity = getEffectiveRarity(pokemon.id);

          return (
            <PokemonCard
              key={pokemon.id}
              pokemonId={pokemon.id}
              rarity={effectiveRarity}
              count={entry.count}
              size="grid"
              onClick={() => setSelectedPokemon(pokemon.id)}
            />
          );
        })}
      </div>

      {filteredPokemon.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500 text-lg">No Pokémon found matching your filters.</p>
        </div>
      )}

      {/* Detail modal */}
      {selectedPokemon && (
        <PokemonDetailModal
          pokemonId={selectedPokemon}
          collection={collection}
          onSell={sellPokemon}
          onEvolve={evolvePokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </div>
  );
}
