import { motion } from 'framer-motion';

/**
 * Single quiz question card with animated answer options.
 * Props:
 *   question {object} — from questions.js
 *   onAnswer {function} — called with the chosen option index
 *   answered {boolean} — if true, disable interaction
 *   selectedIndex {number|null}
 */
export default function QuizQuestion({ question, onAnswer, answered, selectedIndex }) {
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
        <span
          className="text-xs font-sans font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-gold-DEFAULT text-gold-dark bg-parchment"
        >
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
      </div>
    </motion.div>
  );
}
