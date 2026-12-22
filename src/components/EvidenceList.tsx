import { ArrowUpRight } from 'lucide-react';
import { evidenceNote } from '../content/index';
import type { EvidenceLink, EvidenceType } from '../content/index';

const TYPE_LABELS: Record<EvidenceType, string> = {
  app: 'Live app',
  document: 'Document',
  video: 'Video',
  code: 'Code',
  other: 'Overig',
};

export function EvidenceList({ links }: { links: EvidenceLink[] }) {
  return (
    <ul className="dim-list divide-y divide-border border-y border-border">
      {links.map((link) =>
        evidenceNote(link) ? (
          <li key={link.id} className="py-4">
            <span className="block text-label font-medium uppercase text-subtle">{TYPE_LABELS[link.type]}</span>
            <span className="mt-1 block font-medium text-text">{link.title}</span>
            <span className="mt-1 block text-small text-muted">{evidenceNote(link)}</span>
          </li>
        ) : (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 py-4"
          >
            <span className="min-w-0">
              <span className="block text-label font-medium uppercase text-subtle">{TYPE_LABELS[link.type]}</span>
              <span className="mt-1 block font-medium text-text transition-colors duration-150 group-hover:text-accent">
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
        ),
      )}
    </ul>
  );
}
