import { Link } from 'react-router';
import type { ReactNode } from 'react';

/** Section title with optional small eyebrow label and a "Bekijk alles" link. */
export function SectionHeading({
  eyebrow,
  title,
  as: Heading = 'h2',
  href,
  hrefLabel = 'Bekijk alles',
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  href?: string;
  hrefLabel?: string;
  id?: string;
}) {
  const size = Heading === 'h1' ? 'text-h1' : Heading === 'h3' ? 'text-h3' : 'text-h2';
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div>
        {eyebrow && <p className="mb-2 text-label font-medium uppercase text-subtle">{eyebrow}</p>}
        <Heading id={id} className={`${size} font-semibold text-text`}>
          {title}
        </Heading>
      </div>
      {href && (
        <Link
          to={href}
          viewTransition
          className="shrink-0 py-2 text-small text-accent transition-colors duration-150 hover:text-accent-hover"
        >
          {hrefLabel} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
