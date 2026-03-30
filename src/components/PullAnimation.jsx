import { useState, useEffect, useRef } from 'react';
import { getRarityInfo } from '../data/rarities';
import { getSpriteUrl } from '../data/constants';
import PokemonCard from './PokemonCard';

// Pokeball type based on rarity
const POKEBALL_STYLES = {
  common: {
    name: 'Poké Ball',
    top: '#EF4444',
    bottom: '#ffffff',
    band: '#1e293b',
    button: '#ffffff',
    buttonBorder: '#1e293b',
    glow: '#EF4444',
  },
  uncommon: {
    name: 'Great Ball',
    top: '#3B82F6',
    bottom: '#ffffff',
    band: '#EF4444',
    button: '#ffffff',
    buttonBorder: '#1e293b',
    glow: '#3B82F6',
  },
  rare: {
    name: 'Ultra Ball',
    top: '#222222',
    bottom: '#FBBF24',
    band: '#FBBF24',
    button: '#FBBF24',
    buttonBorder: '#222222',
    glow: '#FBBF24',
    topAccent: '#FBBF24', // yellow zigzag accent on top
  },
  epic: {
    name: 'Premier Ball',
    top: '#ffffff',
    bottom: '#ffffff',
    band: '#EF4444',
    button: '#EF4444',
    buttonBorder: '#991b1b',
    glow: '#A855F7',
  },
  legendary: {
    name: 'Master Ball',
    top: '#7C3AED',
    bottom: '#ffffff',
    band: '#EC4899',
    button: '#EC4899',
    buttonBorder: '#7C3AED',
    glow: '#EAB308',
  },
  shiny: {
    name: 'Cherish Ball',
    top: '#DC2626',
    bottom: '#1e1e1e',
    band: '#1e1e1e',
    button: '#FFD700',
    buttonBorder: '#B8860B',
    glow: '#FFD700',
  },
};

function Pokeball({ style, shakeIntensity = 0, open = false, burst = false }) {
  const shakeClass = shakeIntensity === 0 ? ''
    : shakeIntensity === 1 ? 'animate-pokeball-shake-1'
    : shakeIntensity === 2 ? 'animate-pokeball-shake-2'
    : 'animate-pokeball-shake-3';

  return (
    <div className={`relative transition-all duration-300 ${burst ? 'scale-150 opacity-0' : ''}`}
      style={{ transition: burst ? 'all 0.4s ease-in' : undefined }}>
      {/* Glow behind pokeball */}
      <div
        className="absolute -inset-8 rounded-full blur-2xl transition-opacity duration-500"
        style={{
          backgroundColor: style.glow,
          opacity: shakeIntensity > 0 ? 0.15 + shakeIntensity * 0.1 : 0.05,
        }}
      />
      <div className={`w-32 h-32 relative ${shakeClass}`}>
        {/* Top half */}
        <div
          className="absolute top-0 left-0 right-0 h-1/2 rounded-t-full overflow-hidden"
          style={{ backgroundColor: style.top }}
        >
          {/* Highlight */}
          <div className="absolute top-2 left-6 w-8 h-4 rounded-full bg-white/20" />
          {/* Ultra Ball accent - yellow H shape on black */}
          {style.topAccent && (
            <>
              <div className="absolute top-1 left-4 w-1.5 h-[calc(100%-4px)] rounded-sm" style={{ backgroundColor: style.topAccent }} />
              <div className="absolute top-1 right-4 w-1.5 h-[calc(100%-4px)] rounded-sm" style={{ backgroundColor: style.topAccent }} />
              <div className="absolute top-1/2 left-4 right-4 h-1.5 -translate-y-1/2 rounded-sm" style={{ backgroundColor: style.topAccent }} />
            </>
          )}
        </div>
        {/* Bottom half */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 rounded-b-full"
          style={{ backgroundColor: style.bottom }}
        />
        {/* Center band */}
        <div
          className="absolute top-1/2 left-0 right-0 h-2 -translate-y-1/2 z-10"
          style={{ backgroundColor: style.band }}
        />
        {/* Center button */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-4 z-20 flex items-center justify-center"
          style={{
            backgroundColor: style.button,
            borderColor: style.buttonBorder,
          }}
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: style.buttonBorder }}
          />
        </div>
        {/* Open effect - light rays */}
        {open && (
          <div className="absolute inset-0 flex items-center justify-center z-30">
            <div className="absolute w-full h-1 bg-white animate-ping" />
          </div>
        )}
      </div>
    </div>
  );
}

function Sparkles({ color, count = 12 }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="absolute sparkle"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            width: `${4 + Math.random() * 8}px`,
            height: `${4 + Math.random() * 8}px`,
            backgroundColor: color,
            borderRadius: '50%',
            animationDelay: `${i * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}

function FlashOverlay({ active, color = '#ffffff' }) {
  return (
    <div
      className="fixed inset-0 z-[60] pointer-events-none transition-opacity duration-300"
      style={{
        backgroundColor: color,
        opacity: active ? 0.8 : 0,
      }}
    />
  );
}

function RevealCard({ result, silhouetteMode }) {
  const rarityInfo = getRarityInfo(result.rarity);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <PokemonCard
          pokemonId={result.pokemonId}
          rarity={result.rarity}
          isNew={result.isNew}
          isShiny={result.isShiny}
          isRevealing={true}
          silhouetteMode={silhouetteMode}
          size="lg"
        />
        {!silhouetteMode && (result.rarity === 'epic' || result.rarity === 'legendary' || result.isShiny) && (
          <Sparkles color={result.isShiny ? '#FFD700' : rarityInfo.color} count={result.isShiny ? 20 : 16} />
        )}
      </div>
    </div>
  );
}

const RARITY_ORDER = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };

// Pokeball shake timings based on highest rarity in the batch
const POKEBALL_TIMINGS = {
  common:    { shake1: 600, shake2: 1000, shake3: 1400, burst: 1800 },
  uncommon:  { shake1: 600, shake2: 1100, shake3: 1600, burst: 2000 },
  rare:      { shake1: 700, shake2: 1200, shake3: 1800, burst: 2200 },
  epic:      { shake1: 800, shake2: 1400, shake3: 2000, burst: 2500 },
  legendary: { shake1: 900, shake2: 1600, shake3: 2400, burst: 3000 },
};

// Card reveal timings (no pokeball, just silhouette -> reveal)
const CARD_REVEAL_DELAY = 800; // time card stays as silhouette before details pop in

function getHighestRarity(results) {
  let hasShiny = results.some(r => r.isShiny);
  if (hasShiny) return 'shiny';
  let highest = 'common';
  for (const r of results) {
    if (RARITY_ORDER[r.rarity] > RARITY_ORDER[highest]) {
      highest = r.rarity;
    }
  }
  return highest;
}

// Pokeball intro animation - plays once at the start
function PokeballIntro({ ballStyle, rarity, hasShiny, onDone }) {
  const [phase, setPhase] = useState('pokeball');
  const [flash, setFlash] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const timers = useRef([]);

  const effectiveRarity = hasShiny ? 'legendary' : rarity;
  const timings = POKEBALL_TIMINGS[effectiveRarity];
  const rarityInfo = getRarityInfo(rarity);

  useEffect(() => {
    const schedule = (fn, delay) => {
      const t = setTimeout(fn, delay);
      timers.current.push(t);
    };

    schedule(() => setPhase('shake1'), timings.shake1);
    schedule(() => setPhase('shake2'), timings.shake2);
    schedule(() => setPhase('shake3'), timings.shake3);
    schedule(() => {
      setPhase('burst');
      setFlash(true);
      if (rarity === 'epic' || rarity === 'legendary' || hasShiny) {
        setScreenShake(true);
        schedule(() => setScreenShake(false), 500);
      }
    }, timings.burst);
    schedule(() => {
      setFlash(false);
      onDone();
    }, timings.burst + 400);

    return () => timers.current.forEach(clearTimeout);
  }, []);

  const shakeIntensity = phase === 'shake1' ? 1 : phase === 'shake2' ? 2 : phase === 'shake3' ? 3 : 0;
  const ballVisible = ['pokeball', 'shake1', 'shake2', 'shake3'].includes(phase);
  const burstVisible = phase === 'burst';

  return (
    <div className={screenShake ? 'screen-shake' : ''}>
      <FlashOverlay active={flash} color={hasShiny ? '#FFD700' : rarityInfo.color} />
      <div className="flex flex-col items-center justify-center min-h-[200px] relative">
        {(ballVisible || burstVisible) && (
          <div className="absolute">
            <Pokeball
              style={ballStyle}
              shakeIntensity={shakeIntensity}
              burst={burstVisible}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Single card reveal (with pokeball) - used for single pulls only
function SingleReveal({ result, onDone }) {
  const [phase, setPhase] = useState('pokeball');
  const [flash, setFlash] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const timers = useRef([]);

  const rarity = result.rarity;
  const isShiny = result.isShiny;
  const ballStyle = isShiny ? POKEBALL_STYLES.shiny : POKEBALL_STYLES[rarity];
  const effectiveRarity = isShiny ? 'legendary' : rarity;
  const timings = POKEBALL_TIMINGS[effectiveRarity];
  const rarityInfo = getRarityInfo(rarity);

  useEffect(() => {
    const img = new Image();
    img.src = getSpriteUrl(result.pokemonId, isShiny);

    const schedule = (fn, delay) => {
      const t = setTimeout(fn, delay);
      timers.current.push(t);
    };

    schedule(() => setPhase('shake1'), timings.shake1);
    schedule(() => setPhase('shake2'), timings.shake2);
    schedule(() => setPhase('shake3'), timings.shake3);
    schedule(() => {
      setPhase('burst');
      setFlash(true);
      if (rarity === 'epic' || rarity === 'legendary' || isShiny) {
        setScreenShake(true);
        schedule(() => setScreenShake(false), 500);
      }
    }, timings.burst);
    schedule(() => {
      setFlash(false);
      setPhase('card');
    }, timings.burst + 300);
    schedule(() => setPhase('reveal'), timings.burst + 300 + CARD_REVEAL_DELAY);
    schedule(() => {
      setPhase('shown');
      onDone();
    }, timings.burst + 300 + CARD_REVEAL_DELAY + 500);

    return () => timers.current.forEach(clearTimeout);
  }, []);

  const shakeIntensity = phase === 'shake1' ? 1 : phase === 'shake2' ? 2 : phase === 'shake3' ? 3 : 0;
  const ballVisible = ['pokeball', 'shake1', 'shake2', 'shake3'].includes(phase);
  const burstVisible = phase === 'burst';
  const cardVisible = ['card', 'reveal', 'shown'].includes(phase);
  const isSilhouette = phase === 'card';

  return (
    <div className={screenShake ? 'screen-shake' : ''}>
      <FlashOverlay active={flash} color={isShiny ? '#FFD700' : rarityInfo.color} />
      <div className="flex flex-col items-center justify-center min-h-[200px] relative">
        {(ballVisible || burstVisible) && (
          <div className="absolute">
            <Pokeball
              style={ballStyle}
              shakeIntensity={shakeIntensity}
              burst={burstVisible}
            />
          </div>
        )}
        {cardVisible && (
          <div className="fade-in-up">
            <RevealCard result={result} silhouetteMode={isSilhouette} />
          </div>
        )}
      </div>
    </div>
  );
}

// Card-only reveal (no pokeball) - used for each card in multi-pulls
function CardReveal({ result, onDone }) {
  const [silhouette, setSilhouette] = useState(true);
  const timers = useRef([]);

  useEffect(() => {
    const img = new Image();
    img.src = getSpriteUrl(result.pokemonId, result.isShiny);

    const t1 = setTimeout(() => setSilhouette(false), CARD_REVEAL_DELAY);
    const t2 = setTimeout(() => onDone(), CARD_REVEAL_DELAY + 500);
    timers.current = [t1, t2];

    return () => timers.current.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="fade-in-up">
        <RevealCard result={result} silhouetteMode={silhouette} />
      </div>
    </div>
  );
}

const AUTO_ADVANCE_DELAY = 1800;

export default function PullAnimation({ results, onComplete }) {
  const [pokeballDone, setPokeballDone] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardDone, setCardDone] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const autoAdvanceTimer = useRef(null);
  const isMulti = results.length > 1;

  // For multi-pulls, determine pokeball based on highest rarity in the batch
  const highestRarity = getHighestRarity(results);
  const hasShiny = results.some(r => r.isShiny);
  const ballStyle = hasShiny ? POKEBALL_STYLES.shiny : POKEBALL_STYLES[highestRarity];

  // Prefetch all sprites upfront
  useEffect(() => {
    results.forEach(r => {
      const img = new Image();
      img.src = getSpriteUrl(r.pokemonId);
      if (r.isShiny) {
        const shinyImg = new Image();
        shinyImg.src = getSpriteUrl(r.pokemonId, true);
      }
    });
  }, [results]);

  // Auto-advance for multi-pulls
  useEffect(() => {
    if (cardDone && isMulti && !allDone) {
      autoAdvanceTimer.current = setTimeout(() => {
        handleNext();
      }, AUTO_ADVANCE_DELAY);
      return () => clearTimeout(autoAdvanceTimer.current);
    }
  }, [cardDone, currentIndex, allDone]);

  function handleCardDone() {
    setCardDone(true);
  }

  function handleNext() {
    clearTimeout(autoAdvanceTimer.current);
    if (currentIndex < results.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setCardDone(false);
    } else {
      setAllDone(true);
    }
  }

  function handleSkipToEnd() {
    clearTimeout(autoAdvanceTimer.current);
    setAllDone(true);
  }

  function handleOverlayClick() {
    if (allDone) return;
    if (cardDone) {
      handleNext();
    }
  }

  const currentResult = results[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={handleOverlayClick}
    >
      {/* Summary view - scrollable */}
      {allDone ? (
        <div className="flex flex-col items-center gap-6 w-full max-w-4xl p-6 overflow-y-auto max-h-full fade-in-up" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl font-black text-white">Pull Summary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full">
            {results.map((result, i) => (
              <div key={i} className="card-enter" style={{ animationDelay: `${i * 0.05}s` }}>
                <PokemonCard
                  pokemonId={result.pokemonId}
                  rarity={result.rarity}
                  isNew={result.isNew}
                  isShiny={result.isShiny}
                  size="grid"
                />
              </div>
            ))}
          </div>
          <button
            onClick={onComplete}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-xl text-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25"
          >
            Continue
          </button>
        </div>
      ) : (
        <>
          {/* Card/Pokeball area - absolutely centered */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none">
            <div className="flex flex-col items-center gap-4 pointer-events-auto">
            {/* Pokeball intro for multi-pulls */}
            {isMulti && !pokeballDone && (
              <PokeballIntro
                ballStyle={ballStyle}
                rarity={hasShiny ? 'legendary' : highestRarity}
                hasShiny={hasShiny}
                onDone={() => setPokeballDone(true)}
              />
            )}

            {/* Pull counter for multi-pulls */}
            {isMulti && pokeballDone && (
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {results.map((r, i) => (
                    <div
                      key={i}
                      className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: i < currentIndex
                          ? (r.isShiny ? '#FFD700' : getRarityInfo(r.rarity).color)
                          : i === currentIndex ? '#ffffff'
                          : '#334155',
                        boxShadow: i === currentIndex ? '0 0 8px #ffffff' : 'none',
                      }}
                    />
                  ))}
                </div>
                <span className="text-slate-400 text-sm font-bold">
                  {currentIndex + 1}/{results.length}
                </span>
              </div>
            )}

            {/* Multi-pull: card reveals */}
            {isMulti && pokeballDone && (
              <CardReveal
                key={currentIndex}
                result={currentResult}
                onDone={handleCardDone}
              />
            )}

            {/* Single pull: pokeball + card */}
            {!isMulti && (
              <SingleReveal
                result={currentResult}
                onDone={handleCardDone}
              />
            )}
            </div>
          </div>

          {/* Buttons - fixed at bottom so they don't shift the card */}
          {cardDone && (
            <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-3 fade-in-up z-[51]">
              {isMulti ? (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-blue-500/25"
                  >
                    Next →
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleSkipToEnd(); }}
                    className="px-5 py-2.5 bg-slate-700/80 hover:bg-slate-600 text-slate-300 font-semibold rounded-xl text-sm transition-all duration-200"
                  >
                    Skip All
                  </button>
                </>
              ) : (
                <button
                  onClick={(e) => { e.stopPropagation(); setAllDone(true); }}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-xl text-lg transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25"
                >
                  Done
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
