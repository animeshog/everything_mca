import { useMemo, useState } from 'react'
import { Megaphone, Pin, Search, Bell, CalendarDays, ArrowRight, X } from 'lucide-react'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import { useData } from '../context/DataContext'
import { announcementCategories } from '../data/announcements'
import { formatDate, matchesQuery, cn } from '../lib/utils'
import { Link } from 'react-router-dom'

const PRIORITY_TONE = { high: 'rose', normal: 'violet', low: 'neutral' }

export default function Announcements() {
  const { announcements } = useData()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const filtered = useMemo(
    () =>
      announcements
        .filter((a) => (category === 'all' || a.category === category) && matchesQuery(`${a.title} ${a.body} ${a.author}`, query))
        .sort((a, b) => {
          if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
          return a.date < b.date ? 1 : -1
        }),
    [announcements, category, query]
  )

  const pinned = filtered.filter((a) => a.pinned)
  const rest = filtered.filter((a) => !a.pinned)

  return (
    <>
      <Topbar title="Announcements" subtitle={`${announcements.length} notices from your college`} />
      <PageContainer>
        <header className="mb-5">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">Notice board</h2>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
            Academic schedules, placement drives and campus notices. All entries are demo announcements.
          </p>
        </header>

        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search announcements…"
              className="input pl-10 pr-9"
              aria-label="Search announcements"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Clear search">
                <X size={13} />
              </button>
            )}
          </div>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setCategory('all')}
              className={cn('shrink-0 rounded-xl border px-3 py-2 text-[12px] font-medium transition', category === 'all' ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600')}
            >
              All
            </button>
            {announcementCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn('shrink-0 rounded-xl border px-3 py-2 text-[12px] font-medium transition', category === c ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600')}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Bell} title="No announcements match" message="Try a different category or keyword." action={<button onClick={() => { setQuery(''); setCategory('all') }} className="btn-outline">Clear filters</button>} />
        ) : (
          <div className="space-y-4">
            {pinned.length > 0 && (
              <section>
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                  <Pin size={11} /> Pinned
                </p>
                <ul className="space-y-2.5">
                  {pinned.map((a) => <AnnouncementCard key={a.id} item={a} featured />)}
                </ul>
              </section>
            )}

            {rest.length > 0 && (
              <section>
                {pinned.length > 0 && <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-400">All notices</p>}
                <ul className="space-y-2.5">
                  {rest.map((a) => <AnnouncementCard key={a.id} item={a} />)}
                </ul>
              </section>
            )}
          </div>
        )}
      </PageContainer>
    </>
  )
}

function AnnouncementCard({ item, featured = false }) {
  return (
    <li className={cn('card overflow-hidden p-0 transition hover:shadow-lift', featured && 'border-violet-200/80')}>
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral" size="xs">{item.category}</Badge>
          <Badge tone={PRIORITY_TONE[item.priority] || 'neutral'} size="xs">{item.priority} priority</Badge>
          {item.pinned && <Badge tone="violet" size="xs" icon={Pin}>Pinned</Badge>}
        </div>
        <h3 className="mt-2 font-display text-[15px] font-semibold leading-snug text-ink-900">{item.title}</h3>
        <p className="mt-1.5 text-[13px] leading-6 text-ink-600">{item.body}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-2.5">
          <div className="flex items-center gap-3 text-[11px] text-ink-400">
            <span className="flex items-center gap-1"><Megaphone size={10} /> {item.author}</span>
            <span className="flex items-center gap-1"><CalendarDays size={10} /> {formatDate(item.date)}</span>
          </div>
          {item.link && (
            <Link to={item.link} className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-violet-600 hover:text-violet-700">
              Open <ArrowRight size={11} />
            </Link>
          )}
        </div>
      </div>
    </li>
  )
}
