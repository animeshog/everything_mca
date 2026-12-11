import { cn } from '../../lib/utils'

const SIZES = {
  xs: 'px-2 py-0.5 text-[11px]',
  sm: 'px-2.5 py-1 text-[12px]',
  md: 'px-3 py-1.5 text-[12.5px]'
}

const TONES = {
  neutral: 'border-ink-200 bg-ink-50 text-ink-600',
  violet: 'border-violet-200 bg-violet-50 text-violet-700',
  blue: 'border-blue-200 bg-blue-50 text-blue-700',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  amber: 'border-amber-200 bg-amber-50 text-amber-700',
  rose: 'border-rose-200 bg-rose-50 text-rose-700',
  cyan: 'border-cyan-200 bg-cyan-50 text-cyan-700',
  dark: 'border-ink-800 bg-ink-900 text-white'
}

export default function Badge({ children, tone = 'neutral', size = 'sm', icon: Icon, className, uppercase = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-semibold',
        SIZES[size],
        TONES[tone] || TONES.neutral,
        uppercase && 'uppercase tracking-wide',
        className
      )}
    >
      {Icon && <Icon size={11} strokeWidth={2.4} />}
      {children}
    </span>
  )
}
