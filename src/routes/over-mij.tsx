import profilePhoto from '../assets/linkedin-profielfoto.jpg';
import { NEXT_STEPS, SITE, isFilled } from '../content/index';
import { Paragraphs } from '../components/CaseStudy';
import { Reveal } from '../components/ui/Reveal';
import { NextStep } from '../components/ui/NextStep';
import { SectionHeading } from '../components/ui/SectionHeading';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('/over-mij');

export default function OverMij() {
  return (
    <div className="space-y-16">
      <header>
        <SectionHeading as="h1" title="Over mij" />
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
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

      <Reveal as="section">
        <Paragraphs text={SITE.bio} />
      </Reveal>

      <Reveal as="section">
        <div id="contact" className="scroll-mt-28">
          <SectionHeading as="h2" title="Contact" />
          <dl className="divide-y divide-border border-y border-border">
            {isFilled(SITE.contact.linkedin) && (
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:items-center">
                <dt className="text-small text-subtle">LinkedIn</dt>
                <dd>
                  <a
                    href={SITE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center text-accent underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
                  >
                    Mijn LinkedIn-profiel
                  </a>
                </dd>
              </div>
            )}
            {isFilled(SITE.contact.email) && (
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:items-center">
                <dt className="text-small text-subtle">E-mail</dt>
                <dd>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="inline-flex min-h-8 items-center text-accent underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
                  >
                    {SITE.contact.email}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </Reveal>

      <NextStep step={NEXT_STEPS.about} />
    </div>
  );
}
