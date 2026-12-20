import type { ElementType, ReactNode } from 'react';

/** Page-width wrapper: max width plus responsive horizontal padding. */
export function Container({
  as: Tag = 'div',
  className = '',
  id,
  tabIndex,
  children,
}: {
  as?: ElementType;
  id?: string;
  tabIndex?: number;
  className?: string;
  children: ReactNode;
}) {
  return <Tag id={id} tabIndex={tabIndex} className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</Tag>;
}
