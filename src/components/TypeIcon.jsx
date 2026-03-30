// Type ID mapping for PokeAPI type sprites
const TYPE_IDS = {
  normal: 1, fighting: 2, flying: 3, poison: 4, ground: 5,
  rock: 6, bug: 7, ghost: 8, steel: 9, fire: 10,
  water: 11, grass: 12, electric: 13, psychic: 14, ice: 15,
  dragon: 16, dark: 17, fairy: 18,
};

const TYPE_COLORS = {
  normal:   { bg: '#A8A878', text: '#fff' },
  fire:     { bg: '#F08030', text: '#fff' },
  water:    { bg: '#6890F0', text: '#fff' },
  electric: { bg: '#F8D030', text: '#333' },
  grass:    { bg: '#78C850', text: '#fff' },
  ice:      { bg: '#98D8D8', text: '#333' },
  fighting: { bg: '#C03028', text: '#fff' },
  poison:   { bg: '#A040A0', text: '#fff' },
  ground:   { bg: '#E0C068', text: '#333' },
  flying:   { bg: '#A890F0', text: '#fff' },
  psychic:  { bg: '#F85888', text: '#fff' },
  bug:      { bg: '#A8B820', text: '#fff' },
  rock:     { bg: '#B8A038', text: '#fff' },
  ghost:    { bg: '#705898', text: '#fff' },
  dragon:   { bg: '#7038F8', text: '#fff' },
  dark:     { bg: '#705848', text: '#fff' },
  steel:    { bg: '#B8B8D0', text: '#333' },
  fairy:    { bg: '#EE99AC', text: '#333' },
};

function getTypeSpriteUrl(type) {
  const id = TYPE_IDS[type];
  if (!id) return null;
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/${id}.png`;
}

export default function TypeIcon({ type, size = 'sm', variant = 'compact' }) {
  const colors = TYPE_COLORS[type] || TYPE_COLORS.normal;
  const spriteUrl = getTypeSpriteUrl(type);

  if (variant === 'full') {
    const sizeClasses = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-1';
    return (
      <span
        className={`${sizeClasses} rounded-full font-bold uppercase tracking-wider inline-block`}
        style={{ backgroundColor: colors.bg, color: colors.text }}
      >
        {type}
      </span>
    );
  }

  // Compact: show the PokeAPI type sprite
  return (
    <img
      src={spriteUrl}
      alt={type}
      title={type.charAt(0).toUpperCase() + type.slice(1)}
      className="h-5 w-auto shrink-0"
      loading="lazy"
    />
  );
}

export { TYPE_COLORS };
