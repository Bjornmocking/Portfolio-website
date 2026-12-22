/** On/off switch: a native checkbox with role="switch". */
export function Switch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="relative inline-flex min-h-11 cursor-pointer items-center gap-3 text-small font-medium text-text">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer absolute inset-0 size-full cursor-pointer appearance-none"
      />
      <span
        aria-hidden="true"
        className="h-6 w-11 shrink-0 rounded-full border border-subtle bg-surface-raised p-0.5 transition-colors duration-150 after:block after:size-4.5 after:rounded-full after:bg-muted after:transition-transform after:duration-150 peer-checked:border-accent peer-checked:bg-accent-soft peer-checked:after:translate-x-5 peer-checked:after:bg-accent"
      />
      {label}
    </label>
  );
}
