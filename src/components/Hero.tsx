import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { SITE, firstSentence } from '../content/index';
import { Button } from './ui/Button';

/** The reveal plays once per visit, not again after navigating back to the home page. */
let played = false;

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export function Hero() {
  // True on the first render, also in the prerendered HTML, so hydration matches.
  const [rise] = useState(() => !played);
  useEffect(() => {
    played = true;
  }, []);

  const [first, ...rest] = SITE.name.split(' ');
  const intro = firstSentence(SITE.heroText);
  const remainder = SITE.heroText.slice(intro.length).trim();

  return (
    <section id="hero" data-hero={rise ? 'rise' : undefined} className="pb-10 pt-4 sm:pb-12">
      <p className="mb-4 text-label font-medium uppercase text-subtle">
        <span className="hero-mask">
          <span className="hero-rise" style={order(0)}>{SITE.minorTitle}</span>
        </span>
      </p>
      <h1 className="text-display font-semibold text-text">
        {[first, rest.join(' ')].map((word, i) => (
          <span key={word}>
            {i > 0 && ' '}
            <span className="hero-mask hero-mask-word">
              <span className="hero-rise" style={order(i + 1)}>{word}</span>
            </span>
          </span>
        ))}
      </h1>
      <div className="mt-6 max-w-[46rem] text-lead font-medium">
        <p className="text-muted">
          <span className="hero-mask">
            <span className="hero-rise" style={order(3)}>{intro}</span>
          </span>
        </p>
        <p className="text-text">
          <span className="hero-mask">
            <span className="hero-rise" style={order(4)}>{remainder}</span>
          </span>
        </p>
      </div>
      <div className="mt-8">
        <div className="hero-mask hero-mask-room">
          <div className="hero-rise flex flex-wrap gap-3" style={order(5)}>
            <Button to="/sprints">Bekijk de sprints</Button>
            <Button to="/over-mij#contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
