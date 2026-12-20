import { Link } from 'react-router';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-bg hover:bg-accent-hover border border-transparent',
  secondary: 'border border-border text-text hover:border-accent hover:text-accent',
  ghost: 'border border-transparent text-muted hover:text-accent',
};

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-small font-medium transition-colors duration-150';

type Common = { variant?: Variant; className?: string; children: ReactNode };

/** Button that renders a router <Link> (internal `to`), an <a> (external `href`) or a <button>. */
export function Button(
  props:
    | (Common & { to: string } & Omit<ComponentProps<typeof Link>, 'className' | 'children' | 'to'>)
    | (Common & { href: string } & Omit<ComponentProps<'a'>, 'className' | 'children' | 'href'>)
    | (Common & { to?: undefined; href?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>),
) {
  const { variant = 'primary', className = '', children, ...rest } = props as Common & Record<string, unknown>;
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  if ('to' in rest && typeof rest.to === 'string') {
    return (
      <Link viewTransition {...(rest as unknown as ComponentProps<typeof Link>)} className={cls}>
        {children}
      </Link>
    );
  }
  if ('href' in rest && typeof rest.href === 'string') {
    const external = /^https?:/.test(rest.href);
    return (
      <a
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(rest as ComponentProps<'a'>)}
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ComponentProps<'button'>)} className={cls}>
      {children}
    </button>
  );
}
