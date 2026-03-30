const TYPE_DATA = {
  normal:   { bg: '#A8A878', text: '#fff', abbr: 'NOR', icon: '◎' },
  fire:     { bg: '#F08030', text: '#fff', abbr: 'FIR', icon: '🔥' },
  water:    { bg: '#6890F0', text: '#fff', abbr: 'WTR', icon: '💧' },
  electric: { bg: '#F8D030', text: '#333', abbr: 'ELC', icon: '⚡' },
  grass:    { bg: '#78C850', text: '#fff', abbr: 'GRS', icon: '🌿' },
  ice:      { bg: '#98D8D8', text: '#333', abbr: 'ICE', icon: '❄️' },
  fighting: { bg: '#C03028', text: '#fff', abbr: 'FGT', icon: '👊' },
  poison:   { bg: '#A040A0', text: '#fff', abbr: 'PSN', icon: '☠️' },
  ground:   { bg: '#E0C068', text: '#333', abbr: 'GRN', icon: '⛰️' },
  flying:   { bg: '#A890F0', text: '#fff', abbr: 'FLY', icon: '🌪️' },
  psychic:  { bg: '#F85888', text: '#fff', abbr: 'PSY', icon: '🔮' },
  bug:      { bg: '#A8B820', text: '#fff', abbr: 'BUG', icon: '🐛' },
  rock:     { bg: '#B8A038', text: '#fff', abbr: 'RCK', icon: '🪨' },
  ghost:    { bg: '#705898', text: '#fff', abbr: 'GHO', icon: '👻' },
  dragon:   { bg: '#7038F8', text: '#fff', abbr: 'DRG', icon: '🐉' },
  dark:     { bg: '#705848', text: '#fff', abbr: 'DRK', icon: '🌑' },
  steel:    { bg: '#B8B8D0', text: '#333', abbr: 'STL', icon: '⚙️' },
  fairy:    { bg: '#EE99AC', text: '#333', abbr: 'FRY', icon: '✨' },
};

export default function TypeIcon({ type, size = 'sm', variant = 'compact' }) {
  const data = TYPE_DATA[type] || TYPE_DATA.normal;

  if (variant === 'full') {
    const sizeClasses = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-1';
    return (
      <span
        className={`${sizeClasses} rounded-full font-bold uppercase tracking-wider inline-block`}
        style={{ backgroundColor: data.bg, color: data.text }}
      >
        {type}
      </span>
    );
  }

  // Compact: fixed-width pill with 3-letter abbreviation
  return (
    <span
      className="w-9 h-5 rounded text-[9px] font-black uppercase tracking-wide inline-flex items-center justify-center shrink-0"
      style={{ backgroundColor: data.bg, color: data.text }}
      title={type.charAt(0).toUpperCase() + type.slice(1)}
    >
      {data.abbr}
    </span>
  );
}

export { TYPE_DATA };
