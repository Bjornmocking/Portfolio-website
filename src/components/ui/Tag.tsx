import type { LearningOutcomeId } from '../../content/index';

/** Learning outcome badge. */
export function Tag({ id, children }: { id: LearningOutcomeId; children?: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-accent-muted px-1.5 py-0.5 text-xs font-semibold text-accent">
      {children ?? id}
    </span>
  );
}
