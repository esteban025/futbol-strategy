import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-emerald-400 bg-emerald-500 text-slate-950 hover:bg-emerald-400',
  secondary: 'border-white/15 bg-white/10 text-white hover:bg-white/15',
  danger: 'border-rose-400 bg-rose-500 text-white hover:bg-rose-400',
  ghost: 'border-transparent bg-transparent text-white hover:bg-white/10',
}

export function Button({
  children,
  className = '',
  variant = 'secondary',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}
