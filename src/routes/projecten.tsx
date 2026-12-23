import { Link } from 'react-router';
import { NETWORK_TEXT, NEXT_STEPS, PROJECTS, getProjectOutcomes, getProjectSprints, getRelatedProjects } from '../content/index';
import { ProjectNetworkSection } from '../components/ProjectNetworkSection';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { NextStep } from '../components/ui/NextStep';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/projecten');

/** Featured projects first, otherwise the order of the content file. */
const ORDERED = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)];

export default function Projecten() {
  return (
    <div>
      <SectionHeading as="h1" eyebrow="Wat ik bouwde" title="Projecten" />
      <p className="-mt-2 mb-10 max-w-prose text-muted">
        Dit bouwde ik tijdens de minor. Per project lees je welk probleem ik wilde oplossen, hoe het werkt en wat ik ervan leerde.
      </p>
      <ProjectNetworkSection />
      <SectionHeading title={NETWORK_TEXT.listTitle} />
      <ItemList>
        {ORDERED.map((project) => {
          const sprints = getProjectSprints(project);
          const outcomes = getProjectOutcomes(project);
          const related = getRelatedProjects(project.slug);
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
              footer={
                related.length > 0 && (
                  <p className="flex flex-wrap items-center gap-x-4 px-1 pb-3 text-small text-subtle sm:hidden">
                    <span className="w-full">{NETWORK_TEXT.related}:</span>
                    {related.map((r) => (
                      <Link
                        key={r.project.slug}
                        to={`/projecten/${r.project.slug}`}
                        viewTransition
                        className="inline-flex min-h-11 items-center text-accent underline underline-offset-4"
                      >
                        {r.project.title}
                      </Link>
                    ))}
                  </p>
                )
              }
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
      <NextStep step={NEXT_STEPS.projects} />
    </div>
  );
}
