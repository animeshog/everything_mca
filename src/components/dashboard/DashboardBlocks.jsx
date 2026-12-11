import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Briefcase, Megaphone, Clock, TrendingUp, ChevronRight, Building2, Sparkles } from 'lucide-react'
import Badge from '../ui/Badge'
import { formatCtc, relativeTime, greeting } from '../../lib/utils'

export function WelcomeBanner({ user, stats }) {
  const first = user?.name?.split(' ')[0] || 'there'
  return (
    <section className="relative overflow-hidden rounded-2xl border border-ink-200/70 bg-ink-950 p-6 sm:p-7">
      <div className="absolute inset-0 grid-fade opacity-[0.16]" aria-hidden="true" />
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-500/25 blur-[80px]" aria-hidden="true" />
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-violet-200">
            <Sparkles size={11} />
            {greeting()}, {first} 👋
          </p>
          <h2 className="font-display text-[23px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[26px]">
            Ready to make today productive?
          </h2>
          <p className="mt-2 text-[13.5px] leading-6 text-ink-300">
            You have {stats.notesThisWeek} new notes this week and {stats.openRoles} demo roles open across{' '}
            {stats.visitingCompanies} companies. Pick one thing and start.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/academics" className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-[12.5px] font-semibold text-ink-900 transition hover:bg-ink-100">
              Continue studying <ArrowUpRight size={13} />
            </Link>
            <Link to="/placement" className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-white/10">
              Explore placement hub
            </Link>
          </div>
        </div>
        <div className="flex shrink-0 gap-5 sm:gap-6">
          {[
            { label: 'Subjects', value: stats.subjects },
            { label: 'Companies', value: stats.companies },
            { label: 'Experiences', value: stats.experiences }
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-[22px] font-bold leading-none text-white">{s.value}</p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HeroCards({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Link
        to="/academics"
        className="group relative overflow-hidden rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lift"
      >
        <div className="flex items-start justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-soft">
            <BookOpen size={18} strokeWidth={2} />
          </span>
          <ArrowUpRight size={16} className="text-violet-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-600" />
        </div>
        <h3 className="mt-4 font-display text-[16px] font-semibold text-ink-900">Academics</h3>
        <p className="mt-1 text-[12.5px] leading-5 text-ink-500">
          {stats.subjects} subjects · {stats.topics} topics with notes, videos and FAQs.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <Badge tone="violet" size="xs">{stats.units} units</Badge>
          <Badge tone="neutral" size="xs">{stats.pdfs} PDFs</Badge>
          <Badge tone="neutral" size="xs">{stats.videos} videos</Badge>
        </div>
      </Link>

      <Link
        to="/placement"
        className="group relative overflow-hidden rounded-2xl border border-blue-200/70 bg-gradient-to-br from-blue-50 via-white to-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lift"
      >
        <div className="flex items-start justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-500 text-white shadow-soft">
            <Briefcase size={18} strokeWidth={2} />
          </span>
          <ArrowUpRight size={16} className="text-blue-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
        </div>
        <h3 className="mt-4 font-display text-[16px] font-semibold text-ink-900">Placement Hub</h3>
        <p className="mt-1 text-[12.5px] leading-5 text-ink-500">
          {stats.companies} demo companies · {stats.openRoles} open roles · {stats.experiences} experiences.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <Badge tone="blue" size="xs">{stats.visitingCompanies} visiting</Badge>
          <Badge tone="neutral" size="xs">Prep guides</Badge>
          <Badge tone="neutral" size="xs">Demo data</Badge>
        </div>
      </Link>
    </div>
  )
}

export function RecentNotes({ subjects }) {
  const notes = subjects
    .flatMap((s) =>
      s.units.flatMap((u) =>
        u.topics.map((t) => ({
          id: t.id,
          title: t.title,
          subject: s.name,
          subjectId: s.id,
          unit: u.number,
          important: t.important
        }))
      )
    )
    .slice(0, 5)

  return (
    <section className="card p-0">
      <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Clock size={15} className="text-ink-400" />
          <h3 className="section-title">Recent notes</h3>
        </div>
        <Link to="/resources" className="text-[12px] font-semibold text-violet-600 hover:text-violet-700">View all</Link>
      </div>
      <ul className="divide-y divide-ink-50">
        {notes.map((n) => (
          <li key={n.id}>
            <Link to={`/academics/${n.subjectId}/topics/${n.id}`} className="group flex items-center gap-3 px-5 py-3 transition hover:bg-ink-50/70">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-[11px] font-bold text-violet-700">
                {n.subject.slice(0, 2).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-ink-800 group-hover:text-ink-950">{n.title}</span>
                <span className="block truncate text-[11.5px] text-ink-400">{n.subject} · Unit {n.unit}</span>
              </span>
              {n.important && <Badge tone="amber" size="xs">Key</Badge>}
              <ChevronRight size={14} className="shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-ink-500" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ViewedSubjects({ subjects, viewed = ['dbms', 'dsa', 'web'] }) {
  const list = subjects.filter((s) => viewed.includes(s.id))
  const accents = {
    violet: 'bg-violet-500',
    blue: 'bg-electric-500',
    amber: 'bg-amber-500',
    emerald: 'bg-emerald-500',
    cyan: 'bg-cyan-500',
    rose: 'bg-rose-500'
  }

  return (
    <section className="card p-0">
      <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <TrendingUp size={15} className="text-ink-400" />
          <h3 className="section-title">Viewed subjects</h3>
        </div>
        <Link to="/academics" className="text-[12px] font-semibold text-violet-600 hover:text-violet-700">All subjects</Link>
      </div>
      <ul className="divide-y divide-ink-50">
        {list.map((s) => (
          <li key={s.id}>
            <Link to={`/academics/${s.id}`} className="group flex items-center gap-3 px-5 py-3 transition hover:bg-ink-50/70">
              <span className={`h-8 w-1 shrink-0 rounded-full ${accents[s.accent] || 'bg-violet-500'}`} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-ink-800">{s.name}</span>
                <span className="block truncate text-[11.5px] text-ink-400">{s.code} · {s.topicCount} topics</span>
              </span>
              <span className="shrink-0 text-[11px] font-medium text-ink-400">{s.units.length}u</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function UpcomingPlacements({ companies }) {
  const list = [...companies].sort((a, b) => b.lastVisited - a.lastVisited).slice(0, 4)
  return (
    <section className="card p-0">
      <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Building2 size={15} className="text-ink-400" />
          <h3 className="section-title">Upcoming placements</h3>
        </div>
        <Link to="/placement" className="text-[12px] font-semibold text-violet-600 hover:text-violet-700">Open hub</Link>
      </div>
      <ul className="divide-y divide-ink-50">
        {list.map((c) => (
          <li key={c.id}>
            <Link to={`/placement/companies/${c.id}`} className="group flex items-center gap-3 px-5 py-3 transition hover:bg-ink-50/70">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10.5px] font-bold text-white ${c.color}`}>
                {c.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-ink-800">{c.name}</span>
                <span className="block truncate text-[11.5px] text-ink-400">{c.roles[0]?.title} · {c.locations[0]}</span>
              </span>
              <span className="shrink-0 text-[11.5px] font-semibold text-emerald-600">{formatCtc(c.ctc)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-t border-ink-100 bg-amber-50/60 px-5 py-2">
        <p className="text-[10.5px] font-medium text-amber-700">Demo schedule — fictional company dates</p>
      </div>
    </section>
  )
}

export function AnnouncementFeed({ announcements }) {
  return (
    <section className="card p-0">
      <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Megaphone size={15} className="text-ink-400" />
          <h3 className="section-title">Announcements</h3>
        </div>
        <Link to="/announcements" className="text-[12px] font-semibold text-violet-600 hover:text-violet-700">See all</Link>
      </div>
      <ul className="divide-y divide-ink-50">
        {announcements.slice(0, 3).map((a) => (
          <li key={a.id} className="px-5 py-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-medium leading-5 text-ink-800">{a.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[12px] leading-5 text-ink-500">{a.body}</p>
                <p className="mt-1.5 text-[11px] text-ink-400">{a.author} · {relativeTime(a.date)}</p>
              </div>
              {a.pinned && <Badge tone="violet" size="xs">Pinned</Badge>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
