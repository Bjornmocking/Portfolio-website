import { Link } from 'react-router';
import { NEXT_STEP_LABEL, type NextStepLink } from '../../content/index';

/** Link card at the end of an overview page. */
export function NextStep({ step }: { step: NextStepLink }) {
  return (
    <Link
      to={step.to}
      viewTransition
      className="press group mt-16 flex items-center justify-between gap-4 rounded-lg border border-border bg-surface px-5 py-4 hover:border-accent"
    >
      <span>
        <span className="block text-label font-medium uppercase text-subtle">{NEXT_STEP_LABEL}</span>
        <span className="mt-2 block font-medium text-text transition-colors duration-150 group-hover:text-accent">{step.title}</span>
        <span className="block text-small text-muted">{step.text}</span>
      </span>
      <span aria-hidden="true" className="text-h3 text-accent">→</span>
    </Link>
  );
}
