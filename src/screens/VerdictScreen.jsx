import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const VERDICT_STEPS = [
  {
    text: "All ten exhibits have been reviewed. The evidence is beyond overwhelming.",
    delay: 0,
  },
  {
    text: "This court has deliberated for approximately... zero seconds. The conclusion was never in doubt.",
    delay: 1.5,
  },
  {
    text: "Shanzay Malik — please rise.",
    delay: 3,
  },
  {
    text: "This court finds the defendant... GUILTY! 🔨",
    delay: 4.5,
    highlight: true,
  },
  {
    text: "Guilty of loving Muhammad Ashar with undeniable, irrefutable, and frankly adorable devotion.",
    delay: 6,
  },
  {
    text: "The sentence: A lifetime of marriage to the aforementioned Muhammad Ashar. Effective immediately upon your acceptance. 💕",
    delay: 7.5,
  },
];

export default function VerdictScreen({ onNext }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [allVisible, setAllVisible] = useState(false);

  // Reveal verdict lines one by one using delays
  useState(() => {
    VERDICT_STEPS.forEach((step, i) => {
      setTimeout(() => {
        setVisibleCount((c) => Math.max(c, i + 1));
        if (i === VERDICT_STEPS.length - 1) {
          setTimeout(() => setAllVisible(true), 1200);
        }
      }, step.delay * 1000 + 400);
    });
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-5 py-8 bg-gradient-to-b from-rose-blush to-white"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <p className="text-xs font-sans font-bold tracking-widest uppercase text-gold-dark mb-1">
          ⚖️ The Supreme Court of Hearts ⚖️
        </p>
        <h2
          className="text-2xl font-bold text-wine-DEFAULT"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          The Verdict
        </h2>
      </motion.div>

      {/* Gavel animation */}
      <motion.div
        animate={{
          rotate: [-15, 20, -15],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 0.6,
          repeat: 3,
          ease: 'easeInOut',
        }}
        className="text-6xl mb-6 select-none"
      >
        🔨
      </motion.div>

      {/* Verdict lines */}
      <div className="w-full max-w-sm mx-auto flex flex-col gap-3 mb-8">
        {VERDICT_STEPS.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: visibleCount > i ? 1 : 0, x: visibleCount > i ? 0 : -20 }}
            transition={{ duration: 0.5 }}
            className={`rounded-2xl px-4 py-3 shadow-lg ${
              step.highlight
                ? 'font-bold text-center'
                : 'border border-gold-DEFAULT/50 bg-parchment text-wine-DEFAULT'
            }`}
            style={{
              fontFamily: step.highlight ? "'Playfair Display', serif" : 'inherit',
              background: step.highlight ? 'rgba(255,255,255,0.85)' : undefined,
              backdropFilter: step.highlight ? 'blur(8px)' : undefined,
              border: step.highlight ? '2px solid #FF6B9D' : undefined,
              boxShadow: step.highlight ? '0 0 24px rgba(255,107,157,0.35), 0 4px 16px rgba(255,107,157,0.15)' : undefined,
            }}
          >
            {step.highlight && (
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.4, repeat: 2 }}
                className="block text-lg mb-1"
              >
                🔨
              </motion.span>
            )}
            <p
              className={`text-sm leading-relaxed ${step.highlight ? 'text-base font-bold' : 'font-sans text-wine-DEFAULT'}`}
              style={{ color: step.highlight ? '#D63384' : undefined }}
            >
              {step.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Proceed button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: allVisible ? 1 : 0, scale: allVisible ? 1 : 0.8 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
        onClick={onNext}
        className="px-8 py-4 rounded-full font-sans font-bold text-white text-base shadow-xl active:scale-95 transition-transform"
        style={{
          background: 'linear-gradient(135deg, #FF6B9D, #D63384)',
          boxShadow: '0 4px 24px rgba(255, 107, 157, 0.5)',
          minWidth: 220,
        }}
      >
        Proceed to Sentencing 💍
      </motion.button>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['💕', '💖', '💗', '💓'].map((heart, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl select-none"
            style={{ left: `${10 + i * 25}%`, top: `${10 + (i % 2) * 60}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.7 }}
          >
            {heart}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
