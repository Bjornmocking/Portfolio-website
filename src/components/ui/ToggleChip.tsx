import type { ReactNode } from 'react';

/** Toggle button for filters; state is exposed through aria-pressed. */
export function ToggleChip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-md border px-3 text-small font-medium transition-colors duration-150 sm:min-h-9 ${
        pressed
          ? 'border-accent/40 bg-accent-soft text-accent'
          : 'border-border text-muted hover:border-subtle hover:text-text'
      }`}
    >
      {children}
    </button>
  );
}
