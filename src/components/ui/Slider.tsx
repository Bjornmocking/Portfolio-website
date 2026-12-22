import { useId } from 'react';

/** Native range input with a visible label and value. */
export function Slider({
  label,
  value,
  valueText,
  spokenText = valueText,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  /** Value with its unit, shown next to the label. */
  valueText: string;
  /** What screen readers hear, when that should be more than `valueText`. */
  spokenText?: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-small">
        <label htmlFor={id} className="font-medium text-text">
          {label}
        </label>
        <span aria-hidden="true" className="tabular-nums text-accent">
          {valueText}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={spokenText}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full cursor-pointer accent-accent focus-visible:outline-offset-0"
      />
    </div>
  );
}
