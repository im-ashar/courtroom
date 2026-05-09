import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '../data/questions';
import Judge from '../components/Judge';
import QuizQuestion from '../components/QuizQuestion';
import ProgressBar from '../components/ProgressBar';

export default function QuizScreen({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showReaction, setShowReaction] = useState(false);
  const [reactionDone, setReactionDone] = useState(false);
  const [collectedAnswers, setCollectedAnswers] = useState([]);
  const reactionRef = useRef(null);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleAnswer = useCallback((optIdx, customText) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(optIdx);
    const answerText = customText ?? currentQuestion.options[optIdx];
    setCollectedAnswers((prev) => [
      ...prev,
      { question: currentQuestion.question, answer: answerText },
    ]);
    setShowReaction(true);
    setReactionDone(false);
    setTimeout(() => {
      reactionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }, [selectedIndex, currentQuestion]);

  const handleReactionDone = useCallback(() => {
    setReactionDone(true);
  }, []);

  const handleNext = useCallback(() => {
    if (!reactionDone) return;
    if (isLastQuestion) {
      onComplete(collectedAnswers);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setShowReaction(false);
      setReactionDone(false);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  }, [reactionDone, isLastQuestion, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col px-5 py-6 bg-gradient-to-b from-rose-blush to-white"
    >
      {/* Header */}
      <div className="text-center mb-4">
        <p className="text-xs font-sans font-bold tracking-widest uppercase text-gold-dark mb-0.5">
          ⚖️ The Supreme Court of Hearts ⚖️
        </p>
        <h2
          className="text-lg font-bold text-wine-DEFAULT"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Cross-Examination
        </h2>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <ProgressBar current={currentIndex} total={questions.length} />
      </div>

      {/* Question area */}
      <div className="flex-1 pb-4">
        <AnimatePresence mode="wait">
          <QuizQuestion
            key={currentIndex}
            question={currentQuestion}
            onAnswer={handleAnswer}
            answered={selectedIndex !== null}
            selectedIndex={selectedIndex}
          />
        </AnimatePresence>

        {/* Judge reaction */}
        <AnimatePresence>
          {showReaction && (
            <motion.div
              ref={reactionRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <Judge
                key={`reaction-${currentIndex}`}
                dialogue={currentQuestion.judgeReaction}
                onDone={handleReactionDone}
              />

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: reactionDone ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                onClick={handleNext}
                disabled={!reactionDone}
                className="mt-6 w-full max-w-sm mx-auto block px-6 py-4 rounded-full font-sans font-bold text-white text-base shadow-lg active:scale-95 transition-transform"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D, #D63384)',
                  boxShadow: '0 4px 20px rgba(255, 107, 157, 0.4)',
                }}
              >
                {isLastQuestion ? 'Proceed to Verdict 🔨' : 'Next Question →'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
