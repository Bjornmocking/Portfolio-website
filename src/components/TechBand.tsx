import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import { TECH_BAND_TEXT as TEXT, TECH_NODES } from '../content/index';

/** Techniques and services, not who it was made for. */
const NAMES = TECH_NODES.filter((n) => n.kind !== 'for').map((n) => n.label);

/**
 * Endless band with names. Two identical halves move half their width, so the loop has no seam.
 * Hidden from screen readers: the sphere further down has the same names in a text list.
 */
export function TechBand({ className = '' }: { className?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`flex h-14 items-center border-y border-border ${className}`}>
      <div
        aria-hidden="true"
        className="band-view min-w-0 flex-1"
        onPointerUp={(e) => e.pointerType === 'touch' && setPaused((p) => !p)}
      >
        {/* The duration follows from the number of names, so the speed stays the same when one is added. */}
        <div className="band-track flex w-max" data-paused={paused || undefined} style={{ '--band-names': NAMES.length } as CSSProperties}>
          {[0, 1].map((half) => (
            <ul key={half} className={`flex ${half ? 'motion-reduce:hidden' : ''}`}>
              {NAMES.map((name) => (
                <li key={name} className="flex items-center gap-4 whitespace-nowrap pr-4 text-small text-muted">
                  {name}
                  <span className="size-1 rounded-full bg-subtle" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? TEXT.play : TEXT.pause}
        className="press inline-flex size-11 shrink-0 items-center justify-center rounded-md text-subtle hover:text-accent motion-reduce:hidden"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>
    </div>
  );
}
