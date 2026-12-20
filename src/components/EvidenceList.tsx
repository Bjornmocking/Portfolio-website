import type { EvidenceLink } from '../content/index';

export function EvidenceList({ links }: { links: EvidenceLink[] }) {
  return (
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link.id}>
          <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            {link.title}
          </a>
          {link.description && <p className="text-sm text-muted">{link.description}</p>}
        </li>
      ))}
    </ul>
  );
}
