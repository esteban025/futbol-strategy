type ColorPickerProps = {
  label: string
  value: string
  onChange: (value: string) => void
}

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="text-white/75">{label}</span>
      <span className="flex min-h-11 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3">
        <input
          type="color"
          className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <span className="font-mono text-xs uppercase text-white/70">{value}</span>
      </span>
    </label>
  )
}
