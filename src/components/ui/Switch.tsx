type SwitchProps = {
  checked: boolean
  label: string
  onCheckedChange: (checked: boolean) => void
}

export function Switch({ checked, label, onCheckedChange }: SwitchProps) {
  return (
    <label className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`relative h-7 w-12 rounded-full border transition ${
          checked
            ? 'border-emerald-300 bg-emerald-500'
            : 'border-white/20 bg-slate-700'
        }`}
        onClick={() => onCheckedChange(!checked)}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </label>
  )
}
