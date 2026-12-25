import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  CHAT_TEXT,
  PROJECTS,
  firstSentence,
  sprintShortTitle,
  getFeaturedProjects,
  getLatestSprints,
  WORK_TEXT,
} from '../content/index';
import { Faq } from '../components/Faq';
import { Hero } from '../components/Hero';
import { OutcomeCards } from '../components/OutcomeCards';
import { TechBand } from '../components/TechBand';
import { TechSphereSection } from '../components/TechSphereSection';
import { WhatIsThis } from '../components/WhatIsThis';
import { WorkList } from '../components/WorkList';
import { HomeSectionNav } from '../components/HomeSectionNav';
import { Button } from '../components/ui/Button';
import { ItemList, ListItem } from '../components/ui/ListItem';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tag } from '../components/ui/Tag';
import { pageMeta } from '../lib/meta';
import { shortPeriod } from '../lib/period';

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
      <Hero />

      <TechBand className="mb-12 sm:mb-16" />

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
                      <span className="block">{shortPeriod(sprint.period)}</span>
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
            <SectionHeading title={WORK_TEXT.title} href="/projecten" hrefLabel={WORK_TEXT.all(PROJECTS.length)} />
            <WorkList projects={getFeaturedProjects()} />
          </div>
        </Reveal>

        <Reveal as="section">
          <TechSphereSection />
        </Reveal>

        {/* The cards come in one by one, so only the heading is revealed here. */}
        <section>
          <div id="leeruitkomsten" className="scroll-mt-28">
            <Reveal>
              <SectionHeading title="Leeruitkomsten in één oogopslag" href="/leeruitkomsten" />
            </Reveal>
            <OutcomeCards />
          </div>
        </section>

        <Reveal as="section">
          <div id="chatbot" className="scroll-mt-28">
            <SectionHeading title={CHAT_TEXT.title} />
            <p className="mb-6 max-w-prose text-muted">{CHAT_TEXT.homeIntro}</p>
            <Button onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}>{CHAT_TEXT.homeButton}</Button>
          </div>
        </Reveal>

        <Reveal as="section">
          <div id="vragen" className="scroll-mt-28">
            <Faq />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
