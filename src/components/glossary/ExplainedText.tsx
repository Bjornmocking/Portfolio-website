// Running text in which difficult words can be clicked for a one-sentence explanation.
import { useEffect, useId, type ReactNode } from 'react';
import { GLOSSARY_TEXT, getGlossaryEntry, type GlossaryEntry } from '../../content/index';
import { splitTerms } from '../../lib/glossary';
import { closeTerm, toggleTerm, useTermOpen } from './GlossaryPopover';

// Looks like the text around it. A button is always one box, so a word of two parts moves to the next line as a whole.
const TERM_CLASS =
  'relative cursor-pointer text-left [text-transform:inherit] underline decoration-accent decoration-dotted underline-offset-4 transition-colors duration-150 hover:text-accent';

function TermButton({ entry, children, className = '' }: { entry: GlossaryEntry; children: ReactNode; className?: string }) {
  const key = useId();
  const expanded = useTermOpen(key);

  useEffect(() => () => closeTerm(key), [key]);

  return (
    <button
      type="button"
      className={`${TERM_CLASS} ${className}`}
      aria-expanded={expanded}
      onClick={(e) => toggleTerm({ id: key, entry, anchor: e.currentTarget })}
      // Focus that moves to another element, for example into a menu that opens.
      onBlur={(e) => {
        if (e.relatedTarget) closeTerm(key);
      }}
    >
      {children}
      <span className="sr-only select-none"> {GLOSSARY_TEXT.hint}</span>
    </button>
  );
}

/** One glossary entry by id, for example on a technique chip. Unknown ids show the children as plain content. */
export function Term({ id, children, className }: { id: string; children?: ReactNode; className?: string }) {
  const entry = getGlossaryEntry(id);
  if (!entry) return <>{children}</>;
  return (
    <TermButton entry={entry} className={className}>
      {children ?? entry.term}
    </TermButton>
  );
}

// Punctuation that touches a word must not end up alone on the next line.
const BEFORE = /[([{"'‘“]+$/;
const AFTER = /^[.,;:!?)\]}"'’”…-]+/;

export function ExplainedText({ text, skip }: { text: string; skip?: Set<string> }) {
  const parts = splitTerms(text, skip);
  const before = parts.map(() => '');
  const after = parts.map(() => '');
  const plain = parts.map((part) => (typeof part === 'string' ? part : ''));

  parts.forEach((part, i) => {
    if (typeof part === 'string') return;
    before[i] = plain[i - 1]?.match(BEFORE)?.[0] ?? '';
    if (before[i]) plain[i - 1] = plain[i - 1].slice(0, -before[i].length);
    after[i] = plain[i + 1]?.match(AFTER)?.[0] ?? '';
    if (after[i]) plain[i + 1] = plain[i + 1].slice(after[i].length);
  });

  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === 'string') return plain[i];
        const word = (
          <TermButton key={i} entry={part.entry}>
            {part.text}
          </TermButton>
        );
        if (!before[i] && !after[i]) return word;
        return (
          <span key={i} className="whitespace-nowrap">
            {before[i]}
            {word}
            {after[i]}
          </span>
        );
      })}
    </>
  );
}
