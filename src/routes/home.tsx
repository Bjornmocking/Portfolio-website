import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  CHAT_TEXT,
  SITE,
  firstSentence,
  getProjectOutcomes,
  getProjectSprints,
  sprintShortTitle,
  getFeaturedProjects,
  getLatestSprints,
} from '../content/index';
import { OutcomeCards } from '../components/OutcomeCards';
import { WhatIsThis } from '../components/WhatIsThis';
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
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((n) => [`sprint-card-${n}`, `/sprints/${n}`])),
};

export default function Home() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = LEGACY_HASHES[decodeURIComponent(hash.slice(1))];
    if (target) navigate(target, { replace: true });
  }, [hash, navigate]);

  return (
    <div>
      <section id="hero" className="pb-12 pt-4 sm:pb-16">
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

      <WhatIsThis />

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
                    meta={`${getProjectSprints(project).length > 1 ? 'Sprints' : 'Sprint'} ${getProjectSprints(project).join(', ')}`}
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
            <OutcomeCards compact />
          </div>
        </Reveal>

        <Reveal as="section">
          <div id="chatbot" className="scroll-mt-28">
            <SectionHeading title={CHAT_TEXT.title} />
            <p className="mb-6 max-w-prose text-muted">{CHAT_TEXT.homeIntro}</p>
            <Button onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}>{CHAT_TEXT.homeButton}</Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
