import { POKEMON_BY_ID } from '../data/pokemon';
import { getRarityInfo } from '../data/rarities';
import { getSpriteUrl } from '../data/constants';
import TypeIcon from './TypeIcon';
import RarityBadge from './RarityBadge';

export default function PokemonCard({
  pokemonId,
  rarity,
  count,
  isNew = false,
  isShiny = false,
  isRevealing = false,
  silhouetteMode = false, // shows card with dark sprite, no name/types
  onClick,
  size = 'md',
}) {
  const pokemon = POKEMON_BY_ID[pokemonId];
  if (!pokemon) return null;

  const effectiveRarity = rarity || pokemon.rarity;
  const rarityInfo = getRarityInfo(effectiveRarity);

  const sizeClasses = size === 'lg'
    ? 'w-40 sm:w-48 p-3 sm:p-4'
    : size === 'sm'
    ? 'w-28 p-2'
    : size === 'grid'
    ? 'w-full p-3'
    : 'w-36 p-3';

  const imgSize = size === 'lg' ? 'w-24 h-24 sm:w-32 sm:h-32' : size === 'sm' ? 'w-16 h-16' : 'w-24 h-24';

  return (
    <div
      className={`${sizeClasses} rounded-xl bg-slate-800/90 backdrop-blur border-3 flex flex-col items-center gap-1.5 relative cursor-pointer transition-all duration-200 hover:scale-105 hover:-translate-y-1`}
      style={{
        borderColor: isShiny ? undefined : rarityInfo.color,
        borderImage: isShiny ? 'linear-gradient(135deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff, #ff0000) 1' : undefined,
        borderWidth: '3px',
        borderStyle: 'solid',
        boxShadow: isShiny
          ? '0 0 15px rgba(255,215,0,0.5), 0 0 30px rgba(255,215,0,0.2)'
          : `0 0 ${isRevealing ? '20px' : '10px'} ${rarityInfo.color}50`,
        '--glow-color': isShiny ? '#FFD700' : rarityInfo.color,
      }}
      onClick={onClick}
    >
      {/* Shiny prismatic overlay */}
      {isShiny && (
        <div className="absolute inset-0 pointer-events-none z-[1] shiny-prismatic rounded-lg" />
      )}

      {/* Shiny badge */}
      {isShiny && !silhouetteMode && (
        <div className="absolute top-1 left-1 z-10">
          <span className="text-yellow-300 text-xs drop-shadow-lg" title="Shiny!">✦</span>
        </div>
      )}

      {/* NEW badge - rendered outside card bounds */}
      {isNew && !silhouetteMode && (
        <div className="absolute -top-3 -right-3 z-20 new-badge">
          <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg shadow-red-500/50">
            NEW!
          </span>
        </div>
      )}

      {/* Count badge */}
      {count > 1 && !silhouetteMode && (
        <div className={`absolute -top-2 ${isShiny ? '-right-2' : '-left-2'} z-20`}>
          <span className="bg-slate-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            ×{count}
          </span>
        </div>
      )}

      {/* Sprite */}
      <div className={`${imgSize} flex items-center justify-center relative z-[2]`}>
        <img
          src={getSpriteUrl(pokemonId, isShiny)}
          alt={silhouetteMode ? '???' : pokemon.name}
          className="w-full h-full object-contain pixelated drop-shadow-lg transition-all duration-500"
          style={{
            imageRendering: 'pixelated',
            filter: silhouetteMode ? 'brightness(0)' : 'none',
          }}
          loading="lazy"
        />
      </div>

      {/* Name - fixed height so all cards match */}
      <div className={`${size === 'sm' ? 'h-7' : 'h-9'} flex items-center justify-center relative z-[2] transition-opacity duration-300 ${silhouetteMode ? 'opacity-0' : 'opacity-100'}`}>
        <p className={`font-bold text-white ${size === 'sm' ? 'text-xs' : 'text-sm'} text-center leading-tight`}>
          {isShiny && <span className="text-yellow-300 mr-0.5">✦</span>}
          {pokemon.name}
        </p>
      </div>

      {/* Types - fixed height for 2 rows so single-type cards match dual-type */}
      <div className={`flex flex-col items-center gap-0.5 ${size === 'sm' ? 'h-9' : 'h-[42px]'} justify-center relative z-[2] transition-opacity duration-300 ${silhouetteMode ? 'opacity-0' : 'opacity-100'}`}>
        {pokemon.types.map(type => (
          <TypeIcon key={type} type={type} />
        ))}
      </div>

      {/* Rarity - hidden in silhouette mode */}
      <div className={`relative z-[2] transition-opacity duration-300 ${silhouetteMode ? 'opacity-0' : 'opacity-100'}`}>
        <RarityBadge rarity={effectiveRarity} />
      </div>

      {/* Legendary shimmer overlay */}
      {effectiveRarity === 'legendary' && !isShiny && !silhouetteMode && (
        <div
          className="absolute inset-0 rounded-lg pointer-events-none opacity-20"
          style={{
            background: `linear-gradient(45deg, transparent 30%, ${rarityInfo.color}40 50%, transparent 70%)`,
            backgroundSize: '200% 200%',
            animation: 'shimmer 3s linear infinite',
          }}
        />
      )}
    </div>
  );
}
