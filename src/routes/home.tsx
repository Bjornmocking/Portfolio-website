import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  ABOVE_LEVEL_MINIMUM,
  SITE,
  firstSentence,
  getFeaturedProjects,
  getLatestSprints,
  getOutcomeProgress,
  getTotalAchieved,
} from '../content/index';
import { GeminiChatbot } from '../components/GeminiChatbot';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta(SITE.name, SITE.introText);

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

  return (
    <div className="space-y-16">
      <section id="hero" className="space-y-4">
        <h1 className="text-4xl font-semibold">{SITE.name}</h1>
        <p className="max-w-prose text-muted">{SITE.introText}</p>
        <p className="flex gap-4">
          <Link to="/sprints" viewTransition className="text-accent underline">
            Bekijk de sprints
          </Link>
          <Link to="/over-mij#contact" viewTransition className="text-accent underline">
            Contact
          </Link>
        </p>
      </section>

      <section id="sprints" className="space-y-4">
        <h2 className="text-2xl font-semibold">Laatste sprints</h2>
        <ul className="space-y-3">
          {getLatestSprints(3).map((sprint) => (
            <li key={sprint.number}>
              <Link to={`/sprints/${sprint.number}`} viewTransition className="font-medium text-accent">
                {sprint.title}
              </Link>
              <p className="text-sm text-muted">{firstSentence(sprint.summary)}</p>
            </li>
          ))}
        </ul>
        <Link to="/sprints" viewTransition className="text-accent underline">
          Bekijk alles
        </Link>
      </section>

      <section id="projecten" className="space-y-4">
        <h2 className="text-2xl font-semibold">Uitgelichte projecten</h2>
        <ul className="space-y-3">
          {getFeaturedProjects().map((project) => (
            <li key={project.slug}>
              <Link to={`/projecten/${project.slug}`} viewTransition className="font-medium text-accent">
                {project.title}
              </Link>
              <p className="text-sm text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
        <Link to="/projecten" viewTransition className="text-accent underline">
          Bekijk alles
        </Link>
      </section>

      <section id="leeruitkomsten" className="space-y-4">
        <h2 className="text-2xl font-semibold">Leeruitkomsten</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {progress.map((p) => (
            <li key={p.id}>
              {p.id}: {p.achieved} van {p.required}
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">
          Totaal {getTotalAchieved()} voldoendes. Voor Boven niveau zijn er minimaal {ABOVE_LEVEL_MINIMUM} nodig.
        </p>
        <Link to="/leeruitkomsten" viewTransition className="text-accent underline">
          Bekijk alles
        </Link>
      </section>

      <section id="chatbot">
        <GeminiChatbot />
      </section>
    </div>
  );
}
