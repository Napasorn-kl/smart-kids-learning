import { cn } from '@/lib/cn';

interface Props<T extends string | number> {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}

/** Radio group styled as large pills (setup screens). */
export function ChoiceChips<T extends string | number>({
  legend,
  name,
  value,
  options,
  onChange,
}: Props<T>) {
  return (
    <fieldset>
      <legend className="mb-2 font-display font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={String(o.value)}
            className={cn(
              'flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-line bg-surface px-4 font-semibold',
              'has-checked:border-(--subj-strong) has-checked:bg-(--subj-soft) has-checked:text-(--subj-strong)',
              'has-focus-visible:outline-3 has-focus-visible:outline-focus',
            )}
          >
            <input
              type="radio"
              name={name}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="size-5 accent-(--subj-strong)"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
