import { useState, useCallback } from 'react';
import { useTypewriter } from './useTypewriter';

/**
 * Animated judge character with typewriter dialogue.
 * Props:
 *   dialogue {string} — text for the judge to say
 *   onDone {function} — called when typewriter finishes
 *   showGavel {boolean} — show gavel bang animation
 */
export default function Judge({ dialogue, onDone, showGavel = false }) {
  const [displayedText, setDisplayedText] = useState('');
  const [gavelActive, setGavelActive] = useState(showGavel);

  const setterRef = useTypewriter(dialogue, 30, onDone);
  setterRef.current = setDisplayedText;

  const handleGavelClick = useCallback(() => {
    setGavelActive(true);
    setTimeout(() => setGavelActive(false), 500);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Judge figure */}
      <div className="relative flex flex-col items-center select-none">
        {/* Gavel */}
        <button
          onClick={handleGavelClick}
          aria-label="Bang gavel"
          className="text-4xl mb-1 focus:outline-none"
          style={{
            display: 'inline-block',
            transformOrigin: 'bottom center',
            transition: 'transform 0.15s ease',
            transform: gavelActive ? 'rotate(20deg)' : 'rotate(-10deg)',
          }}
        >
          🔨
        </button>

        {/* Judge emoji */}
        <div className="text-7xl animate-float select-none">⚖️</div>

        {/* Stars / sparkles around judge */}
        <div
          className="absolute -top-2 -left-4 text-gold-DEFAULT text-lg animate-pulse-heart"
          style={{ animationDelay: '0s' }}
        >
          ✨
        </div>
        <div
          className="absolute -top-2 -right-4 text-gold-DEFAULT text-lg animate-pulse-heart"
          style={{ animationDelay: '0.5s' }}
        >
          ✨
        </div>
      </div>

      {/* Dialogue bubble */}
      {dialogue && (
        <div className="relative w-full max-w-sm mx-auto">
          {/* Speech bubble tail */}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0"
            style={{
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderBottom: '10px solid #D4AF37',
            }}
          />
          <div
            className="rounded-2xl border-2 border-gold-DEFAULT bg-parchment px-4 py-3 shadow-lg"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <p className="text-wine-DEFAULT text-sm leading-relaxed italic min-h-[3rem]">
              {displayedText}
              <span className="animate-pulse text-rose-DEFAULT">|</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
