import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen, Layers, FileText, Video, MessageSquare, Star, X } from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { useData } from '../../context/DataContext'
import { matchesQuery, cn } from '../../lib/utils'

const ACCENTS = {
  violet: 'bg-violet-500',
  blue: 'bg-electric-500',
  amber: 'bg-amber-500',
  emerald: 'bg-emerald-500',
  cyan: 'bg-cyan-500',
  rose: 'bg-rose-500'
}

const ICONS = { Database: BookOpen, Binary: Layers, Code2: FileText, Cpu: Layers, Network: BookOpen, Globe: BookOpen }

export default function Academics() {
  const { subjects } = useData()
  const [query, setQuery] = useState('')
  const [semester, setSemester] = useState('all')

  const semesters = useMemo(() => [...new Set(subjects.map((s) => s.semester))].sort(), [subjects])

  const filtered = useMemo(
    () =>
      subjects.filter(
        (s) =>
          (semester === 'all' || String(s.semester) === semester) &&
          matchesQuery(`${s.name} ${s.fullName} ${s.code} ${s.description} ${(s.tags || []).join(' ')}`, query)
      ),
    [subjects, query, semester]
  )

  const totals = useMemo(
    () => ({
      units: subjects.reduce((n, s) => n + s.units.length, 0),
      topics: subjects.reduce((n, s) => n + s.topicCount, 0)
    }),
    [subjects]
  )

  return (
    <>
      <Topbar title="Academics" subtitle={`${subjects.length} subjects · ${totals.units} units · ${totals.topics} topics`} />
      <PageContainer>
        <header className="mb-6">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">Your syllabus, organised.</h2>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
            Every subject is broken into units and topics. Each topic carries written notes, a recorded
            walkthrough and an FAQ set tuned for exams and interviews.
          </p>
        </header>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subjects, codes or topics…"
              className="input pl-10 pr-10"
              aria-label="Search subjects"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-400 hover:bg-ink-100" aria-label="Clear search">
                <X size={13} />
              </button>
            )}
          </div>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setSemester('all')}
              className={cn(
                'shrink-0 rounded-xl border px-3 py-2 text-[12.5px] font-medium transition',
                semester === 'all' ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
              )}
            >
              All semesters
            </button>
            {semesters.map((s) => (
              <button
                key={s}
                onClick={() => setSemester(String(s))}
                className={cn(
                  'shrink-0 rounded-xl border px-3 py-2 text-[12.5px] font-medium transition',
                  semester === String(s) ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300'
                )}
              >
                Sem {s}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No subjects match your search"
            message="Try a different keyword, or clear the filters to see all six subjects."
            action={<button onClick={() => { setQuery(''); setSemester('all') }} className="btn-outline">Clear filters</button>}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((s) => {
              const Icon = ICONS[s.icon] || BookOpen
              const faqCount = s.units.reduce((n, u) => n + u.topics.reduce((m, t) => m + t.faqs.length, 0), 0)
              return (
                <Link
                  key={s.id}
                  to={`/academics/${s.id}`}
                  className="card card-hover group flex flex-col p-5"
                >
                  <div className="flex items-start justify-between">
                    <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-soft', ACCENTS[s.accent] || ACCENTS.violet)}>
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <div className="flex items-center gap-1.5">
                      {s.popular && <Badge tone="amber" size="xs" icon={Star}>Popular</Badge>}
                      <Badge tone="neutral" size="xs">Sem {s.semester}</Badge>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-[16px] font-semibold leading-snug text-ink-900 group-hover:text-violet-700">
                    {s.name}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] font-medium uppercase tracking-wide text-ink-400">{s.code}</p>
                  <p className="mt-2 line-clamp-2 flex-1 text-[12.5px] leading-6 text-ink-500">{s.description}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink-100 pt-3">
                    <div>
                      <p className="text-[14px] font-semibold text-ink-900">{s.units.length}</p>
                      <p className="text-[10.5px] font-medium uppercase tracking-wide text-ink-400">Units</p>
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-ink-900">{s.topicCount}</p>
                      <p className="text-[10.5px] font-medium uppercase tracking-wide text-ink-400">Topics</p>
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-ink-900">{faqCount}</p>
                      <p className="text-[10.5px] font-medium uppercase tracking-wide text-ink-400">FAQs</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(s.tags || []).slice(0, 3).map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-[11px] font-medium text-ink-400">
                    <span className="flex items-center gap-1"><FileText size={11} /> Notes</span>
                    <span className="flex items-center gap-1"><Video size={11} /> Video</span>
                    <span className="flex items-center gap-1"><MessageSquare size={11} /> FAQs</span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </PageContainer>
    </>
  )
}
