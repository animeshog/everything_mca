import { cn } from '../../lib/utils'

export default function EmptyState({ icon: Icon, title, message, action, className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white/60 px-6 py-14 text-center', className)}>
      {Icon && (
        <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-100 text-ink-400">
          <Icon size={20} />
        </span>
      )}
      <h3 className="font-display text-[15px] font-semibold text-ink-800">{title}</h3>
      {message && <p className="mt-1 max-w-sm text-[13px] leading-6 text-ink-500">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
