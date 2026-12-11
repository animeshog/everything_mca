import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, Filter, Quote, ShieldAlert, ChevronDown, ThumbsUp, ThumbsDown,
  Clock3, Sparkles, X, ListChecks, Lightbulb
} from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { useData } from '../../context/DataContext'
import { matchesQuery, cn } from '../../lib/utils'

export default function Experiences() {
  const { experiences, companies } = useData()
  const [query, setQuery] = useState('')
  const [company, setCompany] = useState('all')
  const [year, setYear] = useState('all')
  const [round, setRound] = useState('all')
  const [verdict, setVerdict] = useState('all')
  const [expanded, setExpanded] = useState(new Set())

  const years = useMemo(() => [...new Set(experiences.map((e) => e.year))].sort((a, b) => b - a), [experiences])
  const rounds = useMemo(() => [...new Set(experiences.map((e) => e.roundType))], [experiences])

  const filtered = useMemo(
    () =>
      experiences.filter((e) => {
        if (company !== 'all' && e.companyId !== company) return false
        if (year !== 'all' && String(e.year) !== year) return false
        if (round !== 'all' && e.roundType !== round) return false
        if (verdict !== 'all' && e.verdict !== verdict) return false
        if (query && !matchesQuery(`${e.companyName} ${e.role} ${e.summary} ${(e.tags || []).join(' ')}`, query)) return false
        return true
      }),
    [experiences, company, year, round, verdict, query]
  )

  const toggle = (id) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const reset = () => {
    setQuery('')
    setCompany('all')
    setYear('all')
    setRound('all')
    setVerdict('all')
  }

  return (
    <>
      <Topbar title="Interview Experiences" subtitle="Fictional demo profiles" />
      <PageContainer>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">Experiences & prep</h2>
            <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
              Rounds, questions and strategies from sample profiles. Use these to understand process shape — not as
              official question banks.
            </p>
          </div>
          <Link to="/placement/prep" className="btn-outline btn-sm shrink-0">Open prep hub</Link>
        </div>

        <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5">
          <ShieldAlert size={14} className="mt-0.5 shrink-0 text-amber-600" />
          <p className="text-[12px] leading-5 text-amber-800">
            <span className="font-semibold">All profiles are fictional.</span> Names are anonymised placeholders and
            no real student, interview or outcome is represented.
          </p>
        </div>

        <div className="card mb-4 p-3.5">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
            <div className="relative lg:col-span-2">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search company, role or tag…"
                className="input py-2 pl-9 pr-8 text-[12.5px]"
                aria-label="Search experiences"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Clear search">
                  <X size={12} />
                </button>
              )}
            </div>
            <select value={company} onChange={(e) => setCompany(e.target.value)} className="input py-2 text-[12.5px]" aria-label="Filter by company">
              <option value="all">All companies</option>
              {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="input py-2 text-[12.5px]" aria-label="Filter by year">
              <option value="all">All years</option>
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <select value={round} onChange={(e) => setRound(e.target.value)} className="input py-2 text-[12.5px]" aria-label="Filter by round type">
              <option value="all">All round types</option>
              {rounds.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <select value={verdict} onChange={(e) => setVerdict(e.target.value)} className="input py-2 text-[12.5px]" aria-label="Filter by outcome">
              <option value="all">Any outcome</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <p className="text-[12.5px] text-ink-500">
            <span className="font-semibold text-ink-800">{filtered.length}</span> experiences
          </p>
          <div className="flex gap-1.5">
            {verdict !== 'all' && (
              <button onClick={() => setVerdict('all')} className="chip">
                {verdict} <X size={10} />
              </button>
            )}
            {(company !== 'all' || year !== 'all' || round !== 'all' || query) && (
              <button onClick={reset} className="text-[11.5px] font-semibold text-ink-500 hover:text-ink-800">Clear all</button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Filter}
            title="No experiences match these filters"
            message="Try a different company, year or round type."
            action={<button onClick={reset} className="btn-outline">Reset filters</button>}
          />
        ) : (
          <ul className="space-y-3">
            {filtered.map((e) => {
              const isOpen = expanded.has(e.id)
              return (
                <li key={e.id} className="card overflow-hidden p-0">
                  <button onClick={() => toggle(e.id)} aria-expanded={isOpen} className="flex w-full items-start gap-3.5 p-4 text-left transition hover:bg-ink-50/40 sm:p-5">
                    <span className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold text-white',
                      companies.find((c) => c.id === e.companyId)?.color || 'bg-ink-700'
                    )}>
                      {e.companyName.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[13.5px] font-semibold text-ink-900">{e.companyName}</span>
                        <span className="text-[12.5px] text-ink-500">— {e.role}</span>
                        <Badge tone={e.verdict === 'Selected' ? 'emerald' : e.verdict === 'Rejected' ? 'rose' : 'neutral'} size="xs">
                          {e.verdict === 'Selected' ? <ThumbsUp size={9} /> : <ThumbsDown size={9} />}
                          {e.verdict}
                        </Badge>
                      </span>
                      <span className="mt-1 block text-[12px] leading-5 text-ink-500">{e.summary}</span>
                      <span className="mt-1.5 flex flex-wrap items-center gap-2.5 text-[10.5px] font-medium text-ink-400">
                        <span className="flex items-center gap-1"><Clock3 size={10} /> {e.year}</span>
                        <span>{e.roundType} round</span>
                        <span>{e.author}</span>
                        {(e.tags || []).slice(0, 2).map((t) => (
                          <span key={t} className="rounded bg-ink-100 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-ink-500">{t}</span>
                        ))}
                      </span>
                    </span>
                    <ChevronDown size={16} className={cn('mt-1 shrink-0 text-ink-400 transition-transform', isOpen && 'rotate-180')} />
                  </button>

                  {isOpen && (
                    <div className="animate-fade-in border-t border-ink-100 px-4 pb-4 pt-3.5 sm:px-5">
                      <div className="grid gap-4 lg:grid-cols-2">
                        <div>
                          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                            <ListChecks size={11} /> Rounds
                          </p>
                          <ol className="space-y-2">
                            {e.rounds.map((r, i) => (
                              <li key={i} className="rounded-lg border border-ink-100 bg-ink-50/50 px-3 py-2">
                                <p className="text-[11.5px] font-semibold text-ink-800">
                                  <span className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded bg-white text-[9px] font-bold text-ink-500">{i + 1}</span>
                                  {r.name}
                                </p>
                                <p className="mt-1 text-[11.5px] leading-5 text-ink-500">{r.detail}</p>
                              </li>
                            ))}
                          </ol>
                        </div>
                        <div>
                          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                            <Sparkles size={11} /> Questions asked
                          </p>
                          <ul className="space-y-1.5">
                            {e.questions.map((q, i) => (
                              <li key={i} className="flex items-start gap-2 rounded-lg border border-ink-100 px-2.5 py-1.5 text-[11.5px] leading-5 text-ink-600">
                                <span className="mt-0.5 shrink-0 text-[10px] font-bold text-violet-500">Q{i + 1}</span>
                                {q}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 rounded-lg border border-violet-100 bg-violet-50/60 px-3 py-2.5">
                            <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wide text-violet-700">
                              <Lightbulb size={11} /> Strategy
                            </p>
                            <p className="mt-1 text-[11.5px] leading-5 text-violet-900">{e.strategy}</p>
                          </div>
                        </div>
                      </div>

                      {e.advice && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-100 bg-emerald-50/60 px-3 py-2.5">
                          <Quote size={12} className="mt-0.5 shrink-0 text-emerald-600" />
                          <div>
                            <p className="text-[10.5px] font-bold uppercase tracking-wide text-emerald-700">Advice</p>
                            <p className="mt-0.5 text-[11.5px] leading-5 text-emerald-900">{e.advice}</p>
                          </div>
                        </div>
                      )}

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <p className="flex items-start gap-1.5 text-[10px] leading-4 text-ink-400">
                          <ShieldAlert size={10} className="mt-0.5 shrink-0" /> {e.consent}
                        </p>
                        <Link to={`/placement/companies/${e.companyId}`} className="text-[11.5px] font-semibold text-violet-600 hover:text-violet-700">
                          View {e.companyName} profile →
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </PageContainer>
    </>
  )
}
