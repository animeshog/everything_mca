import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, MapPin, Building2, Briefcase, IndianRupee, Users, SlidersHorizontal,
  X, ChevronDown, Sparkles, ArrowUpRight, ShieldAlert
} from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { useData } from '../../context/DataContext'
import { formatCtc, matchesQuery, cn } from '../../lib/utils'

const CTC_BUCKETS = [
  { id: 'any', label: 'Any CTC' },
  { id: 'lt8', label: 'Under ₹8 LPA', test: (c) => c.ctc < 8 },
  { id: '8to12', label: '₹8 – 12 LPA', test: (c) => c.ctc >= 8 && c.ctc < 12 },
  { id: 'gt12', label: '₹12 LPA+', test: (c) => c.ctc >= 12 }
]

export default function PlacementHub() {
  const { companies, experiences } = useData()
  const [query, setQuery] = useState('')
  const [ctc, setCtc] = useState('any')
  const [location, setLocation] = useState('all')
  const [role, setRole] = useState('all')
  const [skill, setSkill] = useState('all')
  const [eligibility, setEligibility] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const locations = useMemo(() => [...new Set(companies.flatMap((c) => c.locations))].sort(), [companies])
  const roles = useMemo(() => [...new Set(companies.flatMap((c) => c.roles.map((r) => r.title)))].sort(), [companies])
  const skills = useMemo(() => [...new Set(companies.flatMap((c) => c.skills.map((s) => s.name)))].sort(), [companies])

  const filtered = useMemo(() => {
    const bucket = CTC_BUCKETS.find((b) => b.id === ctc)
    return companies.filter((c) => {
      if (query && !matchesQuery(`${c.name} ${c.industry} ${c.locations.join(' ')} ${c.skills.map((s) => s.name).join(' ')} ${c.roles.map((r) => r.title).join(' ')}`, query)) return false
      if (bucket?.test && !bucket.test(c)) return false
      if (location !== 'all' && !c.locations.includes(location)) return false
      if (role !== 'all' && !c.roles.some((r) => r.title === role)) return false
      if (skill !== 'all' && !c.skills.some((s) => s.name === skill)) return false
      if (eligibility === 'no-backlog' && !/zero active|no active/i.test(c.eligibility.backlogs)) return false
      if (eligibility === '60' && !/6\d%/.test(c.eligibility.academicCutoff)) return false
      return true
    })
  }, [companies, query, ctc, location, role, skill, eligibility])

  const stats = useMemo(
    () => ({
      total: companies.length,
      visiting: companies.filter((c) => c.lastVisited >= 2025).length,
      roles: companies.reduce((n, c) => n + c.roles.length, 0),
      experiences: experiences.length
    }),
    [companies, experiences]
  )

  const activeFilters = [ctc !== 'any', location !== 'all', role !== 'all', skill !== 'all', eligibility !== 'all'].filter(Boolean).length

  const reset = () => {
    setQuery('')
    setCtc('any')
    setLocation('all')
    setRole('all')
    setSkill('all')
    setEligibility('all')
  }

  return (
    <>
      <Topbar title="Placement Hub" subtitle="Demo company directory and interview experiences" />
      <PageContainer>
        <header className="mb-5">
          <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-ink-900">Your career starts here.</h2>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
            Browse demo company profiles, compare hiring stages and read sample interview experiences.
            Everything here is fictional content built to show the product experience.
          </p>
        </header>

        <div className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5">
          <ShieldAlert size={14} className="mt-0.5 shrink-0 text-amber-600" />
          <p className="text-[12px] leading-5 text-amber-800">
            <span className="font-semibold">Demo data notice.</span> Company names appear for realism only. CTC
            figures, eligibility rules, hiring stages and experiences are illustrative samples — not real
            placement information or college claims.
          </p>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            { icon: Building2, label: 'Companies', value: stats.total, tone: 'text-violet-600 bg-violet-50' },
            { icon: Users, label: 'Visiting this year', value: stats.visiting, tone: 'text-blue-600 bg-blue-50' },
            { icon: Briefcase, label: 'Open roles', value: stats.roles, tone: 'text-emerald-600 bg-emerald-50' },
            { icon: Sparkles, label: 'Experiences', value: stats.experiences, tone: 'text-amber-600 bg-amber-50' }
          ].map((s) => {
            const Icon = s.icon
            return (
              <div key={s.label} className="card flex items-center gap-3 p-3.5">
                <span className={cn('flex h-9 w-9 items-center justify-center rounded-xl', s.tone)}>
                  <Icon size={16} />
                </span>
                <div>
                  <p className="font-display text-[18px] font-bold leading-none text-ink-900">{s.value}</p>
                  <p className="mt-1 text-[11px] font-medium text-ink-500">{s.label}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company, role, location or skill (e.g. SQL)…"
              className="input pl-10 pr-9"
              aria-label="Search companies"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Clear search">
                <X size={13} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={cn('btn shrink-0', showFilters || activeFilters ? 'btn-primary' : 'btn-outline')}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilters > 0 && <span className="rounded-full bg-white/20 px-1.5 text-[10.5px]">{activeFilters}</span>}
          </button>
          <Link to="/placement/experiences" className="btn-outline shrink-0">
            Experiences
          </Link>
        </div>

        {showFilters && (
          <div className="card mb-4 animate-fade-in p-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink-500">CTC band</span>
                <select value={ctc} onChange={(e) => setCtc(e.target.value)} className="input py-2 text-[12.5px]">
                  {CTC_BUCKETS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink-500">Location</span>
                <select value={location} onChange={(e) => setLocation(e.target.value)} className="input py-2 text-[12.5px]">
                  <option value="all">All locations</option>
                  {locations.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink-500">Role</span>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="input py-2 text-[12.5px]">
                  <option value="all">All roles</option>
                  {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink-500">Skill</span>
                <select value={skill} onChange={(e) => setSkill(e.target.value)} className="input py-2 text-[12.5px]">
                  <option value="all">All skills</option>
                  {skills.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink-500">Eligibility</span>
                <select value={eligibility} onChange={(e) => setEligibility(e.target.value)} className="input py-2 text-[12.5px]">
                  <option value="all">Any eligibility</option>
                  <option value="no-backlog">No active backlogs</option>
                  <option value="60">60%+ cutoff</option>
                </select>
              </label>
            </div>
            {activeFilters > 0 && (
              <div className="mt-3 flex justify-end">
                <button onClick={reset} className="text-[11.5px] font-semibold text-ink-500 hover:text-ink-800">Reset filters</button>
              </div>
            )}
          </div>
        )}

        <div className="mb-3 flex items-center justify-between">
          <p className="text-[12.5px] text-ink-500">
            Showing <span className="font-semibold text-ink-800">{filtered.length}</span> of {companies.length} companies
          </p>
          <div className="flex gap-3 text-[11.5px] font-medium text-ink-400">
            <Link to="/placement/prep" className="hover:text-violet-600">Prep hub →</Link>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No companies match those filters"
            message="Try widening the CTC band, clearing the location filter or searching for a skill instead."
            action={<button onClick={reset} className="btn-outline">Reset filters</button>}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((c) => (
              <Link key={c.id} to={`/placement/companies/${c.id}`} className="card card-hover group flex flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[13px] font-bold text-white shadow-soft', c.color)}>
                      {c.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[15px] font-semibold text-ink-900 group-hover:text-violet-700">{c.name}</h3>
                      <p className="truncate text-[11.5px] text-ink-400">{c.industry}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-ink-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-600" />
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  <Badge tone="emerald" size="xs" icon={IndianRupee}>{formatCtc(c.ctc)}</Badge>
                  <Badge tone="neutral" size="xs" icon={MapPin}>{c.locations[0]}</Badge>
                  {c.locations.length > 1 && <Badge tone="neutral" size="xs">+{c.locations.length - 1}</Badge>}
                </div>

                <p className="mt-3 line-clamp-2 flex-1 text-[12px] leading-5 text-ink-500">
                  {c.roles.map((r) => r.title).slice(0, 2).join(' · ')}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.skills.slice(0, 3).map((s) => <span key={s.name} className="tag">{s.name}</span>)}
                  {c.skills.length > 3 && <span className="tag">+{c.skills.length - 3}</span>}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
                  <span className="text-[11px] font-medium text-ink-400">
                    Last visited <span className="font-semibold text-ink-600">{c.lastVisited}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-ink-700">{c.roles.length} open roles</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </PageContainer>
    </>
  )
}
