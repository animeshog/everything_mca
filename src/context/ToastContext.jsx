import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react'

const ToastContext = createContext(null)

const TONES = {
  success: { icon: CheckCircle2, ring: 'ring-emerald-100', iconColor: 'text-emerald-600', bar: 'bg-emerald-500' },
  error: { icon: XCircle, ring: 'ring-rose-100', iconColor: 'text-rose-600', bar: 'bg-rose-500' },
  warning: { icon: AlertTriangle, ring: 'ring-amber-100', iconColor: 'text-amber-600', bar: 'bg-amber-500' },
  info: { icon: Info, ring: 'ring-violet-100', iconColor: 'text-violet-600', bar: 'bg-violet-500' }
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (message, tone = 'success', { title, duration = 3600 } = {}) => {
      const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
      setToasts((prev) => [...prev.slice(-3), { id, message, tone, title }])
      if (duration > 0) window.setTimeout(() => dismiss(id), duration)
      return id
    },
    [dismiss]
  )

  const value = useMemo(
    () => ({
      toast,
      success: (m, o) => toast(m, 'success', o),
      error: (m, o) => toast(m, 'error', o),
      warning: (m, o) => toast(m, 'warning', o),
      info: (m, o) => toast(m, 'info', o),
      dismiss
    }),
    [toast, dismiss]
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:left-auto sm:right-6 sm:items-end">
        {toasts.map((t) => {
          const tone = TONES[t.tone] || TONES.info
          const Icon = tone.icon
          return (
            <div
              key={t.id}
              role="status"
              className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-2xl border border-ink-200/80 bg-white p-3.5 shadow-pop ring-4 ${tone.ring} animate-fade-up`}
            >
              <span className={`mt-0.5 shrink-0 ${tone.iconColor}`}>
                <Icon size={18} strokeWidth={2.2} />
              </span>
              <div className="min-w-0 flex-1">
                {t.title && <p className="text-[13px] font-semibold text-ink-900">{t.title}</p>}
                <p className="text-[13px] leading-5 text-ink-600">{t.message}</p>
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="shrink-0 rounded-lg p-1 text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
