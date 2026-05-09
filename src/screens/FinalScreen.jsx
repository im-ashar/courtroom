import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import EscapingButton from '../components/EscapingButton';

const LOVE_MESSAGE =
  "Thank you for accepting my proposal 😅 and thank you for being the love of my life ❤️. I really do love you and want to spend the rest of my life with you 😘. In Sha Allah we will stay together forever and will explore the world and its wonders together 😍.";

const JUDGE_LINES = [
  "Shanzay Malik — you have been found guilty.",
  "The sentence has been determined by this court.",
  "A lifetime of love, laughter, and Muhammad Ashar awaits.",
  "Do you accept this sentence?",
];

function fireConfetti() {
  const end = Date.now() + 4000;
  const colors = ['#FF6B9D', '#D63384', '#FFD6E7', '#D4AF37', '#FFF0F5'];

  (function frame() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export default function FinalScreen() {
  const [judgeStep, setJudgeStep] = useState(0);
  const [showButtons, setShowButtons] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const firedRef = useRef(false);
  const acceptRef = useRef(null);

  useEffect(() => {
    if (judgeStep < JUDGE_LINES.length) {
      const delay = judgeStep === 0 ? 400 : 2200;
      const timer = setTimeout(() => {
        setJudgeStep((s) => s + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowButtons(true), 600);
      return () => clearTimeout(timer);
    }
  }, [judgeStep]);

  const handleAccept = useCallback(() => {
    setAccepted(true);
    if (!firedRef.current) {
      firedRef.current = true;
      fireConfetti();
    }
  }, []);

  if (accepted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 180 }}
        className="min-h-screen flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-b from-rose-blush to-white text-center"
      >
        {/* Big heart */}
        <motion.div
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-8xl mb-6 select-none"
        >
          💍
        </motion.div>

        <h1
          className="text-3xl font-bold text-wine-DEFAULT mb-3 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          She said Yes! 💕
        </h1>

        <p className="text-sm font-sans text-wine-light mb-6 italic">
          Case closed. Sentence accepted. Court dismissed. 🔨
        </p>

        {/* Personal message card */}
        <div
          className="w-full max-w-sm rounded-3xl border-2 border-gold-DEFAULT bg-parchment shadow-xl px-6 py-5 mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <p className="text-xs font-sans font-bold tracking-widest uppercase text-gold-dark mb-3 text-center">
            💌 A Message from Muhammad Ashar
          </p>
          <p className="text-wine-DEFAULT text-sm leading-relaxed italic">
            {LOVE_MESSAGE}
          </p>
        </div>

        {/* Engagement date */}
        <div className="px-4 py-2 rounded-full bg-rose-DEFAULT/10 border border-rose-DEFAULT/30">
          <p className="text-xs font-sans font-semibold text-rose-dark text-center">
            💕 Engaged: 27th February 2025 · Forever in session 💕
          </p>
        </div>

        {/* Floating hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['💕', '💖', '💗', '💓', '💘', '💝'].map((heart, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl select-none"
              style={{
                left: `${5 + i * 16}%`,
                top: `${8 + (i % 3) * 30}%`,
              }}
              animate={{ y: [0, -20, 0], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.5 }}
            >
              {heart}
            </motion.span>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col items-center justify-center px-5 py-8 bg-gradient-to-b from-rose-blush to-white"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-xs font-sans font-bold tracking-widest uppercase text-gold-dark mb-1">
          ⚖️ The Supreme Court of Hearts ⚖️
        </p>
        <h2
          className="text-2xl font-bold text-wine-DEFAULT"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          The Sentence
        </h2>
      </div>

      {/* Judge lines revealed one by one */}
      <div className="w-full max-w-sm mx-auto flex flex-col gap-3 mb-8">
        <AnimatePresence>
          {JUDGE_LINES.slice(0, judgeStep).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className={`rounded-2xl border px-4 py-3 shadow-sm ${
                i === JUDGE_LINES.length - 1
                  ? 'border-gold-DEFAULT bg-parchment font-bold text-center'
                  : 'border-rose-light bg-white/80'
              }`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {i === 0 && <span className="mr-2">🔨</span>}
              {i === 2 && <span className="mr-2">💍</span>}
              {i === JUDGE_LINES.length - 1 && (
                <span className="block text-xl mb-1">⚖️</span>
              )}
              <p className="text-wine-DEFAULT text-sm leading-relaxed italic">{line}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Accept / Reject buttons */}
      <AnimatePresence>
        {showButtons && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6 w-full"
          >
            {/* ACCEPT */}
            <motion.button
              ref={acceptRef}
              whileTap={{ scale: 0.95 }}
              onClick={handleAccept}
              className="px-10 py-4 rounded-full font-sans font-bold text-white text-lg shadow-xl active:scale-95 transition-transform"
              style={{
                background: 'linear-gradient(135deg, #FF6B9D, #D63384)',
                boxShadow: '0 4px 24px rgba(255, 107, 157, 0.5)',
                minWidth: 220,
              }}
            >
              Accept 💍
            </motion.button>

            {/* REJECT — escaping button */}
            <EscapingButton
              label="Reject 🙅‍♀️"
              className="px-10 py-4 rounded-full font-sans font-bold text-wine-DEFAULT text-lg border-2 border-wine-light bg-white shadow-md"
              avoidRef={acceptRef}
            />

            <p className="text-xs font-sans text-wine-light italic text-center mt-2 px-4">
              * This court strongly recommends acceptance 😇
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['💕', '💖', '💗'].map((heart, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl select-none"
            style={{ left: `${15 + i * 30}%`, top: `${15 + (i % 2) * 55}%` }}
            animate={{ y: [0, -14, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3.5 + i, repeat: Infinity, delay: i * 0.6 }}
          >
            {heart}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
