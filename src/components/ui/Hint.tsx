import type { ElementType } from 'react';

/**
 * Small capitals that tell what you can do here, the same on the whole site.
 * With `touch`, a finger gets that text instead of the mouse text.
 */
export function Hint({
  text,
  touch,
  as: Tag = 'p',
  className = '',
}: {
  text: string;
  touch?: string;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag className={`text-label font-medium uppercase tracking-[0.14em] text-subtle ${className}`}>
      {touch ? (
        <>
          <span className="pointer-coarse:hidden">{text}</span>
          <span className="hidden pointer-coarse:inline">{touch}</span>
        </>
      ) : (
        text
      )}
    </Tag>
  );
}
