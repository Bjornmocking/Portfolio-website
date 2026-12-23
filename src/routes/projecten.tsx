import { Link } from 'react-router';
import { NEXT_STEPS, PROJECTS, TECH_MAP_ID, TECH_MAP_TEXT } from '../content/index';
import { ProjectGrid, TechMapCard } from '../components/ProjectCard';
import { NextStep } from '../components/ui/NextStep';
import { SectionHeading } from '../components/ui/SectionHeading';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/projecten');

/** Featured projects first, otherwise the order of the content file. */
const ORDERED = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)];

export default function Projecten() {
  return (
    <div>
      <SectionHeading as="h1" eyebrow="Wat ik bouwde" title="Projecten" />
      <p className="-mt-2 max-w-prose text-muted">
        Dit bouwde ik tijdens de minor. Per project lees je welk probleem ik wilde oplossen, hoe het werkt en wat ik ervan leerde.
      </p>
      <Link
        to={`/#${TECH_MAP_ID}`}
        viewTransition
        className="press mb-8 mt-2 inline-flex min-h-11 items-center text-small font-medium text-accent hover:text-accent-hover"
      >
        <span className="link-line">{TECH_MAP_TEXT.link}</span> <span aria-hidden="true" className="link-arrow ml-1">→</span>
      </Link>
      <h2 className="sr-only">Alle projecten</h2>
      <ProjectGrid projects={ORDERED}>
        <TechMapCard />
      </ProjectGrid>
      <NextStep step={NEXT_STEPS.projects} />
    </div>
  );
}
