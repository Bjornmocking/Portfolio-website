/** Visible marker for missing content. The text must be of the form "[AANVULLEN: ...]". */
export function Placeholder({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-sm border border-dashed border-subtle px-2 py-1 text-small text-muted">
      {children}
    </span>
  );
}

/** Renders a value that may be a placeholder; placeholders get the dashed style. */
export function MaybePlaceholder({ value }: { value: string }) {
  return value.startsWith('[AANVULLEN:') ? <Placeholder>{value}</Placeholder> : <>{value}</>;
}
