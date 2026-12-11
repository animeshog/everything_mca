import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, CornerDownLeft, GraduationCap, Briefcase, Library, FileQuestion, X } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { useData } from '../../context/DataContext'
import { matchesQuery, cn } from '../../lib/utils'

const GROUP_ICONS = {
  Subject: GraduationCap,
  Topic: FileQuestion,
  Company: Briefcase,
  Resource: Library
}

export default function GlobalSearch() {
  const { searchOpen, setSearchOpen } = useUI()
  const { subjects, companies, resources, experiences } = useData()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (searchOpen) {
      setQuery('')
      setActive(0)
      const t = setTimeout(() => inputRef.current?.focus(), 40)
      return () => clearTimeout(t)
    }
    return undefined
  }, [searchOpen])

  const results = useMemo(() => {
    const q = query.trim()
    const out = []

    subjects.forEach((s) => {
      if (matchesQuery(`${s.name} ${s.fullName} ${s.code} ${s.description} ${(s.tags || []).join(' ')}`, q)) {
        out.push({ id: `s-${s.id}`, group: 'Subject', title: s.name, meta: `${s.code} · Semester ${s.semester}`, to: `/academics/${s.id}` })
      }
      s.units.forEach((u) => {
        u.topics.forEach((t) => {
          if (matchesQuery(`${t.title} ${t.summary} ${s.name}`, q)) {
            out.push({
              id: `t-${t.id}`,
              group: 'Topic',
              title: t.title,
              meta: `${s.name} · Unit ${u.number}`,
              to: `/academics/${s.id}/topics/${t.id}`
            })
          }
        })
      })
    })

    companies.forEach((c) => {
      if (matchesQuery(`${c.name} ${c.industry} ${c.locations.join(' ')} ${c.skills.map((x) => x.name).join(' ')}`, q)) {
        out.push({ id: `c-${c.id}`, group: 'Company', title: c.name, meta: `${c.industry} · ${c.ctcRange}`, to: `/placement/companies/${c.id}` })
      }
    })

    resources.forEach((r) => {
      if (matchesQuery(`${r.title} ${r.description} ${(r.tags || []).join(' ')}`, q)) {
        out.push({ id: `r-${r.id}`, group: 'Resource', title: r.title, meta: `${r.type} · ${(r.tags || [])[0] || 'Library'}`, to: '/resources' })
      }
    })

    experiences.forEach((e) => {
      if (matchesQuery(`${e.companyName} ${e.role} ${e.summary} ${(e.tags || []).join(' ')}`, q)) {
        out.push({ id: `e-${e.id}`, group: 'Company', title: `${e.companyName} — ${e.role} experience`, meta: `${e.year} · ${e.verdict}`, to: '/placement/experiences' })
      }
    })

    if (!q) {
      return [
        ...subjects.slice(0, 3).map((s) => ({ id: `s-${s.id}`, group: 'Subject', title: s.name, meta: `${s.code} · Semester ${s.semester}`, to: `/academics/${s.id}` })),
        ...companies.slice(0, 2).map((c) => ({ id: `c-${c.id}`, group: 'Company', title: c.name, meta: `${c.industry}`, to: `/placement/companies/${c.id}` }))
      ]
    }

    return out.slice(0, 12)
  }, [query, subjects, companies, resources, experiences])

  const go = (item) => {
    if (!item) return
    setSearchOpen(false)
    navigate(item.to)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(results[active])
    }
  }

  if (!searchOpen) return null

  return (
    <div className="fixed inset-0 z-[75] flex items-start justify-center p-4 pt-[12vh]">
      <div className="fixed inset-0 bg-ink-950/40 backdrop-blur-[2px] animate-fade-in" onClick={() => setSearchOpen(false)} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-pop animate-scale-in" role="dialog" aria-label="Global search">
        <div className="flex items-center gap-2.5 border-b border-ink-100 px-4 py-3">
          <Search size={17} className="text-ink-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Search subjects, topics, companies, resources…"
            className="flex-1 bg-transparent text-[14px] text-ink-800 placeholder:text-ink-400 focus:outline-none"
            aria-label="Search query"
          />
          <button onClick={() => setSearchOpen(false)} className="rounded-md p-1 text-ink-400 hover:bg-ink-100" aria-label="Close search">
            <X size={15} />
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2 scrollbar-thin">
          {!query && <p className="px-2.5 pb-1.5 pt-2 text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">Suggestions</p>}
          {results.length === 0 && (
            <div className="px-3 py-10 text-center">
              <p className="text-[13.5px] font-medium text-ink-700">No matches for “{query}”</p>
              <p className="mt-1 text-[12.5px] text-ink-500">Try a subject name, a company or a skill like “SQL”.</p>
            </div>
          )}
          {results.map((item, i) => {
            const Icon = GROUP_ICONS[item.group] || Search
            return (
              <button
                key={item.id}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(item)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition',
                  i === active ? 'bg-ink-100/90' : 'hover:bg-ink-50'
                )}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-500">
                  <Icon size={14} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-medium text-ink-800">{item.title}</span>
                  <span className="block truncate text-[11.5px] text-ink-400">{item.group} · {item.meta}</span>
                </span>
                {i === active && <CornerDownLeft size={13} className="shrink-0 text-ink-400" />}
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between border-t border-ink-100 bg-ink-50/60 px-4 py-2 text-[11px] text-ink-400">
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-ink-200 bg-white px-1.5 py-0.5 font-sans text-[10px]">↑</kbd>
            <kbd className="rounded border border-ink-200 bg-white px-1.5 py-0.5 font-sans text-[10px]">↓</kbd>
            to navigate
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-ink-200 bg-white px-1.5 py-0.5 font-sans text-[10px]">↵</kbd>
            to open
          </span>
        </div>
      </div>
    </div>
  )
}

export function SearchTrigger() {
  const { setSearchOpen } = useUI()
  return (
    <button
      onClick={() => setSearchOpen(true)}
      className="group flex w-full items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2 text-left text-[13px] text-ink-400 transition hover:border-ink-300 hover:bg-ink-50"
    >
      <Search size={15} className="shrink-0" />
      <span className="flex-1 truncate">Search everything…</span>
      <kbd className="hidden shrink-0 rounded border border-ink-200 bg-ink-50 px-1.5 py-0.5 font-sans text-[10px] font-medium text-ink-400 sm:block">
        ⌘K
      </kbd>
    </button>
  )
}
