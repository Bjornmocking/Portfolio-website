import { PROJECTS, getProjectOutcomes, getProjectSprints } from '../content/index';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta('Projecten', 'Mijn losse projecten uit de minor Futureproof met AI!, als case studies.');

/** Featured projects first, otherwise the order of the content file. */
const ORDERED = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)];

export default function Projecten() {
  return (
    <div>
      <SectionHeading as="h1" eyebrow="Case studies" title="Projecten" />
      <p className="-mt-4 mb-10 max-w-prose text-muted">
        De losse projecten die ik tijdens de minor heb gebouwd. Elk project bundelt de stories uit verschillende sprints.
      </p>
      <ItemList>
        {ORDERED.map((project) => {
          const sprints = getProjectSprints(project);
          const outcomes = getProjectOutcomes(project);
          return (
            <ListItem
              key={project.slug}
              to={`/projecten/${project.slug}`}
              meta={
                <>
                  <span className="block">
                    {sprints.length > 1 ? 'Sprints' : 'Sprint'} {sprints.join(', ')}
                  </span>
                  {project.featured && <span className="block text-accent">Uitgelicht</span>}
                </>
              }
              title={project.title}
              description={project.description}
              aside={
                outcomes.length > 0 && (
                  <>
                    <span className="self-center text-small text-subtle">Past bij</span>
                    {outcomes.map((id) => (
                      <Tag key={id} id={id} variant="fitting" statusLabel={false} />
                    ))}
                  </>
                )
              }
            />
          );
        })}
      </ItemList>
    </div>
  );
}
