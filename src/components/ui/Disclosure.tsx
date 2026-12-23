import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

/** Extra text behind a button, the same on every page. */
export function Disclosure({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <details className={`group/more ${className}`}>
      <summary className="press inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-border px-4 text-small font-medium text-text hover:border-accent hover:text-accent [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown aria-hidden="true" className="size-4 text-accent transition-transform duration-150 group-open/more:rotate-180" />
      </summary>
      <div className="mt-5 border-l border-border pl-4">{children}</div>
    </details>
  );
}
