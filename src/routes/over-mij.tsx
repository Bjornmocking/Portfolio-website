import profilePhoto from '../assets/linkedin-profielfoto.jpg';
import { SITE } from '../content/index';
import { MaybePlaceholder } from '../components/ui/Placeholder';
import { pageMeta } from '../lib/meta';

export const meta = () => pageMeta('Over mij', SITE.subheading);

export default function OverMij() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold">Over mij</h1>
      <div className="flex flex-col gap-6 sm:flex-row">
        <img src={profilePhoto} alt={`Portretfoto van ${SITE.name}`} width={160} height={160} loading="lazy" className="size-40 rounded object-cover" />
        <div className="space-y-3">
          <p className="text-lg font-medium">{SITE.name}</p>
          <p className="text-muted">{SITE.role}</p>
          <p className="text-muted">{SITE.subheading}</p>
        </div>
      </div>
      <div className="max-w-prose space-y-4">
        {SITE.bio.split('\n\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      <section id="contact" className="scroll-mt-24 space-y-2">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p>
          LinkedIn: <MaybePlaceholder value={SITE.contact.linkedin} />
        </p>
        <p>
          E-mail: <MaybePlaceholder value={SITE.contact.email} />
        </p>
      </section>
    </div>
  );
}
