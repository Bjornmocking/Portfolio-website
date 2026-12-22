import { useId } from 'react';

/** Single choice as a row of chips. Native radio inputs, so arrow keys and screen readers work as usual. */
export function RadioChips<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="mb-2 text-small font-medium text-text">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none"
            />
            <span className="inline-flex min-h-11 items-center rounded-md md:min-h-9 border border-border px-3 text-small font-medium text-muted transition-colors duration-150 peer-checked:border-accent/40 peer-checked:bg-accent-soft peer-checked:text-accent peer-hover:text-text peer-checked:peer-hover:text-accent">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
