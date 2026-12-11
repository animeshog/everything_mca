import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calculator, Puzzle, BookOpen, Binary, Code2, Database, Cpu, Network,
  MessagesSquare, ChevronDown, ArrowUpRight, Target, CheckCircle2
} from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Badge from '../../components/ui/Badge'
import { prepCategories } from '../../data/resources'
import { useData } from '../../context/DataContext'
import { cn, formatCtc } from '../../lib/utils'

const ICONS = { Calculator, Puzzle, BookOpen, Binary, Code2, Database, Cpu, Network, MessagesSquare }

const TONES = {
  violet: 'bg-violet-50 text-violet-600 border-violet-100',
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  rose: 'bg-rose-50 text-rose-600 border-rose-100'
}

export default function PrepHub() {
  const { companies } = useData()
  const [open, setOpen] = useState(prepCategories[0].id)

  const topCompanies = [...companies].sort((a, b) => b.ctc - a.ctc).slice(0, 4)

  return (
    <>
      <Topbar title="Prep Hub" subtitle="Categorised preparation tracks" />
      <PageContainer>
        <header className="mb-5">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-ink-900">Prepare by category.</h2>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-500">
            Nine tracks covering everything from aptitude speed drills to technical and HR interview structure.
            Each track links back to the relevant subjects and company guides.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <div className="space-y-2.5">
            {prepCategories.map((cat) => {
              const Icon = ICONS[cat.icon] || BookOpen
              const isOpen = open === cat.id
              return (
                <div key={cat.id} className="card overflow-hidden p-0">
                  <button
                    onClick={() => setOpen(isOpen ? null : cat.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3.5 p-4 text-left transition hover:bg-ink-50/40"
                  >
                    <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border', TONES[cat.accent] || TONES.violet)}>
                      <Icon size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-semibold text-ink-900">{cat.title}</span>
                      <span className="mt-0.5 block text-[11.5px] leading-5 text-ink-500">{cat.description}</span>
                    </span>
                    <span className="shrink-0 text-[11px] font-medium text-ink-400">{cat.items.length} topics</span>
                    <ChevronDown size={15} className={cn('shrink-0 text-ink-400 transition-transform', isOpen && 'rotate-180')} />
                  </button>
                  {isOpen && (
                    <div className="animate-fade-in border-t border-ink-100 bg-ink-50/30 px-4 py-3.5">
                      <ul className="grid gap-1.5 sm:grid-cols-2">
                        {cat.items.map((item) => (
                          <li key={item}>
                            <Link
                              to={`/resources?q=${encodeURIComponent(item.split(' ')[0])}`}
                              className="group flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 text-[12px] text-ink-600 transition hover:text-violet-700"
                            >
                              <CheckCircle2 size={11} className="shrink-0 text-ink-300 group-hover:text-violet-500" />
                              <span className="flex-1 truncate">{item}</span>
                              <ArrowUpRight size={10} className="shrink-0 text-ink-300" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <aside className="space-y-3">
            <div className="card p-4">
              <div className="mb-2 flex items-center gap-2">
                <Target size={14} className="text-violet-600" />
                <h3 className="text-[12.5px] font-semibold text-ink-900">Recommended path</h3>
              </div>
              <ol className="space-y-2">
                {[
                  'Aptitude speed drills — 3 timed sets per week',
                  'DSA patterns — two problems per pattern',
                  'Subject revision — one unit per day',
                  'Company guide — read the process before applying',
                  'Mock interviews — behavioural stories ready'
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-violet-100 text-[9px] font-bold text-violet-700">{i + 1}</span>
                    <span className="text-[11.5px] leading-5 text-ink-600">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card p-4">
              <h3 className="mb-2 text-[12.5px] font-semibold text-ink-900">Highest CTC demo roles</h3>
              <ul className="space-y-2">
                {topCompanies.map((c) => (
                  <li key={c.id}>
                    <Link to={`/placement/companies/${c.id}`} className="group flex items-center gap-2">
                      <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[9.5px] font-bold text-white', c.color)}>
                        {c.name.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11.5px] font-medium text-ink-800 group-hover:text-violet-700">{c.name}</span>
                        <span className="block truncate text-[10px] text-ink-400">{c.roles[0]?.title}</span>
                      </span>
                      <span className="shrink-0 text-[10.5px] font-semibold text-emerald-600">{formatCtc(c.ctc)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ink-200 bg-ink-950 p-4">
              <Badge tone="dark" size="xs">Demo content</Badge>
              <p className="mt-2 text-[11.5px] leading-5 text-ink-300">
                Prep tracks and CTC figures are illustrative sample data created to demonstrate this prototype.
              </p>
            </div>
          </aside>
        </div>
      </PageContainer>
    </>
  )
}
