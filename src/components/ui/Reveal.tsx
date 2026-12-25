import { useRef } from 'react';
import type { CSSProperties, ElementType, HTMLAttributes } from 'react';
import { useReveal } from '../../lib/use-reveal';

/**
 * Rises and fades in once when scrolled into view (see useReveal). Cards in a row pass their `index`,
 * so they follow each other; on a phone, where they are stacked, there is no delay.
 */
export function Reveal({
  as: Tag = 'div',
  index,
  children,
  ...rest
}: Omit<HTMLAttributes<HTMLElement>, 'style'> & {
  as?: ElementType;
  index?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, 'reveal', { rootMargin: '0px 0px -8% 0px' });

  return (
    <Tag ref={ref} style={index ? ({ '--reveal-i': index } as CSSProperties) : undefined} {...rest}>
      {children}
    </Tag>
  );
}
