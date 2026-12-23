import { GraduationCap, ListChecks, Repeat } from 'lucide-react';
import { PROJECTS, WHAT_IS_THIS, countOutcomesShown, visibleSprints } from '../content/index';
import { ExplainedText } from './glossary/ExplainedText';
import { CountUp } from './ui/CountUp';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = [GraduationCap, Repeat, ListChecks];

/** Three steps under the hero for visitors who have never heard of the minor. */
export function WhatIsThis() {
  const stats = [
    { label: WHAT_IS_THIS.stats.projects, value: PROJECTS.length },
    { label: WHAT_IS_THIS.stats.sprints, value: visibleSprints().length },
    { label: WHAT_IS_THIS.stats.outcomes, value: countOutcomesShown() },
  ];
  return (
    <section aria-labelledby="wat-is-dit" className="pb-12 sm:pb-16">
      <Reveal>
        <SectionHeading id="wat-is-dit" title={WHAT_IS_THIS.title} />
      </Reveal>
      <ol className="grid gap-4 md:grid-cols-3">
        {WHAT_IS_THIS.steps.map((step, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal as="li" index={i} key={step.title} className="flex gap-4 rounded-lg border border-border bg-surface p-5 md:block">
              <Icon className="size-6 shrink-0 text-accent" aria-hidden="true" />
              <div className="md:mt-4">
                <h3 className="font-semibold text-text">{step.title}</h3>
                <p className="mt-1 text-small text-muted"><ExplainedText text={step.text} /></p>
              </div>
            </Reveal>
          );
        })}
      </ol>
      <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
        {/* The label comes first for screen readers; the number is shown on top. */}
        {stats.map((stat) => (
          <div key={stat.label} className="flex min-w-0 flex-col-reverse justify-end">
            <dt className="text-label tracking-normal text-muted sm:text-small">{stat.label}</dt>
            <dd className="text-[clamp(2.25rem,1.6rem_+_2.6vw,3.5rem)] font-semibold leading-tight text-text">
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
