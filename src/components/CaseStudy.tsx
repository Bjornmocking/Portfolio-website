import type { ReactNode } from 'react';
import { ExplainedText } from './glossary/ExplainedText';
import { SectionHeading } from './ui/SectionHeading';
import { isFilled } from '../content/index';
import { splitTerms } from '../lib/glossary';
import type { SprintReflection } from '../content/types';

/** Splits text on blank lines into paragraphs, keeping single line breaks. */
export function Paragraphs({ text, className = '' }: { text: string; className?: string }) {
  const paragraphs = text.split('\n\n');
  // A word is explained once per text: each paragraph skips what an earlier one already explains.
  const explained = (end: number) =>
    new Set(splitTerms(paragraphs.slice(0, end).join('\n\n')).flatMap((p) => (typeof p === 'string' ? [] : [p.entry.id])));
  return (
    <div className={`max-w-prose space-y-4 text-muted ${className}`}>
      {paragraphs.map((paragraph, i) => (
        <p key={i} className="whitespace-pre-line">
          <ExplainedText text={paragraph} skip={explained(i)} />
        </p>
      ))}
    </div>
  );
}

/** Case-study section with a heading and a stable anchor id. */
export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-border pt-12">
      <SectionHeading id={`${id}-heading`} title={title} />
      {children}
    </section>
  );
}

/** Page header: eyebrow, h1 and lead. The lead carries the "doel" anchor. */
export function CaseHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mb-14">
      <p className="mb-3 text-small text-subtle">{eyebrow}</p>
      <h1 className="max-w-prose text-h1 font-semibold text-text">{title}</h1>
      <p id="doel" className="mt-5 max-w-prose scroll-mt-24 text-muted">
        {typeof lead === 'string' ? <ExplainedText text={lead} /> : lead}
      </p>
      {children}
    </header>
  );
}

export interface TocItem {
  id: string;
  label: string;
}

/** Two-column layout with a sticky "Op deze pagina" list from 1024px. */
export function CaseLayout({ toc, children }: { toc: TocItem[]; children: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_11rem] lg:gap-12">
      <div className="min-w-0 space-y-14">{children}</div>
      <nav aria-label="Op deze pagina" className="hidden lg:block">
        <div className="sticky top-24">
          <p className="mb-3 text-label font-medium uppercase text-subtle">Op deze pagina</p>
          <ul className="space-y-2 text-small">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-muted transition-colors duration-150 hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

const REFLECTION_LABELS = [
  ['learned', 'Wat ik leerde'],
  ['keep', 'Wat ik behoud'],
  ['change', 'Wat ik anders ga doen'],
] as const;

/** Learned / keep / change list; parts without text are skipped. */
export function ReflectionList({ reflection }: { reflection: SprintReflection }) {
  return (
    <dl className="max-w-prose space-y-6">
      {REFLECTION_LABELS.filter(([key]) => isFilled(reflection[key])).map(([key, label]) => (
        <div key={key}>
          <dt className="text-label font-medium uppercase text-subtle">{label}</dt>
          <dd className="mt-1 text-muted">
            <ExplainedText text={reflection[key] ?? ''} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
