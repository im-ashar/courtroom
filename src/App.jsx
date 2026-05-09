import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroScreen from './screens/IntroScreen';
import LoveQuestionScreen from './screens/LoveQuestionScreen';
import QuizScreen from './screens/QuizScreen';
import VerdictScreen from './screens/VerdictScreen';
import FinalScreen from './screens/FinalScreen';
import { sendAnswers } from './services/emailService';

const SCREENS = {
  INTRO: 'intro',
  LOVE_QUESTION: 'love_question',
  QUIZ: 'quiz',
  VERDICT: 'verdict',
  FINAL: 'final',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.INTRO);

  const handleQuizComplete = useCallback((answers) => {
    setScreen(SCREENS.VERDICT);
    // Fire and forget — send answers to email in background
    sendAnswers(answers).catch(() => {
      // Silent fail — don't interrupt the experience if email fails
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: '#FFF0F5' }}>
      <AnimatePresence mode="wait">
        {screen === SCREENS.INTRO && (
          <IntroScreen key="intro" onNext={() => setScreen(SCREENS.LOVE_QUESTION)} />
        )}
        {screen === SCREENS.LOVE_QUESTION && (
          <LoveQuestionScreen key="love" onYes={() => setScreen(SCREENS.QUIZ)} />
        )}
        {screen === SCREENS.QUIZ && (
          <QuizScreen key="quiz" onComplete={handleQuizComplete} />
        )}
        {screen === SCREENS.VERDICT && (
          <VerdictScreen key="verdict" onNext={() => setScreen(SCREENS.FINAL)} />
        )}
        {screen === SCREENS.FINAL && (
          <FinalScreen key="final" />
        )}
      </AnimatePresence>
    </div>
  );
}
