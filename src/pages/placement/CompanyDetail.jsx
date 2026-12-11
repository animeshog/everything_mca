import { useMemo, useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import {
  Building2, Globe, Briefcase, GraduationCap, Wrench, GitBranch, BookOpen,
  Users, MapPin, IndianRupee, ArrowUpRight, Bookmark, BookmarkCheck, CheckCircle2,
  AlertTriangle, Quote, ShieldAlert, ExternalLink
} from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { formatCtc, cn, titleCase } from '../../lib/utils'

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: Building2 },
  { id: 'roles', label: 'Open Roles', icon: Briefcase },
  { id: 'eligibility', label: 'Eligibility', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'process', label: 'Selection Process', icon: GitBranch },
  { id: 'prep', label: 'Prep Guide', icon: BookOpen },
  { id: 'experiences', label: 'Experiences', icon: Users }
]

const STAGE_TONES = {
  oa: 'border-violet-200 bg-violet-50 text-violet-700',
  coding: 'border-blue-200 bg-blue-50 text-blue-700',
  tech: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  managerial: 'border-amber-200 bg-amber-50 text-amber-700',
  hr: 'border-rose-200 bg-rose-50 text-rose-700'
}

function DifficultyMeter({ level }) {
  const map = { Moderate: 2, Challenging: 3, 'Very challenging': 4 }
  const filled = map[level] || 2
  return (
    <div className="flex items-center gap-1" title={`Hiring difficulty (demo): ${level}`}>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className={cn('h-1.5 w-5 rounded-full', i <= filled ? 'bg-violet-500' : 'bg-ink-200')} />
      ))}
    </div>
  )
}

export default function CompanyDetail() {
  const { companyId } = useParams()
  const { companies, experiences, toggleBookmark, isBookmarked } = useData()
  const { success } = useToast()
  const [section, setSection] = useState('overview')

  const company = companies.find((c) => c.id === companyId)
  const companyExperiences = useMemo(
    () => experiences.filter((e) => e.companyId === companyId),
    [experiences, companyId]
  )

  if (!company) return <Navigate to="/placement" replace />

  const bookmarked = isBookmarked(`company:${company.id}`)

  const currentIndex = SECTIONS.findIndex((s) => s.id === section)

  return (
    <>
      <Topbar title={company.name} subtitle={`${company.industry} · Demo profile`} />
      <PageContainer>
        <div className="mb-5">
          <Breadcrumbs items={[{ label: 'Placement Hub', to: '/placement' }, { label: company.name }]} />
        </div>

        {/* Company header */}
        <section className="card mb-4 overflow-hidden p-0">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <span className={cn('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[16px] font-bold text-white shadow-lift', company.color)}>
                  {company.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-ink-900">{company.name}</h2>
                  <p className="mt-0.5 text-[12.5px] text-ink-500">{company.legalName}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <Badge tone="violet" size="xs">{company.industry}</Badge>
                    <Badge tone="emerald" size="xs" icon={IndianRupee}>{company.ctcRange}</Badge>
                    <Badge tone="neutral" size="xs">Visited {company.lastVisited}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <button
                  onClick={() => {
                    const added = toggleBookmark({
                      id: `company:${company.id}`,
                      kind: 'company',
                      title: company.name,
                      meta: `${company.industry} · ${company.ctcRange}`,
                      to: `/placement/companies/${company.id}`
                    })
                    success(added ? 'Company bookmarked.' : 'Bookmark removed.', { title: added ? 'Saved' : 'Removed' })
                  }}
                  className={cn('btn btn-sm', bookmarked ? 'border border-violet-200 bg-violet-50 text-violet-700' : 'btn-outline')}
                >
                  {bookmarked ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                  {bookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
                <div className="text-right">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-ink-400">Hiring difficulty</p>
                  <DifficultyMeter level={company.hiringDifficulty} />
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-ink-100 pt-4 sm:grid-cols-4">
              {[
                { label: 'Open roles', value: company.roles.length },
                { label: 'Locations', value: company.locations.length },
                { label: 'Hiring stages', value: company.stages.length },
                { label: 'Experiences', value: companyExperiences.length }
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-[17px] font-bold leading-none text-ink-900">{s.value}</p>
                  <p className="mt-1 text-[10.5px] font-medium uppercase tracking-wide text-ink-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section tabs */}
          <div className="flex gap-1 overflow-x-auto border-t border-ink-100 bg-ink-50/60 px-2 py-1.5 no-scrollbar" role="tablist">
            {SECTIONS.map((s) => {
              const Icon = s.icon
              const active = section === s.id
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSection(s.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-semibold transition',
                    active ? 'bg-white text-ink-900 shadow-soft' : 'text-ink-500 hover:bg-white/70 hover:text-ink-800'
                  )}
                >
                  <Icon size={13} />
                  {s.label}
                </button>
              )
            })}
          </div>
        </section>

        <div className="card p-5 animate-fade-in sm:p-6">
          {section === 'overview' && (
            <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
              <div>
                <h3 className="section-title mb-2">About {company.name}</h3>
                <p className="text-[13.5px] leading-7 text-ink-600">{company.bio}</p>
                <p className="mt-3 text-[13px] leading-6 text-ink-500">
                  Roles at this organisation span {company.roles.map((r) => r.title).join(', ')}. Demo profiles are
                  built to show how a real company page would present hiring context.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {company.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
              <aside className="space-y-2.5">
                {[
                  { icon: Building2, label: 'Industry', value: company.industry },
                  { icon: Users, label: 'Company size', value: company.size },
                  { icon: MapPin, label: 'Locations', value: company.locations.join(', ') },
                  { icon: IndianRupee, label: 'CTC band', value: company.ctcRange }
                ].map((row) => {
                  const Icon = row.icon
                  return (
                    <div key={row.label} className="flex items-start gap-2.5 rounded-xl border border-ink-200 bg-ink-50/50 px-3 py-2.5">
                      <Icon size={13} className="mt-0.5 shrink-0 text-ink-400" />
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">{row.label}</p>
                        <p className="text-[12px] leading-5 text-ink-700">{row.value}</p>
                      </div>
                    </div>
                  )
                })}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a href={company.website} target="_blank" rel="noreferrer noopener" className="btn-outline btn-sm text-[11.5px]">
                    <Globe size={12} /> Website
                  </a>
                  <a href={company.careersUrl} target="_blank" rel="noreferrer noopener" className="btn-outline btn-sm text-[11.5px]">
                    <ExternalLink size={12} /> Careers
                  </a>
                </div>
                <p className="text-[10.5px] leading-4 text-ink-400">Links are demo placeholders.</p>
              </aside>
            </div>
          )}

          {section === 'roles' && (
            <div>
              <h3 className="section-title mb-1">Open roles</h3>
              <p className="muted mb-4">Demo openings. Compensation figures are illustrative.</p>
              <ul className="space-y-2.5">
                {company.roles.map((r) => (
                  <li key={r.id} className="rounded-xl border border-ink-200 p-4 transition hover:border-ink-300 hover:shadow-soft">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-[14px] font-semibold text-ink-900">{r.title}</h4>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2.5 text-[11.5px] text-ink-500">
                          <span className="flex items-center gap-1"><MapPin size={11} /> {r.location}</span>
                          <span className="flex items-center gap-1"><Briefcase size={11} /> {r.jobType}</span>
                          <span className="flex items-center gap-1"><Users size={11} /> {r.openings} openings</span>
                        </div>
                      </div>
                      <Badge tone="emerald" size="sm" icon={IndianRupee}>{formatCtc(r.ctc)}</Badge>
                    </div>
                    <p className="mt-2.5 text-[12.5px] leading-6 text-ink-500">{r.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section === 'eligibility' && (
            <div>
              <h3 className="section-title mb-1">Eligibility criteria</h3>
              <p className="muted mb-4">Sample criteria written to demonstrate structure, not real policy.</p>
              <dl className="grid gap-2.5 sm:grid-cols-2">
                {[
                  { label: 'Degree', value: company.eligibility.degree },
                  { label: 'Academic cutoff', value: company.eligibility.academicCutoff },
                  { label: 'Backlogs', value: company.eligibility.backlogs },
                  { label: 'Education gap', value: company.eligibility.gap }
                ].map((row) => (
                  <div key={row.label} className="rounded-xl border border-ink-200 bg-white p-3.5">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">{row.label}</dt>
                    <dd className="mt-1 text-[12.5px] leading-5 text-ink-700">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-400">Additional conditions</p>
                <ul className="space-y-1.5">
                  {company.eligibility.conditions.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-[12.5px] leading-6 text-ink-600">
                      <CheckCircle2 size={13} className="mt-1 shrink-0 text-emerald-500" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5">
                <AlertTriangle size={13} className="mt-0.5 shrink-0 text-amber-600" />
                <p className="text-[11px] leading-4 text-amber-800">Fictional criteria for demonstration. Always verify with the official careers page.</p>
              </div>
            </div>
          )}

          {section === 'skills' && (
            <div>
              <h3 className="section-title mb-1">Skills they look for</h3>
              <p className="muted mb-4">Tap any skill to see related topics in your syllabus.</p>
              <div className="flex flex-wrap gap-2">
                {company.skills.map((s) => (
                  <Link
                    key={s.name}
                    to={`/resources?q=${encodeURIComponent(s.name)}`}
                    className={cn(
                      'group inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-[12.5px] font-semibold transition',
                      s.level === 'Core'
                        ? 'border-violet-200 bg-violet-50 text-violet-700 hover:border-violet-300 hover:bg-violet-100'
                        : 'border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:bg-ink-50'
                    )}
                  >
                    {s.name}
                    <span className={cn(
                      'rounded-md px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide',
                      s.level === 'Core' ? 'bg-violet-600 text-white' : 'bg-ink-100 text-ink-500'
                    )}>
                      {s.level}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-3.5">
                  <p className="text-[11.5px] font-semibold text-violet-800">Core skills</p>
                  <p className="mt-1 text-[11.5px] leading-5 text-violet-700">
                    Interviewers assume these without prompting — expect direct questions.
                  </p>
                </div>
                <div className="rounded-xl border border-ink-200 bg-ink-50/60 p-3.5">
                  <p className="text-[11.5px] font-semibold text-ink-700">Plus skills</p>
                  <p className="mt-1 text-[11.5px] leading-5 text-ink-500">
                    Helpful differentiators. Mention them if you can defend the depth.
                  </p>
                </div>
              </div>
            </div>
          )}

          {section === 'process' && (
            <div>
              <h3 className="section-title mb-1">Selection process</h3>
              <p className="muted mb-5">A configurable {company.stages.length}-stage demo timeline.</p>
              <ol className="relative space-y-3">
                {company.stages.map((st, i) => (
                  <li key={st.id || st.name} className="relative flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[11.5px] font-bold', STAGE_TONES[st.type] || STAGE_TONES.oa)}>
                        {i + 1}
                      </span>
                      {i < company.stages.length - 1 && <span className="mt-1 w-px flex-1 bg-ink-200" aria-hidden="true" />}
                    </div>
                    <div className="mb-1 min-w-0 flex-1 rounded-xl border border-ink-200 bg-white p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-[13.5px] font-semibold text-ink-900">{st.name}</h4>
                        <div className="flex items-center gap-1.5">
                          <Badge tone="neutral" size="xs">{titleCase(st.type === 'oa' ? 'OA' : st.type)}</Badge>
                          {st.duration && <Badge tone="neutral" size="xs">{st.duration}</Badge>}
                        </div>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-6 text-ink-500">{st.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-violet-200 bg-violet-50/60 px-3 py-2.5">
                <GitBranch size={13} className="mt-0.5 shrink-0 text-violet-600" />
                <p className="text-[11px] leading-4 text-violet-800">
                  Stage order varies by role and year. Admins can reconfigure stages from the admin dashboard.
                </p>
              </div>
            </div>
          )}

          {section === 'prep' && (
            <div>
              <h3 className="section-title mb-1">Company-specific prep guide</h3>
              <p className="muted mb-4">Three tracks, each with the highest-return topics.</p>
              <div className="grid gap-3 lg:grid-cols-3">
                {[
                  { key: 'aptitude', title: 'Aptitude', tone: 'bg-violet-50 border-violet-200', dot: 'bg-violet-500' },
                  { key: 'coding', title: 'Coding', tone: 'bg-blue-50 border-blue-200', dot: 'bg-blue-500' },
                  { key: 'technical', title: 'Technical', tone: 'bg-emerald-50 border-emerald-200', dot: 'bg-emerald-500' }
                ].map((col) => (
                  <div key={col.key} className={cn('rounded-xl border p-3.5', col.tone)}>
                    <p className="mb-2 flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wide text-ink-700">
                      <span className={cn('h-1.5 w-1.5 rounded-full', col.dot)} />
                      {col.title}
                    </p>
                    <ul className="space-y-1.5">
                      {(company.prepGuide[col.key] || []).map((item) => (
                        <li key={item} className="flex items-start gap-1.5 text-[11.5px] leading-5 text-ink-600">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/placement/prep" className="btn-outline btn-sm">Open full prep hub</Link>
                <Link to={`/resources?q=${encodeURIComponent(company.name)}`} className="btn-outline btn-sm">Related resources</Link>
              </div>
            </div>
          )}

          {section === 'experiences' && (
            <div>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="section-title mb-1">Alumni experiences</h3>
                  <p className="muted">Fictional demo profiles with sample consent notes.</p>
                </div>
                <Link to="/placement/experiences" className="btn-outline btn-sm">All experiences</Link>
              </div>

              {companyExperiences.length === 0 ? (
                <EmptyState icon={Users} title="No demo experiences for this company yet" message="Experiences are added by the placement team in the admin dashboard." />
              ) : (
                <ul className="space-y-3">
                  {companyExperiences.map((e) => (
                    <li key={e.id} className="overflow-hidden rounded-xl border border-ink-200">
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-ink-100 bg-ink-50/60 px-4 py-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[13px] font-semibold text-ink-900">{e.role}</p>
                            <Badge tone={e.verdict === 'Selected' ? 'emerald' : e.verdict === 'Rejected' ? 'rose' : 'neutral'} size="xs">
                              {e.verdict}
                            </Badge>
                          </div>
                          <p className="mt-0.5 text-[11px] text-ink-400">{e.author} · {e.authorNote} · {e.year}</p>
                        </div>
                        <Badge tone="neutral" size="xs">{e.roundType}</Badge>
                      </div>
                      <div className="px-4 py-3">
                        <p className="text-[12.5px] leading-6 text-ink-600">{e.summary}</p>
                        <div className="mt-3 space-y-2">
                          {e.rounds.map((r, i) => (
                            <div key={i} className="rounded-lg bg-ink-50/70 px-3 py-2">
                              <p className="text-[11px] font-semibold text-ink-700">{r.name}</p>
                              <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">{r.detail}</p>
                            </div>
                          ))}
                        </div>
                        {e.advice && (
                          <div className="mt-3 flex items-start gap-2 rounded-lg border border-violet-100 bg-violet-50/60 px-3 py-2">
                            <Quote size={12} className="mt-0.5 shrink-0 text-violet-500" />
                            <p className="text-[11.5px] leading-5 text-violet-900">{e.advice}</p>
                          </div>
                        )}
                        <p className="mt-2.5 flex items-start gap-1.5 text-[10px] leading-4 text-ink-400">
                          <ShieldAlert size={10} className="mt-0.5 shrink-0" /> {e.consent}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Section pager */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            onClick={() => setSection(SECTIONS[Math.max(0, currentIndex - 1)].id)}
            disabled={currentIndex === 0}
            className="btn-outline btn-sm disabled:opacity-40"
          >
            Previous section
          </button>
          <span className="text-[11px] text-ink-400">{currentIndex + 1} / {SECTIONS.length}</span>
          <button
            onClick={() => setSection(SECTIONS[Math.min(SECTIONS.length - 1, currentIndex + 1)].id)}
            disabled={currentIndex === SECTIONS.length - 1}
            className="btn-outline btn-sm disabled:opacity-40"
          >
            Next section
          </button>
        </div>
      </PageContainer>
    </>
  )
}
