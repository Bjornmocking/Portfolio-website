import { AppWindow, ArrowUpRight, CodeXml, FileText, Paperclip, Video } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { EVIDENCE_TEXT } from '../content/index';
import type { EvidenceLink, EvidenceType } from '../content/index';

const TYPES: Record<EvidenceType, { label: string; Icon: LucideIcon }> = {
  app: { label: 'Live app', Icon: AppWindow },
  document: { label: 'Document', Icon: FileText },
  video: { label: 'Video', Icon: Video },
  code: { label: 'Code', Icon: CodeXml },
  other: { label: 'Overig', Icon: Paperclip },
};

/** The card already names the type, so "Document: " and "Live: " in front of the title would say it twice. */
const shortTitle = (title: string) => title.replace(/^(?:Document|Live): /, '');

/** Evidence as cards. Every card opens a page that works without logging in. */
export function EvidenceList({ links }: { links: EvidenceLink[] }) {
  return (
    <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
      {links.map((link) => {
        const { label, Icon } = TYPES[link.type];
        return (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="press group flex h-full flex-col rounded-lg border border-border bg-surface p-4 hover:border-accent"
            >
              <span className="flex items-center gap-2 text-label font-medium uppercase text-subtle">
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </span>
              <span className="mt-3 block font-medium text-text transition-colors duration-150 group-hover:text-accent">
                {shortTitle(link.title)}
              </span>
              <span className="mb-4 mt-1 block text-small text-muted">{link.description}</span>
              <span className="mt-auto flex items-center gap-1.5 text-small text-accent">
                {EVIDENCE_TEXT.newTab}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
