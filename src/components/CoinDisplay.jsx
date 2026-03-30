export default function CoinDisplay({ coins, size = 'md' }) {
  const sizeClasses = size === 'lg'
    ? 'text-2xl gap-2'
    : size === 'sm'
    ? 'text-sm gap-1'
    : 'text-lg gap-1.5';

  return (
    <div className={`flex items-center ${sizeClasses} font-bold text-yellow-400`}>
      <span className="text-yellow-500">⦿</span>
      <span>{coins.toLocaleString()}</span>
    </div>
  );
}
