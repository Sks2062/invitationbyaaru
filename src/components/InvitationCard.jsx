import { useEffect, useRef } from 'react';
import CardArt from './CardArt.jsx';
import useMediaQuery from '../useMediaQuery.js';
import { wedding } from '../config.js';

// A short shower of petals as the card arrives.
function Shower() {
  return (
    <div className="shower" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <i key={i} style={{
          left: `${(i * 37) % 100}%`,
          animationDelay: `${0.2 + ((i * 7) % 28) * 0.065}s`,
          animationDuration: `${2.4 + (i % 5) * 0.35}s`,
          '--drift': `${((i % 7) - 3) * 22}px`,
        }} />
      ))}
    </div>
  );
}

export default function InvitationCard({ animate, onReplay }) {
  const cardRef = useRef(null);
  const wide = useMediaQuery('(orientation: landscape) and (max-height: 540px)');
  const phone = useMediaQuery('(orientation: portrait) and (max-width: 600px)');
  let layout = 'tall';
  if (wide) layout = 'wide';
  else if (phone) layout = 'phone';

  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className={`reveal${animate ? ' reveal--animate' : ''}`}>
      <article className="card" ref={cardRef} tabIndex={-1} aria-label="Wedding invitation">
        <CardArt layout={layout} />
      </article>
      {animate && <Shower />}
      <div className="actions">
        {wedding.mapUrl && (
          <a className="button button--map" href={wedding.mapUrl} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.500A7.500 7.500 0 0 0 12 2Zm0 10.200a2.700 2.700 0 1 1 0-5.400 2.700 2.700 0 0 1 0 5.400Z" />
            </svg>
            Map Location
          </a>
        )}
        {onReplay && (
          <button type="button" className="button replay" onClick={onReplay}>
            Replay animation
          </button>
        )}
      </div>
    </section>
  );
}
