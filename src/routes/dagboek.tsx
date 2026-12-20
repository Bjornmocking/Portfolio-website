import { Link } from 'react-router';
import { getProject, getProjectEvidence, getProjectStories } from '../content/index';
import { EvidenceList } from '../components/EvidenceList';
import { StoryBlock } from '../components/StoryBlock';
import { pageMeta } from '../lib/meta';

const project = getProject('dagboekje')!;

export const meta = () => pageMeta('Dagboek', project.description);

export default function Dagboek() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Dagboek</h1>
      <p className="max-w-prose">{project.description}</p>
      {getProjectStories(project).map(({ story }) => (
        <StoryBlock key={story.id} story={story} />
      ))}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Bekijk het dagboekje</h2>
        <EvidenceList links={getProjectEvidence(project)} />
      </section>
      <p className="text-sm text-muted">
        Meer over dit project: <Link to={`/projecten/${project.slug}`} className="text-accent underline">case study</Link>.
      </p>
    </div>
  );
}
