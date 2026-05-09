import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Judge from '../components/Judge';

const INTRO_STEPS = [
  {
    dialogue:
      "Order! ORDER in this court! 🔨 Court is now in session. The Honourable Judge of Hearts presiding.",
  },
  {
    dialogue:
      "The defendant before us today: Shanzay Malik. You stand accused of a most serious crime in the jurisdiction of this court.",
  },
  {
    dialogue:
      "The charge: Committing the irreversible act of falling in love with one Muhammad Ashar. Exhibit A: Engaged since 27th February 2025. The evidence is already substantial.",
  },
  {
    dialogue:
      "You are here today to face the truth, Shanzay. This court will determine the full extent of your... guilt. Shall we begin?",
  },
];

export default function IntroScreen({ onNext }) {
  const [step, setStep] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [gavelBang, setGavelBang] = useState(true);

  const handleDone = useCallback(() => {
    setTypingDone(true);
  }, []);

  const handleNext = useCallback(() => {
    if (!typingDone) return;
    if (step < INTRO_STEPS.length - 1) {
      setStep((s) => s + 1);
      setTypingDone(false);
      setGavelBang(false);
    } else {
      onNext();
    }
  }, [step, typingDone, onNext]);

  const isLast = step === INTRO_STEPS.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-5 py-8 bg-gradient-to-b from-rose-blush to-white"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-6"
      >
        <p className="text-xs font-sans font-bold tracking-widest uppercase text-gold-dark mb-1">
          ⚖️ The Supreme Court of Hearts ⚖️
        </p>
        <h1
          className="text-2xl font-bold text-wine-DEFAULT"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Case No. 2025-02-27
        </h1>
        <p className="text-xs font-sans text-wine-light mt-1 italic">
          The People vs. Shanzay Malik
        </p>
      </motion.div>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['💕', '💖', '💗', '💓', '💘'].map((heart, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl select-none"
            style={{
              left: `${10 + i * 20}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.6,
            }}
          >
            {heart}
          </motion.span>
        ))}
      </div>

      {/* Judge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
        className="w-full relative z-10"
      >
        <Judge
          key={step}
          dialogue={INTRO_STEPS[step].dialogue}
          onDone={handleDone}
          showGavel={gavelBang}
        />
      </motion.div>

      {/* Continue button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: typingDone ? 1 : 0, y: typingDone ? 0 : 20 }}
        transition={{ duration: 0.4 }}
        onClick={handleNext}
        disabled={!typingDone}
        className="mt-8 px-8 py-4 rounded-full font-sans font-bold text-white text-base shadow-lg active:scale-95 transition-transform"
        style={{
          background: 'linear-gradient(135deg, #FF6B9D, #D63384)',
          boxShadow: '0 4px 20px rgba(255, 107, 157, 0.4)',
          minWidth: 180,
        }}
      >
        {isLast ? "I'm Ready to Face the Court 💕" : 'Continue →'}
      </motion.button>

      {/* Exhibit A badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 px-4 py-2 rounded-xl border border-gold-DEFAULT bg-parchment text-xs font-sans text-wine-DEFAULT text-center shadow-sm"
      >
        📜 <strong>EXHIBIT A:</strong> Engaged since 27th February 2025
      </motion.div>
    </motion.div>
  );
}
