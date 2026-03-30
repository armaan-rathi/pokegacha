import { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }
    if (username.trim().length < 2) {
      setError('Username must be at least 2 characters');
      return;
    }
    onLogin(username);
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="max-w-sm w-full">
        {/* Logo area */}
        <div className="text-center mb-8">
          {/* Pokeball */}
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <div className="w-24 h-24 rounded-full border-4 border-slate-600 overflow-hidden">
              <div className="h-1/2 bg-gradient-to-br from-red-500 to-red-600" />
              <div className="h-1/2 bg-white" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-4 border-slate-600 bg-white z-10 shadow-lg" />
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-600 -translate-y-1/2" />
          </div>

          <h1 className="text-4xl font-black bg-gradient-to-r from-red-400 via-yellow-400 to-red-400 bg-clip-text text-transparent mb-2">
            PokéGacha
          </h1>
          <p className="text-slate-400 text-sm">
            Collect all 151 original Pokémon!
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
              placeholder="Enter your trainer name..."
              className="w-full px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-center text-lg font-semibold"
              autoFocus
              maxLength={20}
            />
            {error && (
              <p className="text-red-400 text-sm mt-1 text-center">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-xl text-lg transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-blue-500/25 active:scale-[0.98]"
          >
            Start Collecting!
          </button>
        </form>

        <p className="text-center text-slate-600 text-xs mt-6">
          New trainers receive 1,000 coins to start
        </p>
      </div>
    </div>
  );
}
