import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { useReveal } from '../../lib/use-reveal';

/**
 * A number that counts up when it comes into view. CSS does the counting (see `.count-up`), so the
 * prerendered page shows the right number without JS; screen readers only get the final number.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useReveal(ref, 'count', { threshold: 0.6 });

  return (
    <span className="relative inline-block tabular-nums">
      <span className="sr-only">{value}</span>
      <span
        ref={ref}
        aria-hidden="true"
        className="count-up inline-block"
        // The width is reserved, so nothing shifts while counting.
        style={{ '--to': value, minWidth: `${String(value).length}ch` } as CSSProperties}
      />
    </span>
  );
}
