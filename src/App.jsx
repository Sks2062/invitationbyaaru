import { useCallback, useEffect, useState } from 'react';
import Bubbles from './components/Bubbles.jsx';
import FallingFlowers from './components/FallingFlowers.jsx';
import Intro from './components/Intro.jsx';
import InvitationCard from './components/InvitationCard.jsx';
import useReducedMotion from './useReducedMotion.js';
import { wedding } from './config.js';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [flash, setFlash] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [run, setRun] = useState(0); // changes on replay to restart the intro

  const showCard = reducedMotion || revealed;

  useEffect(() => {
    document.title = `${wedding.name} | Wedding Invitation`;
  }, []);

  // If someone turns on reduced motion mid-animation, stay on the card.
  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      setFlash(false);
    }
  }, [reducedMotion]);

  const startFlash = useCallback(() => setFlash(true), []);
  const reveal = useCallback(() => setRevealed(true), []);
  const skip = useCallback(() => {
    setFlash(false);
    setSkipped(true);
    setRevealed(true);
  }, []);
  const replay = () => {
    setFlash(false);
    setRevealed(false);
    setSkipped(false);
    setRun((n) => n + 1);
  };

  return (
    <main className="app">
      {showCard ? (
        <InvitationCard animate={!reducedMotion && !skipped} onReplay={reducedMotion ? null : replay} />
      ) : (
        <Intro key={run} onFlash={startFlash} onDone={reveal} onSkip={skip} />
      )}
      {showCard && !reducedMotion && (
        <>
          <Bubbles />
          <FallingFlowers />
        </>
      )}
      {flash && !reducedMotion && (
        <div className="flash" aria-hidden="true" onAnimationEnd={() => setFlash(false)} />
      )}
    </main>
  );
}
