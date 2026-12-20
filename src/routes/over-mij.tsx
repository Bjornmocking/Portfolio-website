import profilePhoto from '../assets/linkedin-profielfoto.jpg';
import { SITE, isFilled } from '../content/index';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/over-mij');

export default function OverMij() {
  return (
    <div className="space-y-16">
      <header>
        <SectionHeading as="h1" eyebrow={SITE.role} title="Over mij" />
        <div className="-mt-2 flex flex-col gap-8 sm:flex-row sm:items-center">
          <img
            src={profilePhoto}
            alt={`Portret van ${SITE.name}`}
            width={160}
            height={160}
            loading="eager"
            decoding="async"
            className="size-40 shrink-0 rounded-lg border border-border object-cover"
          />
          <div>
            <p className="text-h2 font-semibold text-text">{SITE.name}</p>
            <p className="mt-1 text-muted">{SITE.role}</p>
            <p className="mt-3 text-h3 text-text">{SITE.subheading}</p>
          </div>
        </div>
      </header>

      <Reveal as="section" className="max-w-prose space-y-4 text-muted">
        {SITE.bio.split('\n\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </Reveal>

      <Reveal as="section">
        <div id="contact" className="scroll-mt-28">
          <SectionHeading as="h2" title="Contact" />
          <dl className="divide-y divide-border border-y border-border">
            {isFilled(SITE.contact.linkedin) && (
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-small text-subtle">LinkedIn</dt>
                <dd>
                  <a
                    href={SITE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn-profiel van Bjorn Mocking"
                    className="text-accent transition-colors duration-150 hover:text-accent-hover"
                  >
                    Mijn LinkedIn-profiel
                  </a>
                </dd>
              </div>
            )}
            {isFilled(SITE.contact.email) && (
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-small text-subtle">E-mail</dt>
                <dd>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="text-accent transition-colors duration-150 hover:text-accent-hover"
                  >
                    {SITE.contact.email}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </Reveal>
    </div>
  );
}
