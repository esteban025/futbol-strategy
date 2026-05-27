import type { SelectHTMLAttributes } from 'react'

type SelectOption<T extends string | number> = {
  label: string
  value: T
}

type SelectProps<T extends string | number> = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'onChange'
> & {
  label: string
  options: readonly SelectOption<T>[]
  value: T
  onChange: (value: T) => void
}

export function Select<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className = '',
  ...props
}: SelectProps<T>) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      <span>{label}</span>
      <select
        className={`min-h-11 rounded-xl border border-white/15 bg-slate-950/80 px-3 text-sm text-white outline-none transition focus:border-emerald-300 ${className}`}
        value={value}
        onChange={(event) => {
          const selected = options.find(
            (option) => String(option.value) === event.target.value,
          )

          if (selected) {
            onChange(selected.value)
          }
        }}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
