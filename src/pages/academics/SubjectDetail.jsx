import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import {
  ChevronDown, Search, Bookmark, BookmarkCheck, FileText, Video, MessageSquare,
  ArrowRight, GraduationCap, Layers, X, Sparkles
} from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { matchesQuery, cn } from '../../lib/utils'

const ACCENTS = {
  violet: 'from-violet-500 to-violet-700',
  blue: 'from-electric-500 to-blue-700',
  amber: 'from-amber-500 to-orange-600',
  emerald: 'from-emerald-500 to-teal-700',
  cyan: 'from-cyan-500 to-sky-700',
  rose: 'from-rose-500 to-pink-700'
}

export default function SubjectDetail() {
  const { subjectId } = useParams()
  const { subjects, toggleBookmark, isBookmarked } = useData()
  const { success } = useToast()
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(() => new Set(['all']))

  const subject = subjects.find((s) => s.id === subjectId)

  const bookmarked = isBookmarked(`subject:${subjectId}`)

  const filteredUnits = useMemo(() => {
    if (!subject) return []
    if (!query.trim()) return subject.units
    return subject.units
      .map((u) => ({
        ...u,
        topics: u.topics.filter((t) => matchesQuery(`${t.title} ${t.summary} ${(t.faqs || []).map((f) => f.q).join(' ')}`, query))
      }))
      .filter((u) => u.topics.length > 0 || matchesQuery(u.title, query))
  }, [subject, query])

  if (!subject) return <Navigate to="/academics" replace />

  const isOpen = (id) => query.trim() !== '' || expanded.has('all') || expanded.has(id)

  const toggle = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has('all')) {
        next.delete('all')
        subject.units.forEach((u) => next.add(u.id))
        next.delete(id)
        return next
      }
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const totalFaqs = subject.units.reduce((n, u) => n + u.topics.reduce((m, t) => m + t.faqs.length, 0), 0)

  return (
    <>
      <Topbar title={subject.name} subtitle={`${subject.code} · Semester ${subject.semester}`} />
      <PageContainer>
        <div className="mb-5">
          <Breadcrumbs items={[{ label: 'Academics', to: '/academics' }, { label: subject.name }]} />
        </div>

        <section className={cn('relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white', ACCENTS[subject.accent] || ACCENTS.violet)}>
          <div className="absolute inset-0 grid-fade opacity-[0.14]" aria-hidden="true" />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/70">{subject.code} · Semester {subject.semester}</p>
              <h2 className="mt-1 font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{subject.fullName}</h2>
              <p className="mt-2 text-[13.5px] leading-6 text-white/85">{subject.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">{subject.units.length} units</span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">{subject.topicCount} topics</span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">{totalFaqs} FAQs</span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">{subject.credits} credits</span>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
              <button
                onClick={() => {
                  const added = toggleBookmark({
                    id: `subject:${subject.id}`,
                    kind: 'subject',
                    title: subject.fullName,
                    meta: `${subject.code} · Semester ${subject.semester}`,
                    to: `/academics/${subject.id}`
                  })
                  success(added ? 'Subject bookmarked.' : 'Bookmark removed.', { title: added ? 'Saved' : 'Removed' })
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-[12.5px] font-semibold text-ink-900 transition hover:bg-white/90"
              >
                {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                {bookmarked ? 'Bookmarked' : 'Bookmark subject'}
              </button>
              <p className="text-[11px] text-white/70">{subject.faculty}</p>
            </div>
          </div>
        </section>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-ink-400" />
            <h3 className="section-title">Syllabus</h3>
            <span className="text-[12px] text-ink-400">({subject.units.length} units)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics…"
                className="input py-2 pl-9 pr-8 text-[13px]"
                aria-label="Search topics in this subject"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Clear topic search">
                  <X size={12} />
                </button>
              )}
            </div>
            <button
              onClick={() => setExpanded((prev) => (prev.has('all') ? new Set() : new Set(['all'])))}
              className="btn-outline btn-sm shrink-0"
            >
              {expanded.has('all') ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
        </div>

        {filteredUnits.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No topics match that search"
            message="Try a broader keyword, or clear the search to see the full syllabus."
            action={<button onClick={() => setQuery('')} className="btn-outline">Clear search</button>}
          />
        ) : (
          <div className="space-y-3">
            {filteredUnits.map((unit) => {
              const open = isOpen(unit.id)
              return (
                <section key={unit.id} className="card overflow-hidden">
                  <button
                    onClick={() => toggle(unit.id)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-3.5 px-4 py-4 text-left transition hover:bg-ink-50/60 sm:px-5"
                  >
                    <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[12px] font-bold', open ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600')}>
                      {unit.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-ink-900">{unit.title}</span>
                      <span className="mt-0.5 block truncate text-[11.5px] text-ink-400">
                        {unit.topics.length} topics
                        {unit.description ? ` · ${unit.description}` : ''}
                      </span>
                    </span>
                    <ChevronDown size={16} className={cn('shrink-0 text-ink-400 transition-transform duration-200', open && 'rotate-180 text-ink-700')} />
                  </button>

                  {open && (
                    <ul className="animate-fade-in divide-y divide-ink-50 border-t border-ink-100">
                      {unit.topics.map((topic) => (
                        <li key={topic.id}>
                          <Link
                            to={`/academics/${subject.id}/topics/${topic.id}`}
                            className="group flex items-start gap-3 px-4 py-3.5 transition hover:bg-violet-50/40 sm:px-5 sm:pl-[62px]"
                          >
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-400 group-hover:border-violet-200 group-hover:text-violet-600">
                              <Layers size={12} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center gap-2">
                                <span className="text-[13px] font-medium leading-6 text-ink-800 group-hover:text-violet-800">{topic.title}</span>
                                {topic.important && <Badge tone="amber" size="xs" icon={Sparkles}>Important</Badge>}
                              </span>
                              <span className="mt-0.5 block text-[11.5px] leading-5 text-ink-500">{topic.summary}</span>
                              <span className="mt-1.5 flex flex-wrap items-center gap-3 text-[10.5px] font-medium text-ink-400">
                                <span className="flex items-center gap-1"><FileText size={10} /> Notes</span>
                                <span className="flex items-center gap-1"><Video size={10} /> {topic.video?.duration || 'Video'}</span>
                                <span className="flex items-center gap-1"><MessageSquare size={10} /> {topic.faqs.length} FAQs</span>
                              </span>
                            </span>
                            <ArrowRight size={14} className="mt-1.5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-violet-600" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )
            })}
          </div>
        )}
      </PageContainer>
    </>
  )
}
