import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { FileText, Video, MessageSquare, Bookmark, BookmarkCheck, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Badge from '../../components/ui/Badge'
import WrittenNotesTab from '../../components/academics/WrittenNotesTab'
import VideoNotesTab from '../../components/academics/VideoNotesTab'
import FaqsTab from '../../components/academics/FaqsTab'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../lib/utils'

const TABS = [
  { id: 'notes', label: 'Written Notes', icon: FileText },
  { id: 'video', label: 'Video Notes', icon: Video },
  { id: 'faqs', label: 'FAQs', icon: MessageSquare }
]

export default function TopicDetail() {
  const { subjectId, topicId } = useParams()
  const { subjects, toggleBookmark, isBookmarked } = useData()
  const { success } = useToast()
  const [tab, setTab] = useState('notes')

  const subject = subjects.find((s) => s.id === subjectId)
  const unit = subject?.units.find((u) => u.topics.some((t) => t.id === topicId))
  const topic = unit?.topics.find((t) => t.id === topicId)

  const siblings = useMemo(() => (subject ? subject.units.flatMap((u) => u.topics.map((t) => ({ ...t, unitId: u.id }))) : []), [subject])

  if (!subject || !topic) return <Navigate to={`/academics/${subjectId || ''}`} replace />

  const idx = siblings.findIndex((t) => t.id === topic.id)
  const prev = idx > 0 ? siblings[idx - 1] : null
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null

  const bookmarkKey = `topic:${topic.id}`
  const bookmarked = isBookmarked(bookmarkKey)

  return (
    <>
      <Topbar title={topic.title} subtitle={`${subject.name} · Unit ${unit.number}`} />
      <PageContainer>
        <div className="mb-5">
          <Breadcrumbs
            items={[
              { label: 'Academics', to: '/academics' },
              { label: subject.name, to: `/academics/${subject.id}` },
              { label: `Unit ${unit.number}`, to: `/academics/${subject.id}` },
              { label: topic.title }
            ]}
          />
        </div>

        <header className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <Badge tone="violet" size="xs">Unit {unit.number}</Badge>
              <Badge tone="neutral" size="xs">{subject.code}</Badge>
              {topic.important && <Badge tone="amber" size="xs" icon={Sparkles}>Exam important</Badge>}
            </div>
            <h2 className="font-display text-[23px] font-bold leading-tight tracking-[-0.02em] text-ink-900">{topic.title}</h2>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-6 text-ink-500">{topic.summary}</p>
          </div>
          <button
            onClick={() => {
              const added = toggleBookmark({
                id: bookmarkKey,
                kind: 'topic',
                title: topic.title,
                meta: `${subject.name} · Unit ${unit.number}`,
                to: `/academics/${subject.id}/topics/${topic.id}`
              })
              success(added ? 'Topic bookmarked.' : 'Bookmark removed.', { title: added ? 'Saved' : 'Removed' })
            }}
            className={cn('btn shrink-0', bookmarked ? 'border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100' : 'btn-outline')}
          >
            {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </header>

        <div className="card overflow-hidden">
          <div className="flex gap-1 overflow-x-auto border-b border-ink-100 bg-ink-50/50 px-2 pt-2 no-scrollbar" role="tablist">
            {TABS.map((t) => {
              const Icon = t.icon
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-t-xl border-b-2 px-4 py-2.5 text-[12.5px] font-semibold transition',
                    active
                      ? 'border-violet-600 bg-white text-ink-900'
                      : 'border-transparent text-ink-500 hover:bg-white/60 hover:text-ink-800'
                  )}
                >
                  <Icon size={14} />
                  {t.label}
                  {t.id === 'faqs' && <span className="rounded-full bg-ink-100 px-1.5 text-[10px] text-ink-500">{topic.faqs.length}</span>}
                </button>
              )
            })}
          </div>

          <div className="p-4 sm:p-5">
            {tab === 'notes' && <WrittenNotesTab topic={topic} subject={subject} unit={unit} />}
            {tab === 'video' && <VideoNotesTab topic={topic} />}
            {tab === 'faqs' && <FaqsTab topic={topic} />}
          </div>
        </div>

        <nav className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="Topic navigation">
          {prev ? (
            <Link to={`/academics/${subject.id}/topics/${prev.id}`} className="card card-hover group flex items-center gap-3 p-3.5">
              <ArrowLeft size={15} className="shrink-0 text-ink-400 transition group-hover:-translate-x-0.5" />
              <span className="min-w-0">
                <span className="block text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">Previous topic</span>
                <span className="block truncate text-[12.5px] font-medium text-ink-800">{prev.title}</span>
              </span>
            </Link>
          ) : <span className="hidden sm:block" />}
          {next && (
            <Link to={`/academics/${subject.id}/topics/${next.id}`} className="card card-hover group flex items-center justify-end gap-3 p-3.5 text-right">
              <span className="min-w-0">
                <span className="block text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">Next topic</span>
                <span className="block truncate text-[12.5px] font-medium text-ink-800">{next.title}</span>
              </span>
              <ArrowRight size={15} className="shrink-0 text-ink-400 transition group-hover:translate-x-0.5" />
            </Link>
          )}
        </nav>
      </PageContainer>
    </>
  )
}
