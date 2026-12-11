import { useState } from 'react'
import { ChevronDown, Sparkles, MessageCircleQuestion } from 'lucide-react'
import Badge from '../ui/Badge'
import EmptyState from '../ui/EmptyState'
import { cn } from '../../lib/utils'

export default function FaqsTab({ topic }) {
  const [open, setOpen] = useState(() => new Set(topic.faqs?.[0] ? [topic.faqs[0].id] : []))
  const faqs = topic.faqs || []

  const toggle = (id) => {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  if (!faqs.length) {
    return (
      <EmptyState
        icon={MessageCircleQuestion}
        title="No FAQs for this topic yet"
        message="Frequently asked questions will appear here once the academic team adds them."
      />
    )
  }

  return (
    <div className="space-y-2.5">
      {faqs.map((faq, i) => {
        const isOpen = open.has(faq.id)
        return (
          <div
            key={faq.id}
            className={cn('overflow-hidden rounded-xl border transition-colors', isOpen ? 'border-violet-200 bg-white' : 'border-ink-200 bg-white')}
          >
            <button
              onClick={() => toggle(faq.id)}
              aria-expanded={isOpen}
              className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-ink-50/60"
            >
              <span className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold', isOpen ? 'bg-violet-600 text-white' : 'bg-ink-100 text-ink-500')}>
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[13.5px] font-medium leading-6 text-ink-800">{faq.q}</span>
                  {faq.important && <Badge tone="amber" size="xs" icon={Sparkles}>Important</Badge>}
                </span>
              </span>
              <ChevronDown size={15} className={cn('mt-1 shrink-0 text-ink-400 transition-transform duration-200', isOpen && 'rotate-180 text-violet-600')} />
            </button>
            {isOpen && (
              <div className="animate-fade-in border-t border-ink-100 bg-ink-50/40 px-4 py-3.5 pl-[52px]">
                <p className="text-[13px] leading-6 text-ink-600">{faq.a}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
