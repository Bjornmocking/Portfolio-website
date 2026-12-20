import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  ABOVE_LEVEL_MINIMUM,
  SITE,
  firstSentence,
  getProjectOutcomes,
  sprintShortTitle,
  getFeaturedProjects,
  getLatestSprints,
  getOutcomeProgress,
  getTotalAchieved,
} from '../content/index';
import { GeminiChatbot } from '../components/GeminiChatbot';
import { HomeSectionNav } from '../components/HomeSectionNav';
import { Button } from '../components/ui/Button';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/');

/** Old single-page anchors (/#tokens) mapped to their new page. */
const LEGACY_HASHES: Record<string, string> = {
  'zoeklijst-app': '/sprints/5#zoeklijst-app',
  tokens: '/sprints/5#tokens',
  dashboard: '/sprints/5#dashboard',
  'zoeklijst-demo': '/sprints/6#zoeklijst-demo',
  avg: '/sprints/6#avg',
  'ai-in-mijn-werk': '/sprints/6#ai-in-mijn-werk',
  'about-me-section': '/over-mij',
  'sprints-section': '/sprints',
  'learning-outcomes-section': '/leeruitkomsten',
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`sprint-card-${n}`, `/sprints/${n}`])),
};

export default function Home() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = LEGACY_HASHES[decodeURIComponent(hash.slice(1))];
    if (target) navigate(target, { replace: true });
  }, [hash, navigate]);

  const progress = getOutcomeProgress();
  const total = getTotalAchieved();

  return (
    <div>
      <section id="hero" className="pb-16 pt-4 sm:pb-24">
        <p className="mb-4 text-label font-medium uppercase text-subtle">{SITE.minorTitle}</p>
        <h1 className="text-display font-semibold text-text">{SITE.name}</h1>
        <p className="mt-6 max-w-prose text-h3 text-muted">{SITE.heroText}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/sprints">Bekijk de sprints</Button>
          <Button to="/over-mij#contact" variant="secondary">
            Contact
          </Button>
        </div>
      </section>

      <HomeSectionNav />

      <div className="space-y-20 pt-12 sm:space-y-24 sm:pt-16">
        <Reveal as="section">
          <div id="sprints" className="scroll-mt-28">
            <SectionHeading title="Laatste sprints" href="/sprints" />
            <ItemList>
              {getLatestSprints(3).map((sprint) => (
                <ListItem
                  key={sprint.number}
                  to={`/sprints/${sprint.number}`}
                  meta={
                    <>
                      <span className="block font-medium text-muted">Sprint {sprint.number}</span>
                      <span className="block">{sprint.period}</span>
                    </>
                  }
                  title={sprintShortTitle(sprint)}
                  description={firstSentence(sprint.summary)}
                  aside={sprint.demonstratedOutcomes.map((id) => (
                    <Tag key={id} id={id} />
                  ))}
                />
              ))}
            </ItemList>
          </div>
        </Reveal>

        <Reveal as="section">
          <div id="projecten" className="scroll-mt-28">
            <SectionHeading title="Uitgelichte projecten" href="/projecten" />
            <ItemList>
              {getFeaturedProjects().map((project) => {
                const outcomes = getProjectOutcomes(project);
                return (
                  <ListItem
                    key={project.slug}
                    to={`/projecten/${project.slug}`}
                    title={project.title}
                    description={project.description}
                    aside={outcomes.map((id) => (
                      <Tag key={id} id={id} variant="fitting" statusLabel={false} />
                    ))}
                  />
                );
              })}
            </ItemList>
          </div>
        </Reveal>

        <Reveal as="section">
          <div id="leeruitkomsten" className="scroll-mt-28">
            <SectionHeading title="Leeruitkomsten in één oogopslag" href="/leeruitkomsten" />
            <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
              {progress.map((p) => (
                <li key={p.id}>
                  <Tag id={p.id} />
                  <p className="mt-2 text-h2 font-semibold text-text">
                    {p.achieved}
                    <span className="text-body font-normal text-muted"> van {p.required}</span>
                  </p>
                  <p className="text-small text-subtle">{p.achieved >= p.required ? 'aangetoond' : `nog ${p.required - p.achieved} te gaan`}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-prose text-muted">
              Totaal {total} voldoendes
              {total < ABOVE_LEVEL_MINIMUM
                ? `, nog ${ABOVE_LEVEL_MINIMUM - total} te gaan voor Boven niveau.`
                : ', genoeg voor Boven niveau.'}{' '}
              Alleen beoordeelde voldoendes tellen mee.
            </p>
          </div>
        </Reveal>

        <Reveal as="section">
          <div id="chatbot" className="scroll-mt-28">
            <SectionHeading title="Vraag het de chatbot" />
            <GeminiChatbot />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
