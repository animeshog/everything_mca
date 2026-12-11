import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Trash2, BookMarked, GraduationCap, Building2, Library, FileQuestion, ArrowRight } from 'lucide-react'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { RelativeTime } from '../components/ui/RelativeTime'
import { cn } from '../lib/utils'

const KIND_META = {
  subject: { icon: GraduationCap, label: 'Subject', tone: 'violet' },
  topic: { icon: FileQuestion, label: 'Topic', tone: 'blue' },
  company: { icon: Building2, label: 'Company', tone: 'emerald' },
  resource: { icon: Library, label: 'Resource', tone: 'amber' }
}

export default function Bookmarks() {
  const { bookmarks, toggleBookmark } = useData()
  const { success } = useToast()
  const [kind, setKind] = useState('all')

  const filtered = useMemo(() => (kind === 'all' ? bookmarks : bookmarks.filter((b) => b.kind === kind)), [bookmarks, kind])

  const counts = useMemo(() => {
    const map = { all: bookmarks.length }
    Object.keys(KIND_META).forEach((k) => {
      map[k] = bookmarks.filter((b) => b.kind === k).length
    })
    return map
  }, [bookmarks])

  return (
    <>
      <Topbar title="Bookmarks" subtitle="Everything you saved, in one place" />
      <PageContainer>
        <header className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">Your saved list</h2>
            <p className="mt-1 text-[13.5px] leading-6 text-ink-500">
              {bookmarks.length === 0
                ? 'Bookmark subjects, topics, companies and resources to build your own study list.'
                : `${bookmarks.length} items saved across subjects, topics, companies and resources.`}
            </p>
          </div>
          {bookmarks.length > 0 && (
            <Link to="/resources" className="btn-outline btn-sm shrink-0">Browse library</Link>
          )}
        </header>

        {bookmarks.length > 0 && (
          <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => setKind('all')}
              className={cn('shrink-0 rounded-xl border px-3 py-2 text-[12px] font-medium transition', kind === 'all' ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600')}
            >
              All {counts.all}
            </button>
            {Object.entries(KIND_META).map(([key, meta]) => (
              <button
                key={key}
                onClick={() => setKind(key)}
                className={cn('shrink-0 rounded-xl border px-3 py-2 text-[12px] font-medium transition', kind === key ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600')}
              >
                {meta.label} {counts[key] || 0}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={BookMarked}
            title={bookmarks.length === 0 ? 'No bookmarks yet' : 'Nothing in this category'}
            message={bookmarks.length === 0
              ? 'Use the bookmark icon on any subject, topic, company or resource and it will appear here.'
              : 'Switch to another category or save a new item.'}
            action={<Link to="/academics" className="btn-primary">Start with Academics</Link>}
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {filtered.map((b) => {
              const meta = KIND_META[b.kind] || KIND_META.resource
              const Icon = meta.icon
              return (
                <li key={b.id} className="card card-hover group flex items-start gap-3 p-4">
                  <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', {
                    'bg-violet-50 text-violet-600': meta.tone === 'violet',
                    'bg-blue-50 text-blue-600': meta.tone === 'blue',
                    'bg-emerald-50 text-emerald-600': meta.tone === 'emerald',
                    'bg-amber-50 text-amber-600': meta.tone === 'amber'
                  })}>
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Badge tone={meta.tone} size="xs">{meta.label}</Badge>
                      <span className="text-[10.5px] text-ink-400"><RelativeTime iso={b.savedAt} /></span>
                    </div>
                    <Link to={b.to} className="mt-1 block text-[13px] font-semibold leading-5 text-ink-900 hover:text-violet-700">
                      {b.title}
                    </Link>
                    <p className="mt-0.5 truncate text-[11.5px] text-ink-500">{b.meta}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <Link to={b.to} className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-violet-600 hover:text-violet-700">
                        Open <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      toggleBookmark(b)
                      success('Bookmark removed.', { title: 'Removed' })
                    }}
                    className="shrink-0 rounded-lg p-1.5 text-ink-300 transition hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Remove bookmark"
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </PageContainer>
    </>
  )
}
