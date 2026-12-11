import { Link } from 'react-router-dom'
import {
  Sparkles, ArrowRight, BookOpen, Briefcase, Bookmark, ShieldCheck, Check,
  GraduationCap, Building2, Library, Layers, PlayCircle
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { demoCredentials } from '../data/users'

const FEATURES = [
  { icon: BookOpen, title: 'Academics, organised', body: 'Six subjects broken into units and topics. Written notes, recorded walkthroughs and FAQ sets for every single topic.' },
  { icon: Briefcase, title: 'Placement intelligence', body: 'Twelve demo company profiles with hiring stages, eligibility criteria, skills and company-specific prep guides.' },
  { icon: Library, title: 'One resource library', body: 'Notes, PDFs, videos, company kits and interview experiences in a single searchable index.' },
  { icon: Bookmark, title: 'Bookmark anything', body: 'Save a subject, a topic, a company or a resource. Your list stays in one place across the workspace.' },
  { icon: Layers, title: 'Admin control', body: 'Role-based admin dashboard with full CRUD over subjects, units, topics, companies, roles and experiences.' },
  { icon: ShieldCheck, title: 'No attendance tracking', body: 'Deliberately excludes attendance, grades, CGPA and exam results. Built for learning and placement prep only.' }
]

const STATS = [
  { value: '6', label: 'Subjects' },
  { value: '12', label: 'Demo companies' },
  { value: '15', label: 'Experiences' },
  { value: '40+', label: 'Topics' }
]

export default function Landing() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-[#FAFAFB]">
      <header className="sticky top-0 z-40 border-b border-ink-200/60 bg-[#FAFAFB]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[62px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white shadow-soft">
              <Sparkles size={17} strokeWidth={2.2} />
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-[14px] font-bold leading-tight text-ink-900">Everything MCA</span>
              <span className="block text-[10.5px] text-ink-400">One platform. Entire journey.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-ink-600 md:flex" aria-label="Landing navigation">
            <a href="#features" className="transition hover:text-ink-900">Features</a>
            <a href="#modules" className="transition hover:text-ink-900">Modules</a>
            <a href="#demo" className="transition hover:text-ink-900">Demo access</a>
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary btn-sm">
                Open workspace <ArrowRight size={13} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-ghost btn-sm hidden sm:inline-flex">Log in</Link>
                <Link to="/register" className="btn-primary btn-sm">Get started</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 grid-fade opacity-[0.5]" aria-hidden="true" />
          <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-200/40 blur-[110px]" aria-hidden="true" />

          <div className="relative mx-auto max-w-[1120px] px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[11.5px] font-medium text-ink-600 shadow-soft">
                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Frontend prototype · demo data
              </p>

              <h1 className="font-display text-[38px] font-bold leading-[1.08] tracking-[-0.035em] text-ink-900 sm:text-[56px]">
                One platform.
                <br />
                <span className="bg-gradient-to-r from-violet-600 to-electric-500 bg-clip-text text-transparent">
                  Your entire MCA journey.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-ink-500 sm:text-[16px]">
                Notes that match your syllabus, placement prep that matches real hiring rounds, and interview
                experiences from students who have been through it — all in one calm workspace.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                <Link to="/register" className="btn-primary w-full px-5 py-3 sm:w-auto">
                  Create your account <ArrowRight size={15} />
                </Link>
                <Link to="/login" className="btn-outline w-full px-5 py-3 sm:w-auto">
                  <PlayCircle size={15} /> Explore the demo
                </Link>
              </div>

              <p className="mt-3 text-[11.5px] text-ink-400">
                No sign-up email required. Demo credentials are provided on the login screen.
              </p>
            </div>

            {/* Stats */}
            <div className="mx-auto mt-14 max-w-3xl">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200 shadow-soft sm:grid-cols-4">
                {STATS.map((s) => (
                  <div key={s.label} className="bg-white px-4 py-5 text-center">
                    <p className="font-display text-[24px] font-bold leading-none tracking-[-0.02em] text-ink-900">{s.value}</p>
                    <p className="mt-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Browser mock */}
            <div className="mx-auto mt-12 max-w-4xl">
              <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-pop">
                <div className="flex items-center gap-2 border-b border-ink-100 bg-ink-50/80 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  <span className="ml-3 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-[10.5px] text-ink-400">
                    everything-mca.app/dashboard
                  </span>
                </div>

                <div className="flex">
                  {/* fake sidebar */}
                  <div className="hidden w-[132px] shrink-0 border-r border-ink-100 p-2.5 sm:block">
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-ink-900 text-white">
                        <Sparkles size={9} />
                      </span>
                      <span className="text-[8.5px] font-bold text-ink-800">Everything MCA</span>
                    </div>
                    {['Overview', 'Academics', 'Placement Hub', 'Resources', 'Bookmarks'].map((l, i) => (
                      <div key={l} className={`mb-0.5 rounded-md px-2 py-1.5 text-[8.5px] font-medium ${i === 0 ? 'bg-ink-900 text-white' : 'text-ink-500'}`}>
                        {l}
                      </div>
                    ))}
                  </div>

                  {/* fake content */}
                  <div className="min-w-0 flex-1 space-y-2.5 bg-[#FAFAFB] p-3">
                    <div className="rounded-lg bg-ink-950 p-3">
                      <p className="text-[7.5px] font-medium text-violet-200">Good morning, Animesh 👋</p>
                      <p className="mt-1 text-[11px] font-bold text-white">Ready to make today productive?</p>
                      <div className="mt-2 flex gap-1.5">
                        <span className="rounded bg-white px-2 py-0.5 text-[7px] font-semibold text-ink-900">Continue studying</span>
                        <span className="rounded border border-white/20 px-2 py-0.5 text-[7px] font-semibold text-white">Placement hub</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-2.5">
                        <span className="flex h-5 w-5 items-center justify-center rounded bg-violet-600 text-white"><BookOpen size={9} /></span>
                        <p className="mt-1.5 text-[8.5px] font-semibold text-ink-900">Academics</p>
                        <p className="text-[7px] text-ink-500">6 subjects · 40+ topics</p>
                      </div>
                      <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-2.5">
                        <span className="flex h-5 w-5 items-center justify-center rounded bg-electric-500 text-white"><Briefcase size={9} /></span>
                        <p className="mt-1.5 text-[8.5px] font-semibold text-ink-900">Placement Hub</p>
                        <p className="text-[7px] text-ink-500">12 companies · 15 stories</p>
                      </div>
                    </div>
                    <div className="rounded-lg border border-ink-200 bg-white p-2.5">
                      {['DBMS — Normalisation', 'DSA — Sliding window', 'OS — Page replacement'].map((n) => (
                        <div key={n} className="flex items-center gap-1.5 border-b border-ink-50 py-1 last:border-0">
                          <span className="h-3 w-3 rounded bg-violet-100" />
                          <span className="text-[7.5px] text-ink-600">{n}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-y border-ink-200/70 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-violet-600">What's inside</p>
              <h2 className="mt-2 font-display text-[28px] font-bold leading-tight tracking-[-0.025em] text-ink-900 sm:text-[34px]">
                Built around how MCA students actually study.
              </h2>
              <p className="mt-3 text-[14px] leading-7 text-ink-500">
                Six focused modules instead of a cluttered dashboard. Every screen has one job.
              </p>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.title} className="card card-hover p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white">
                      <Icon size={16} />
                    </span>
                    <h3 className="mt-3.5 font-display text-[14.5px] font-semibold text-ink-900">{f.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-6 text-ink-500">{f.body}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Modules */}
        <section id="modules" className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-violet-600">Modules</p>
                <h2 className="mt-2 font-display text-[28px] font-bold leading-tight tracking-[-0.025em] text-ink-900 sm:text-[34px]">
                  Academics and placements, properly joined up.
                </h2>
                <p className="mt-3 text-[14px] leading-7 text-ink-500">
                  A company asks for SQL? Jump straight from its profile into the DBMS notes that cover joins and
                  indexing. Prep stops being a separate tab.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    { icon: GraduationCap, title: 'Subject detail with three tabs per topic', body: 'Written notes with a downloadable PDF, an embedded video walkthrough and exam-focused FAQs.' },
                    { icon: Building2, title: 'Seven-section company profiles', body: 'Overview, roles, eligibility, skills, a visual stage timeline, prep guide and demo experiences.' },
                    { icon: ShieldCheck, title: 'Admin CRUD across every module', body: 'Subjects, units, topics, notes, companies, roles, hiring stages and student accounts.' }
                  ].map((row) => {
                    const Icon = row.icon
                    return (
                      <li key={row.title} className="flex gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600">
                          <Icon size={14} />
                        </span>
                        <div>
                          <p className="text-[13.5px] font-semibold text-ink-900">{row.title}</p>
                          <p className="mt-0.5 text-[12.5px] leading-6 text-ink-500">{row.body}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Academics', value: '6 subjects', note: 'DBMS, DSA, Python, OS, CN, Web Tech', icon: BookOpen, cls: 'border-violet-200 bg-violet-50/60' },
                  { label: 'Companies', value: '12 profiles', note: 'TCS → Amazon, all clearly demo data', icon: Building2, cls: 'border-blue-200 bg-blue-50/60' },
                  { label: 'Experiences', value: '15 stories', note: 'Rounds, questions, strategy, advice', icon: Briefcase, cls: 'border-emerald-200 bg-emerald-50/60' },
                  { label: 'Resources', value: 'One index', note: 'Notes, PDFs, videos and prep kits', icon: Library, cls: 'border-amber-200 bg-amber-50/60' }
                ].map((c) => {
                  const Icon = c.icon
                  return (
                    <div key={c.label} className={`rounded-2xl border p-4 ${c.cls}`}>
                      <Icon size={16} className="text-ink-500" />
                      <p className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">{c.label}</p>
                      <p className="mt-0.5 font-display text-[16px] font-bold text-ink-900">{c.value}</p>
                      <p className="mt-1 text-[11.5px] leading-5 text-ink-500">{c.note}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Demo access */}
        <section id="demo" className="border-t border-ink-200/70 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl border border-ink-200 bg-ink-950 p-7 sm:p-10">
              <div className="relative">
                <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-500/25 blur-[90px]" aria-hidden="true" />
                <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                  <div>
                    <h2 className="font-display text-[26px] font-bold leading-tight tracking-[-0.025em] text-white sm:text-[32px]">
                      Try it with a demo account.
                    </h2>
                    <p className="mt-3 max-w-md text-[13.5px] leading-6 text-ink-300">
                      Two accounts are pre-seeded: a student workspace and an admin dashboard with full content
                      management. No email or password setup required.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Link to="/login" className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-[12.5px] font-semibold text-ink-900 transition hover:bg-ink-100">
                        Go to sign in <ArrowRight size={13} />
                      </Link>
                      <Link to="/register" className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-white/10">
                        Create an account
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {demoCredentials.map((c) => (
                      <div key={c.email} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-violet-300">{c.label}</p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                          <p className="font-mono text-[11.5px] text-ink-200">{c.email}</p>
                          <p className="font-mono text-[11.5px] text-ink-400">{c.password}</p>
                        </div>
                      </div>
                    ))}
                    <p className="pt-1 text-[10.5px] leading-4 text-ink-500">
                      Prototype only. Everything is stored in your browser's localStorage.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-200/70 py-8">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink-900 text-white">
              <Sparkles size={13} />
            </span>
            <span className="text-[12px] font-semibold text-ink-700">Everything MCA</span>
            <span className="text-[11.5px] text-ink-400">· frontend prototype</span>
          </div>
          <p className="text-center text-[11px] leading-5 text-ink-400">
            All student, company and placement data is fictional sample content.
          </p>
        </div>
      </footer>
    </div>
  )
}
