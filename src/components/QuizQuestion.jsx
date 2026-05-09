import { useState } from 'react';
import { motion } from 'framer-motion';

const CUSTOM_IDX = 4; // index reserved for the custom answer option

/**
 * Single quiz question card with animated answer options.
 * Props:
 *   question {object} — from questions.js
 *   onAnswer {function(index, customText?)} — called with chosen index + optional custom text
 *   answered {boolean} — if true, disable interaction
 *   selectedIndex {number|null}
 */
export default function QuizQuestion({ question, onAnswer, answered, selectedIndex }) {
  const [customText, setCustomText] = useState('');
  const [customActive, setCustomActive] = useState(false);

  const handleCustomSubmit = () => {
    if (!customText.trim()) return;
    onAnswer(CUSTOM_IDX, customText.trim());
  };

  const handleCustomKeyDown = (e) => {
    if (e.key === 'Enter') handleCustomSubmit();
  };

  const isCustomSelected = selectedIndex === CUSTOM_IDX;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="w-full max-w-sm mx-auto flex flex-col gap-4"
    >
      {/* Exhibit badge */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-sans font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-gold-DEFAULT text-gold-dark bg-parchment">
          {question.exhibit}
        </span>
      </div>

      {/* Question parchment card */}
      <div
        className="rounded-2xl border-2 border-gold-DEFAULT/60 bg-parchment shadow-md px-5 py-4"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        <p className="text-wine-DEFAULT text-base font-semibold leading-snug">
          {question.question}
        </p>
      </div>

      {/* Answer options */}
      <div className="flex flex-col gap-3">
        {/* Preset options */}
        {question.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.97 }}
              onClick={() => !answered && onAnswer(idx)}
              disabled={answered}
              className={`
                w-full text-left rounded-2xl border-2 px-4 py-3 font-sans text-sm font-medium
                transition-all duration-200 shadow-sm
                ${isSelected
                  ? 'border-rose-dark bg-rose-light text-wine-DEFAULT shadow-rose-DEFAULT/30 shadow-md font-bold'
                  : answered
                  ? 'border-rose-light bg-white/60 text-wine-light opacity-60 cursor-default'
                  : 'border-rose-light bg-white/80 text-wine-DEFAULT hover:border-rose-DEFAULT hover:bg-rose-blush active:bg-rose-light cursor-pointer'
                }
              `}
            >
              <span className="mr-2">{idx === 0 ? '🌸' : idx === 1 ? '💫' : idx === 2 ? '💕' : '✨'}</span>
              {option}
            </motion.button>
          );
        })}

        {/* Custom answer option */}
        {!answered && !customActive && (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => setCustomActive(true)}
            className="w-full text-left rounded-2xl border-2 border-dashed border-rose-DEFAULT bg-white/60 px-4 py-3 font-sans text-sm font-medium text-rose-DEFAULT hover:bg-rose-blush transition-all duration-200 shadow-sm"
          >
            <span className="mr-2">✍️</span>
            Write my own answer...
          </motion.button>
        )}

        {!answered && customActive && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <textarea
              autoFocus
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              onKeyDown={handleCustomKeyDown}
              placeholder="Write your own answer here... 💭"
              rows={3}
              className="w-full rounded-2xl border-2 border-rose-DEFAULT bg-white px-4 py-3 font-sans text-sm text-wine-DEFAULT placeholder-wine-light/60 focus:outline-none focus:ring-2 focus:ring-rose-DEFAULT/40 resize-none shadow-sm"
            />
            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handleCustomSubmit}
                disabled={!customText.trim()}
                className="flex-1 py-3 rounded-2xl font-sans font-bold text-sm text-white shadow-md transition-all disabled:opacity-40"
                style={{ background: 'linear-gradient(135deg, #FF6B9D, #D63384)' }}
              >
                Submit ✍️
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => { setCustomActive(false); setCustomText(''); }}
                className="px-4 py-3 rounded-2xl font-sans font-bold text-sm text-wine-light border-2 border-rose-light bg-white shadow-sm"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Show submitted custom answer when answered */}
        {isCustomSelected && answered && (
          <div className="w-full text-left rounded-2xl border-2 border-rose-dark bg-rose-light px-4 py-3 font-sans text-sm font-bold text-wine-DEFAULT shadow-md">
            <span className="mr-2">✍️</span>
            {customText || 'Custom answer'}
          </div>
        )}
      </div>
    </motion.div>
  );
}

