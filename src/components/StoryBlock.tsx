import type { Story } from '../content/index';
import { Tag } from './ui/Tag';
import { ShareBarChart } from './ShareBarChart';

const TYPE_LABELS: Record<Story['type'], string> = {
  research: 'Research story',
  user: 'User story',
  learning: 'Learning story',
};

/** One story with an optional "Lees meer" disclosure. The anchor stays as element id. */
export function StoryBlock({ story }: { story: Story }) {
  return (
    <article id={story.anchor ?? story.id} className="scroll-mt-24 space-y-2">
      <p className="text-xs text-muted">{TYPE_LABELS[story.type]}</p>
      <h3 className="text-lg font-semibold">{story.title}</h3>
      <p className="whitespace-pre-line">{story.summary}</p>
      {story.screenshotPlaceholder && <p className="text-sm text-muted">{story.screenshotPlaceholder}</p>}
      {story.outcomes && story.outcomes.length > 0 && (
        <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {story.outcomesPrefix && <span>{story.outcomesPrefix}</span>}
          {story.outcomes.map((id) => (
            <Tag key={id} id={id} />
          ))}
        </p>
      )}
      {(story.details || story.flow || story.chart) && (
        <details>
          <summary className="cursor-pointer text-accent">Lees meer</summary>
          <div className="mt-3 space-y-3">
            {story.flow && <p className="text-sm text-muted">{story.flow.join(' → ')}</p>}
            {story.details && <p className="whitespace-pre-line">{story.details}</p>}
            {story.chart && <ShareBarChart chart={story.chart} />}
          </div>
        </details>
      )}
    </article>
  );
}
