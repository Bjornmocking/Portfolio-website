import type { ReactNode } from 'react';
import type { LearningOutcomeId } from '../../content/index';

export type TagVariant = 'achieved' | 'submitted' | 'fitting' | 'neutral';

const STYLES: Record<TagVariant, string> = {
  achieved: 'border-accent/50 bg-accent-soft text-accent shadow-[0_0_10px] shadow-accent/25',
  submitted: 'border-dashed border-muted text-muted',
  fitting: 'border-dotted border-subtle text-muted',
  neutral: 'border-border text-muted',
};

const STATUS_TEXT: Partial<Record<TagVariant, string>> = {
  submitted: 'ingediend',
  fitting: 'past bij',
};

/**
 * Learning outcome badge. Only `achieved` uses the accent color; the other
 * variants differ in border style and carry a text label, not just color.
 */
export function Tag({
  id,
  variant = 'achieved',
  statusLabel = true,
  children,
}: {
  id?: LearningOutcomeId;
  variant?: TagVariant;
  /** Append the status text (e.g. "ingediend") for non-achieved variants. */
  statusLabel?: boolean;
  children?: ReactNode;
}) {
  const status = statusLabel ? STATUS_TEXT[variant] : undefined;
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-sm border px-1.5 py-0.5 text-label font-semibold ${STYLES[variant]}`}
    >
      {children ?? id}
      {status && <span className="font-normal">· {status}</span>}
    </span>
  );
}
