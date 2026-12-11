import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Search, Bookmark, BookmarkCheck, FileText, Video, Building2, MessageSquare,
  Library, X, SlidersHorizontal
} from 'lucide-react'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { resourceTypes } from '../data/resources'
import { matchesQuery, cn, formatDate } from '../lib/utils'

const TYPE_META = {
  Note: { icon: FileText, tone: 'violet' },
  PDF: { icon: FileText, tone: 'rose' },
  Video: { icon: Video, tone: 'blue' },
  'Company prep': { icon: Building2, tone: 'emerald' },
  Experience: { icon: MessageSquare, tone: 'amber' }
}

export default function Resources() {
  const [params, setParams] = useSearchParams()
  const { resources, subjects, toggleBookmark, isBookmarked } = useData()
  const { success } = useToast()
  const [query, setQuery] = useState(params.get('q') || '')
  const [type, setType] = useState('all')
  const [subjectFilter, setSubjectFilter] = useState('all')

  const filtered = useMemo(
    () =>
      resources.filter((r) => {
        if (type !== 'all' && r.type !== type) return false
        if (subjectFilter !== 'all' && r.subjectId !== subjectFilter) return false
        if (query && !matchesQuery(`${r.title} ${r.description} ${(r.tags || []).join(' ')}`, query)) return false
        return true
      }),
    [resources, type, subjectFilter, query]
  )

  const resolveLink = (r) => {
    if (r.subjectId && r.topicId) return `/academics/${r.subjectId}/topics/${r.topicId}`
    if (r.companyId) return `/placement/companies/${r.companyId}`
    if (r.experienceId) return '/placement/experiences'
    return '/resources'
  }

  const counts = useMemo(() => {
    const map = { all: resources.length }
    resourceTypes.forEach((t) => {
      map[t] = resources.filter((r) => r.type === t).length
    })
    return map
  }, [resources])

  const clear = () => {
    setQuery('')
    setType('all')
    setSubjectFilter('all')
    setParams({})
  }

  return (
    <>
      <Topbar title="Resources" subtitle={`${resources.length} items across notes, videos, prep and experiences`} />
      <PageContainer>
        <header className="mb-5">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">One searchable library.</h2>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
            Every note, PDF, recorded session, company kit and experience in a single index. Bookmark anything to
            keep it in your own list.
          </p>
        </header>

        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                if (e.target.value) setParams({ q: e.target.value })
                else setParams({})
              }}
              placeholder="Search titles, subjects, tags…"
              className="input pl-10 pr-9"
              aria-label="Search resources"
            />
            {query && (
              <button onClick={() => { setQuery(''); setParams({}) }} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Clear search">
                <X size={13} />
              </button>
            )}
          </div>
          <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="input sm:w-48" aria-label="Filter by subject">
            <option value="all">All subjects</option>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>

        <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setType('all')}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-[12px] font-medium transition',
              type === 'all' ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
            )}
          >
            <Library size={13} /> All <span className="opacity-70">{counts.all}</span>
          </button>
          {resourceTypes.map((t) => {
            const meta = TYPE_META[t]
            const Icon = meta?.icon || FileText
            return (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-[12px] font-medium transition',
                  type === t ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
                )}
              >
                <Icon size={13} /> {t} <span className="opacity-70">{counts[t] || 0}</span>
              </button>
            )
          })}
        </div>

        {(query || type !== 'all' || subjectFilter !== 'all') && (
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[12.5px] text-ink-500"><span className="font-semibold text-ink-800">{filtered.length}</span> results</p>
            <button onClick={clear} className="text-[11.5px] font-semibold text-ink-500 hover:text-ink-800">Clear all</button>
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={SlidersHorizontal}
            title="Nothing matches those filters"
            message="Try a different keyword or clear the type filter."
            action={<button onClick={clear} className="btn-outline">Clear filters</button>}
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((r) => {
              const meta = TYPE_META[r.type] || TYPE_META.Note
              const Icon = meta.icon
              const saved = isBookmarked(`resource:${r.id}`)
              return (
                <li key={r.id} className="card card-hover group flex flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', {
                        'bg-violet-50 text-violet-600': meta.tone === 'violet',
                        'bg-rose-50 text-rose-600': meta.tone === 'rose',
                        'bg-blue-50 text-blue-600': meta.tone === 'blue',
                        'bg-emerald-50 text-emerald-600': meta.tone === 'emerald',
                        'bg-amber-50 text-amber-600': meta.tone === 'amber'
                      })}>
                        <Icon size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">{r.type}</p>
                        <h3 className="mt-0.5 line-clamp-2 text-[13px] font-semibold leading-5 text-ink-900">{r.title}</h3>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const added = toggleBookmark({
                          id: `resource:${r.id}`,
                          kind: 'resource',
                          title: r.title,
                          meta: `${r.type} · ${(r.tags || [])[0] || 'Library'}`,
                          to: resolveLink(r)
                        })
                        success(added ? 'Resource bookmarked.' : 'Bookmark removed.', { title: added ? 'Saved' : 'Removed' })
                      }}
                      className={cn('shrink-0 rounded-lg p-1.5 transition', saved ? 'bg-violet-50 text-violet-600' : 'text-ink-300 hover:bg-ink-100 hover:text-ink-600')}
                      aria-label={saved ? 'Remove bookmark' : 'Bookmark resource'}
                    >
                      {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                    </button>
                  </div>

                  <p className="mt-2.5 line-clamp-2 flex-1 text-[12px] leading-5 text-ink-500">{r.description}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(r.tags || []).map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5">
                    <span className="text-[10.5px] text-ink-400">{formatDate(r.added, { day: 'numeric', month: 'short' })} {r.size !== '—' ? `· ${r.size}` : ''}</span>
                    <Link to={resolveLink(r)} className="text-[11.5px] font-semibold text-violet-600 hover:text-violet-700">Open</Link>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </PageContainer>
    </>
  )
}
