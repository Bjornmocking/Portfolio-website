import { Link } from 'react-router';
import type { ReactNode } from 'react';
import {
  PROJECT_CARD_TEXT as TEXT,
  TECH_KINDS,
  TECH_MAP_ID,
  TECH_MAP_TEXT,
  firstSentence,
  getProjectAchieved,
  getProjectSprints,
  getProjectTechniques,
  getTechKind,
} from '../content/index';
import type { Project } from '../content/index';
import { Tag } from './ui/Tag';

const CARD = 'press group flex h-full flex-col rounded-lg border border-border bg-surface p-5 hover:border-accent';

function CardTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="flex items-start justify-between gap-3 text-h3 font-semibold leading-snug text-text transition-colors duration-150 group-hover:text-accent">
      {children}
      <span aria-hidden="true" className="text-subtle transition-colors duration-150 group-hover:text-accent">→</span>
    </h3>
  );
}

function Row({ label, tall, children }: { label: string; tall?: boolean; children: ReactNode }) {
  return (
    <div className={`grid ${tall ? 'min-h-16' : 'min-h-11'} grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-x-3 border-t border-border py-2`}>
      <dt className="text-small text-subtle">{label}</dt>
      <dd className="flex flex-wrap gap-1.5 text-small text-text">{children}</dd>
    </div>
  );
}

/** Every project card has the same rows, so all cards are equally high (see ProjectGrid). */
export function ProjectCard({ project }: { project: Project }) {
  const sprints = getProjectSprints(project);
  const achieved = getProjectAchieved(project);
  return (
    <Link to={`/projecten/${project.slug}`} viewTransition className={CARD}>
      <CardTitle>{project.title}</CardTitle>
      <p className="mb-4 mt-2 text-small text-muted">{firstSentence(project.description)}</p>
      <dl className="-mb-2 mt-auto">
        <Row label={sprints.length > 1 ? TEXT.sprints : TEXT.sprint}>{sprints.join(', ')}</Row>
        <Row label={TEXT.techniques} tall>
          {getProjectTechniques(project).map(({ id, term, kind }) => {
            const { color } = getTechKind(kind);
            return (
              <span
                key={id}
                className="whitespace-nowrap rounded-sm border px-1.5 py-0.5 text-label font-medium tracking-normal"
                style={{ color, borderColor: `${color}55`, backgroundColor: `${color}12` }}
              >
                {term}
              </span>
            );
          })}
        </Row>
        {achieved.length > 0 ? (
          <Row label={TEXT.outcomes}>
            {achieved.map((id) => (
              <Tag key={id} id={id} />
            ))}
          </Row>
        ) : (
          <Row label={TEXT.builtIn}>
            {sprints.map((n) => (
              <Tag key={n} variant="neutral">
                Sprint {n}
              </Tag>
            ))}
          </Row>
        )}
      </dl>
    </Link>
  );
}

/** Link to the sphere on the home page, the same size as a project card so the grid has no gap. */
export function TechMapCard() {
  return (
    <Link to={`/#${TECH_MAP_ID}`} viewTransition className={CARD}>
      <CardTitle>{TECH_MAP_TEXT.link}</CardTitle>
      <p className="mb-4 mt-2 text-small text-muted">{TECH_MAP_TEXT.linkText}</p>
      <ul className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-4 text-small text-muted">
        {TECH_KINDS.map((k) => (
          <li key={k.id} className="flex items-center gap-2 leading-tight">
            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: k.color, boxShadow: `0 0 8px ${k.color}80` }} />
            {k.label}
          </li>
        ))}
      </ul>
    </Link>
  );
}

/** Fourth card on the home page: the projects that are not featured. */
export function MoreProjectsCard({ projects }: { projects: Project[] }) {
  return (
    <Link to="/projecten" viewTransition className={CARD}>
      <CardTitle>{TEXT.all}</CardTitle>
      <p className="mb-4 mt-2 text-small text-muted">{TEXT.allText}</p>
      <ul className="-mb-2 mt-auto">
        {projects.map((p) => (
          <li key={p.slug} className="flex min-h-10 items-center border-t border-border text-small text-text">
            {p.title}
          </li>
        ))}
      </ul>
    </Link>
  );
}

export function ProjectGrid({ projects, children }: { projects: Project[]; children?: ReactNode }) {
  return (
    <ul className="grid auto-rows-fr gap-4 md:grid-cols-2">
      {projects.map((p) => (
        <li key={p.slug} className="min-w-0">
          <ProjectCard project={p} />
        </li>
      ))}
      {children && <li className="min-w-0">{children}</li>}
    </ul>
  );
}
