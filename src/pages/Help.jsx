import { Link } from 'react-router-dom'
import {
  HelpCircle, BookOpen, Briefcase, Bookmark, ShieldCheck, Database, ArrowRight,
  CheckCircle2, Info
} from 'lucide-react'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import Badge from '../components/ui/Badge'
import { demoCredentials } from '../data/users'
import { COLLEGE } from '../data/colleges'

const GUIDES = [
  { icon: BookOpen, title: 'Study a topic', body: 'Academics → pick a subject → open a unit → choose a topic. Switch between written notes, video and FAQs.', to: '/academics' },
  { icon: Briefcase, title: 'Research a company', body: 'Placement Hub → open a company → step through overview, roles, eligibility, skills, process, prep and experiences.', to: '/placement' },
  { icon: Bookmark, title: 'Save anything', body: 'Use the bookmark icon on subjects, topics, companies and resources. Everything appears under Bookmarks.', to: '/bookmarks' },
  { icon: ShieldCheck, title: 'Manage content (admin)', body: 'Sign in as admin to add, edit or delete subjects, units, topics, companies, roles and experiences.', to: '/admin' }
]

export default function Help() {
  return (
    <>
      <Topbar title="Help & demo notes" subtitle="How this prototype works" />
      <PageContainer>
        <header className="mb-5">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">Everything MCA — walkthrough</h2>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
            A frontend prototype for an academic and placement portal. No backend, no real student data.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="space-y-3">
            {GUIDES.map((g) => {
              const Icon = g.icon
              return (
                <Link key={g.title} to={g.to} className="card card-hover group flex items-start gap-3.5 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-[13.5px] font-semibold text-ink-900">{g.title}</span>
                    <span className="mt-0.5 block text-[12px] leading-5 text-ink-500">{g.body}</span>
                  </span>
                  <ArrowRight size={14} className="mt-1 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-violet-600" />
                </Link>
              )
            })}

            <div className="card p-5">
              <h3 className="section-title mb-1.5">What is intentionally excluded</h3>
              <p className="text-[12.5px] leading-6 text-ink-500">
                This product deliberately does not track attendance, grades, CGPA or exam results anywhere in the
                interface, data model or admin tools.
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {['No attendance registers', 'No marks or grade entry', 'No CGPA calculator', 'No result publication'].map((i) => (
                  <li key={i} className="flex items-center gap-2 text-[12px] text-ink-600">
                    <CheckCircle2 size={12} className="shrink-0 text-emerald-500" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-3">
            <div className="card p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Demo accounts</p>
              <ul className="mt-2 space-y-2">
                {demoCredentials.map((c) => (
                  <li key={c.email} className="rounded-lg border border-ink-200 px-2.5 py-2">
                    <p className="text-[11.5px] font-semibold text-ink-800">{c.label}</p>
                    <p className="mt-0.5 break-all font-mono text-[10.5px] text-ink-500">{c.email}</p>
                    <p className="font-mono text-[10.5px] text-ink-500">{c.password}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-4">
              <div className="mb-1.5 flex items-center gap-1.5">
                <Database size={13} className="text-ink-400" />
                <p className="text-[12px] font-semibold text-ink-900">Where data lives</p>
              </div>
              <p className="text-[11.5px] leading-5 text-ink-500">
                Browser localStorage, namespaced under <code className="rounded bg-ink-100 px-1 font-mono text-[10px] text-violet-700">emca:</code>.
                Clearing site data resets the prototype.
              </p>
            </div>

            <div className="rounded-2xl border border-ink-200 bg-ink-950 p-4">
              <Badge tone="dark" size="xs" icon={Info}>Demo notice</Badge>
              <p className="mt-2 text-[11.5px] leading-5 text-ink-300">
                {COLLEGE.name} and every company, salary, eligibility rule and interview experience in this app are
                fictional sample content.
              </p>
            </div>

            <Link to="/settings" className="btn-outline w-full">Open settings</Link>
          </aside>
        </div>
      </PageContainer>
    </>
  )
}
