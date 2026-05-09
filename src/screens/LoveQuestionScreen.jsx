import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Judge from '../components/Judge';
import EscapingButton from '../components/EscapingButton';

const DIALOGUE =
  "Shanzay Malik — before this court proceeds further, you must answer one critical question. And remember, you are under oath. Do you love Muhammad Ashar?";

export default function LoveQuestionScreen({ onYes }) {
  const [typingDone, setTypingDone] = useState(false);
  const yesRef = useRef(null);

  const handleDone = useCallback(() => {
    setTypingDone(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col items-center justify-center px-5 py-8 bg-gradient-to-b from-rose-blush to-white"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-6"
      >
        <p className="text-xs font-sans font-bold tracking-widest uppercase text-gold-dark mb-1">
          ⚖️ The Supreme Court of Hearts ⚖️
        </p>
        <h2
          className="text-xl font-bold text-wine-DEFAULT"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          The Question
        </h2>
      </motion.div>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['💕', '💖', '💗'].map((heart, i) => (
          <motion.span
            key={i}
            className="absolute text-xl select-none"
            style={{
              left: `${15 + i * 30}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{ y: [0, -12, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
          >
            {heart}
          </motion.span>
        ))}
      </div>

      {/* Judge */}
      <div className="w-full relative z-10">
        <Judge key="love-q" dialogue={DIALOGUE} onDone={handleDone} />
      </div>

      {/* Buttons */}
      {typingDone && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-center gap-6 w-full"
        >
          {/* YES button */}
          <motion.button
            ref={yesRef}
            whileTap={{ scale: 0.95 }}
            onClick={onYes}
            className="px-10 py-4 rounded-full font-sans font-bold text-white text-lg shadow-xl active:scale-95 transition-transform"
            style={{
              background: 'linear-gradient(135deg, #FF6B9D, #D63384)',
              boxShadow: '0 4px 24px rgba(255, 107, 157, 0.5)',
              minWidth: 200,
            }}
          >
            Yes, I do 💕
          </motion.button>

          {/* NO escaping button */}
          <EscapingButton
            label="No 🙅‍♀️"
            className="px-10 py-4 rounded-full font-sans font-bold text-wine-DEFAULT text-lg border-2 border-wine-light bg-white shadow-md"
            avoidRef={yesRef}
          />

          <p className="text-xs font-sans text-wine-light italic text-center mt-2 px-4">
            * The court strongly advises truthful testimony 😇
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
