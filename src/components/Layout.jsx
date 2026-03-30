import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CoinDisplay from './CoinDisplay';

export default function Layout({ children, coins, username, onLogout, onAddCoins }) {
  const location = useLocation();
  const [showShop, setShowShop] = useState(false);
  const shopRef = useRef(null);

  // Close shop dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (shopRef.current && !shopRef.current.contains(e.target)) {
        setShowShop(false);
      }
    }
    if (showShop) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showShop]);

  const buyCoins = (amount) => {
    onAddCoins(amount);
    setShowShop(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Nav bar */}
      <nav className="bg-slate-800/90 backdrop-blur-md border-b border-slate-700 sticky top-0 z-40">
        {/* Top row: logo, nav links, coins */}
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/pull" className="text-lg font-black bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent hover:opacity-80 transition shrink-0">
            PokéGacha
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-1">
            <Link
              to="/pull"
              className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                location.pathname === '/pull'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              Pull
            </Link>
            <Link
              to="/collection"
              className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                location.pathname === '/collection'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              Collection
            </Link>
          </div>

          {/* Right side: coins + shop + user */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative" ref={shopRef}>
              <button
                onClick={() => setShowShop(!showShop)}
                className="flex items-center gap-1 group"
              >
                <CoinDisplay coins={coins} />
                <span className="text-lg text-green-400 group-hover:text-green-300 transition-colors font-bold ml-0.5">+</span>
              </button>

              {showShop && (
                <div className="absolute top-full right-0 mt-2 bg-slate-800 border border-slate-600 rounded-xl shadow-2xl shadow-black/50 p-3 w-48 z-50">
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Buy Coins</p>
                  <button
                    onClick={() => buyCoins(100)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700 transition-colors group mb-1"
                  >
                    <span className="text-sm font-semibold text-white">100 coins</span>
                    <span className="text-xs text-green-400 font-bold">FREE</span>
                  </button>
                  <button
                    onClick={() => buyCoins(1000)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700 transition-colors group"
                  >
                    <span className="text-sm font-semibold text-white">1,000 coins</span>
                    <span className="text-xs text-green-400 font-bold">FREE</span>
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-slate-400 hidden sm:inline">{username}</span>
              <button
                onClick={onLogout}
                className="text-xs text-slate-500 hover:text-red-400 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
