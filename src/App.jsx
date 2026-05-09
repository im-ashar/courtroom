import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroScreen from './screens/IntroScreen';
import LoveQuestionScreen from './screens/LoveQuestionScreen';
import QuizScreen from './screens/QuizScreen';
import VerdictScreen from './screens/VerdictScreen';
import FinalScreen from './screens/FinalScreen';

const SCREENS = {
  INTRO: 'intro',
  LOVE_QUESTION: 'love_question',
  QUIZ: 'quiz',
  VERDICT: 'verdict',
  FINAL: 'final',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.INTRO);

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
          <QuizScreen key="quiz" onComplete={() => setScreen(SCREENS.VERDICT)} />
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
