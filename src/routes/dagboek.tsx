import { getProject, getProjectEvidence, getSprint, sprintShortTitle } from '../content/index';
import { EvidenceList } from '../components/EvidenceList';
import { Button } from '../components/ui/Button';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { pageMeta } from '../lib/meta';

const project = getProject('dagboekje')!;
const evidence = getProjectEvidence(project);
const liveApp = evidence.find((l) => l.type === 'app');
const sourceCode = evidence.find((l) => l.type === 'code');
const sprints = [1, 2].flatMap((n) => {
  const sprint = getSprint(n);
  return sprint ? [sprint] : [];
});

export const meta = () => pageMeta('Dagboek', project.description);

export default function Dagboek() {
  return (
    <div className="space-y-16">
      <header>
        <SectionHeading as="h1" eyebrow="Oefenproject" title="Dagboek" />
        <p className="-mt-4 max-w-prose text-h3 text-muted">{project.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {liveApp && <Button href={liveApp.url}>Open het dagboek</Button>}
          {sourceCode && (
            <Button href={sourceCode.url} variant="secondary">
              Bekijk de code op GitHub
            </Button>
          )}
        </div>
      </header>

      <Reveal as="section" className="space-y-6">
        <SectionHeading as="h2" title="Wat het is" />
        <div className="max-w-prose space-y-4 text-muted">
          <p>
            Het dagboekje is mijn eerste oefening in vibe-coden: zelf een kleine AI-applicatie bouwen en live
            publiceren zonder te kunnen programmeren. Het heeft dagvragen, een AI-spreuk via Gemini en een Excel-export.
          </p>
          <p>
            In sprint 2 bleek dat het dagboekje niets opsloeg: na een refresh was alle data weg. Daarom ben ik
            overgestapt op een database met Supabase, aansluitend op de lesstof.
          </p>
        </div>
      </Reveal>

      <Reveal as="section">
        <SectionHeading as="h2" title="Bewijsstukken" />
        <EvidenceList links={evidence} />
      </Reveal>

      <Reveal as="section">
        <SectionHeading as="h2" title="Terug te vinden in" href={`/projecten/${project.slug}`} hrefLabel="Case study" />
        <ItemList>
          {sprints.map((sprint) => (
            <ListItem
              key={sprint.number}
              to={`/sprints/${sprint.number}`}
              meta={<span className="block font-medium text-muted">Sprint {sprint.number}</span>}
              title={sprintShortTitle(sprint)}
              description={sprint.period}
            />
          ))}
        </ItemList>
      </Reveal>
    </div>
  );
}
