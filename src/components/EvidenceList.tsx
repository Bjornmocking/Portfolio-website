import { ArrowUpRight } from 'lucide-react';
import type { EvidenceLink } from '../content/index';

export function EvidenceList({ links }: { links: EvidenceLink[] }) {
  return (
    <ul className="dim-list divide-y divide-border border-y border-border">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 py-4"
          >
            <span className="min-w-0">
              <span className="block font-medium text-text transition-colors duration-150 group-hover:text-accent">
                {link.title}
              </span>
              {link.description && (
                <span className="mt-1 block max-w-prose text-small text-muted">{link.description}</span>
              )}
            </span>
            <ArrowUpRight className="mt-1 size-4 shrink-0 text-subtle group-hover:text-accent" aria-hidden="true" />
            <span className="sr-only">(opent in nieuw tabblad)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
