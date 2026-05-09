import { useEffect, useRef } from 'react';

/**
 * Typewriter effect hook — reveals text character by character.
 * @param {string} text - The full text to reveal
 * @param {number} speed - Ms per character (default 35)
 * @param {function} onDone - Called when typing is complete
 */
export function useTypewriter(text, speed = 35, onDone) {
  const indexRef = useRef(0);
  const outputRef = useRef('');
  const setterRef = useRef(null);

  useEffect(() => {
    outputRef.current = '';
    indexRef.current = 0;

    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        outputRef.current += text[indexRef.current];
        indexRef.current++;
        if (setterRef.current) setterRef.current(outputRef.current);
      } else {
        clearInterval(interval);
        if (onDone) onDone();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onDone]);

  return setterRef;
}
