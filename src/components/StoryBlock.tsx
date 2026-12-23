import { Suspense, lazy } from 'react';
import type { Story } from '../content/index';
import { Paragraphs } from './CaseStudy';
import { Disclosure } from './ui/Disclosure';
import { Tag } from './ui/Tag';
import { Term } from './glossary/ExplainedText';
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
      <Paragraphs text={story.summary} />
      {story.outcomes && story.outcomes.length > 0 && (
        <p className="flex flex-wrap items-center gap-1.5 text-small text-muted">
          {story.outcomesPrefix && <span>{story.outcomesPrefix}</span>}
          {story.outcomes.map((id) => (
            <Tag key={id} id={id} variant={story.outcomesPrefix ? 'fitting' : 'achieved'} statusLabel={!story.outcomesPrefix} />
          ))}
        </p>
      )}
      {(story.details || story.flow || story.chart) && (
        <Disclosure label="Lees meer">
          <div className="space-y-4">
            {story.flow && <p className="text-small text-muted">{story.flow.join(' → ')}</p>}
            {story.details && <Paragraphs text={story.details} />}
            {story.chart && (
              <Suspense fallback={<div className="h-80" aria-hidden="true" />}>
                <ShareBarChart chart={story.chart} />
              </Suspense>
            )}
          </div>
        </Disclosure>
      )}
    </article>
  );
}
