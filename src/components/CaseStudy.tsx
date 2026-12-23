import type { ReactNode } from 'react';
import { ExplainedText } from './glossary/ExplainedText';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { isFilled } from '../content/index';
import { splitTerms } from '../lib/glossary';
import { toBlocks } from '../lib/text-blocks';
import type { SprintReflection } from '../content/types';

/** Content text as readable blocks: short paragraphs, small headings and real lists (see lib/text-blocks). */
export function Paragraphs({ text, className = '' }: { text: string; className?: string }) {
  const blocks = toBlocks(text);
  // A word is explained once per text: each block skips what an earlier one already explains.
  const seen = new Set<string>();
  const explain = (part: string) => {
    const skip = new Set(seen);
    splitTerms(part, skip).forEach((p) => typeof p !== 'string' && seen.add(p.entry.id));
    return <ExplainedText text={part} skip={skip} />;
  };
  return (
    <div className={`max-w-prose space-y-4 text-muted ${className}`}>
      {blocks.map((block, i) => {
        if (block.kind === 'heading') return <p key={i} className="pt-2 font-medium text-text first:pt-0">{block.text}</p>;
        if (block.kind === 'text') return <p key={i}>{explain(block.text)}</p>;
        const List = block.kind === 'steps' ? 'ol' : 'ul';
        return (
          <List key={i} className={`space-y-2 pl-5 marker:text-accent ${block.kind === 'steps' ? 'list-decimal' : 'list-disc'}`}>
            {block.items.map((item, j) => (
              <li key={j}>{explain(item)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

/** Case-study section with a heading and a stable anchor id. */
export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-border pt-8 sm:pt-12">
      <SectionHeading id={`${id}-heading`} title={title} />
      {children}
    </Reveal>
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
    <header className="mb-10 sm:mb-14">
      <p className="mb-3 text-label font-medium uppercase text-subtle">{eyebrow}</p>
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
      <div className="min-w-0 space-y-10 sm:space-y-14">{children}</div>
      <nav aria-label="Op deze pagina" className="hidden lg:block">
        <div className="sticky top-24">
          <p className="mb-3 text-label font-medium uppercase text-subtle">Op deze pagina</p>
          <ul className="text-small">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="press inline-block py-1 text-muted hover:text-accent">
                  <span className="link-line">{item.label}</span>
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

/** Learned / keep / change list; parts without text are skipped. The section title already says "Wat ik leerde". */
export function ReflectionList({ reflection }: { reflection: SprintReflection }) {
  return (
    <dl className="max-w-prose space-y-6">
      {REFLECTION_LABELS.filter(([key]) => isFilled(reflection[key])).map(([key, label]) => (
        <div key={key}>
          <dt className={key === 'learned' ? 'sr-only' : 'mb-1 font-medium text-text'}>{label}</dt>
          <dd>
            <Paragraphs text={reflection[key] ?? ''} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
