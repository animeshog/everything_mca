import { cn } from '../../lib/utils'

const TONES = {
  violet: 'bg-violet-100 text-violet-700',
  blue: 'bg-blue-100 text-blue-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  rose: 'bg-rose-100 text-rose-700',
  cyan: 'bg-cyan-100 text-cyan-700',
  ink: 'bg-ink-900 text-white',
  slate: 'bg-ink-100 text-ink-700'
}

export default function Avatar({ name = '', size = 'md', tone = 'violet', className, status }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

  const sizes = {
    xs: 'h-7 w-7 text-[10px]',
    sm: 'h-8 w-8 text-[11px]',
    md: 'h-9 w-9 text-[12px]',
    lg: 'h-11 w-11 text-[14px]',
    xl: 'h-16 w-16 text-[20px]'
  }

  return (
    <span className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full font-semibold', sizes[size], TONES[tone] || TONES.violet, className)}>
      {initials || 'EM'}
      {status && (
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
      )}
    </span>
  )
}
