import { Link } from 'react-router';
import { SITE, isFilled } from '../content/index';
import { Container } from './ui/Container';
import { NAV_ITEMS } from './SiteHeader';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border pb-24 pt-12">
      <Container className="grid gap-10 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-semibold text-text">{SITE.name}</p>
          <p className="mt-1 text-small text-muted">{SITE.minorTitle}</p>
          <ul className="mt-4 space-y-1 text-small text-muted">
            {isFilled(SITE.contact.email) && (
              <li>
                <a href={`mailto:${SITE.contact.email}`} className="press inline-flex min-h-8 items-center text-accent hover:text-accent-hover">
                  <span className="link-line">{SITE.contact.email}</span>
                </a>
              </li>
            )}
            {isFilled(SITE.contact.linkedin) && (
              <li>
                <a
                  href={SITE.contact.linkedin}
                  className="press inline-flex min-h-8 items-center text-accent hover:text-accent-hover"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn-profiel van Bjorn Mocking"
                >
                  <span className="link-line">LinkedIn</span>
                </a>
              </li>
            )}
          </ul>
        </div>
        <nav aria-label="Voettekst">
          <ul className="space-y-1 text-small">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} viewTransition className="press inline-flex min-h-8 items-center text-muted hover:text-accent">
                  <span className="link-line">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
