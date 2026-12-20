import profilePhoto from '../assets/linkedin-profielfoto.jpg';
import { SITE, isPlaceholder } from '../content/index';
import { MaybePlaceholder } from '../components/ui/Placeholder';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('Over mij', `${SITE.role}. ${SITE.subheading}`);

/** A contact value: a link once it is real, otherwise the placeholder. */
function ContactValue({ value, href, label }: { value: string; href: string; label: string }) {
  if (isPlaceholder(value)) return <MaybePlaceholder value={value} />;
  return (
    <a
      href={href}
      className="text-accent transition-colors duration-150 hover:text-accent-hover"
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
    </a>
  );
}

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
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="text-small text-subtle">LinkedIn</dt>
              <dd>
                <ContactValue value={SITE.contact.linkedin} href={SITE.contact.linkedin} label="Mijn LinkedIn-profiel" />
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="text-small text-subtle">E-mail</dt>
              <dd>
                <ContactValue value={SITE.contact.email} href={`mailto:${SITE.contact.email}`} label={SITE.contact.email} />
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </div>
  );
}
