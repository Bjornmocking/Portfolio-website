import { GraduationCap, ListChecks, Repeat } from 'lucide-react';
import { WHAT_IS_THIS } from '../content/index';
import { ExplainedText } from './glossary/ExplainedText';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = [GraduationCap, Repeat, ListChecks];

/** Three steps under the hero for visitors who have never heard of the minor. */
export function WhatIsThis() {
  return (
    <section aria-labelledby="wat-is-dit" className="pb-12 sm:pb-16">
      <SectionHeading id="wat-is-dit" title={WHAT_IS_THIS.title} />
      <ol className="grid gap-4 md:grid-cols-3">
        {WHAT_IS_THIS.steps.map((step, i) => {
          const Icon = ICONS[i];
          return (
            <li key={step.title} className="flex gap-4 rounded-lg border border-border bg-surface p-5 md:block">
              <Icon className="size-6 shrink-0 text-accent" aria-hidden="true" />
              <div className="md:mt-4">
                <h3 className="font-semibold text-text">{step.title}</h3>
                <p className="mt-1 text-small text-muted"><ExplainedText text={step.text} /></p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
