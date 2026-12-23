import { Suspense, lazy } from 'react';
import type { Story } from '../content/index';
import { Tag } from './ui/Tag';
import { ExplainedText, Term } from './glossary/ExplainedText';
// Recharts is large: load it only on pages that show a chart.
const ShareBarChart = lazy(() => import('./ShareBarChart').then((m) => ({ default: m.ShareBarChart })));

const TYPE_LABELS: Record<Story['type'], string> = {
  research: 'Research story',
  user: 'User story',
  learning: 'Learning story',
};

/** One story with an optional "Lees meer" disclosure. The anchor stays as element id. */
export function StoryBlock({ story }: { story: Story }) {
  return (
    <article id={story.anchor ?? story.id} className="scroll-mt-24 space-y-3">
      <p className="text-label font-medium uppercase text-subtle">
        <Term id={`${story.type}-story`}>{TYPE_LABELS[story.type]}</Term>
      </p>
      <h3 className="text-h3 font-semibold text-text">{story.title}</h3>
      <p className="max-w-prose whitespace-pre-line text-muted">
        <ExplainedText text={story.summary} />
      </p>
      {story.outcomes && story.outcomes.length > 0 && (
        <p className="flex flex-wrap items-center gap-1.5 text-small text-muted">
          {story.outcomesPrefix && <span>{story.outcomesPrefix}</span>}
          {story.outcomes.map((id) => (
            <Tag key={id} id={id} variant={story.outcomesPrefix ? 'fitting' : 'achieved'} statusLabel={!story.outcomesPrefix} />
          ))}
        </p>
      )}
      {(story.details || story.flow || story.chart) && (
        <details className="group/details">
          <summary className="inline-flex min-h-8 cursor-pointer items-center text-small text-accent transition-colors duration-150 hover:text-accent-hover">
            Lees meer
          </summary>
          <div className="mt-3 space-y-4 border-l border-border pl-4">
            {story.flow && <p className="text-small text-muted">{story.flow.join(' → ')}</p>}
            {story.details && (
              <p className="max-w-prose whitespace-pre-line text-muted">
                <ExplainedText text={story.details} />
              </p>
            )}
            {story.chart && (
              <Suspense fallback={<div className="h-80" aria-hidden="true" />}>
                <ShareBarChart chart={story.chart} />
              </Suspense>
            )}
          </div>
        </details>
      )}
    </article>
  );
}
