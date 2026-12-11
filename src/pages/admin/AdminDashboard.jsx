import { useEffect, useMemo, useState } from 'react'
import {
  Plus, Search, Pencil, Trash2, Save, Layers, FileText, Building2, Users,
  GraduationCap, Briefcase, ChevronDown, Mail, ShieldCheck, Ban, CheckCircle2,
  Eye, EyeOff
} from 'lucide-react'
import Topbar from '../../components/layout/Topbar'
import { PageContainer } from '../../components/layout/AppLayout'
import Modal, { ConfirmDialog } from '../../components/ui/Modal'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { formatCtc, formatDate, matchesQuery, cn, uid, titleCase } from '../../lib/utils'

const TABS = [
  { id: 'subjects', label: 'Subjects', icon: GraduationCap },
  { id: 'units', label: 'Units & Topics', icon: Layers },
  { id: 'companies', label: 'Companies', icon: Building2 },
  { id: 'experiences', label: 'Experiences', icon: FileText },
  { id: 'users', label: 'Students', icon: Users }
]

const Field = ({ label, children, hint, className }) => (
  <label className={cn('block', className)}>
    <span className="label">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-[10.5px] leading-4 text-ink-400">{hint}</span>}
  </label>
)

export default function AdminDashboard() {
  const { subjects, companies, experiences, saveSubject, deleteSubject, saveUnit, deleteUnit, saveTopic, deleteTopic, saveCompany, deleteCompany, saveExperience, deleteExperience } = useData()
  const { users, setUsers } = useAuth()
  const { success, error } = useToast()
  const [tab, setTab] = useState('subjects')
  const [query, setQuery] = useState('')

  // modal state
  const [subjectModal, setSubjectModal] = useState(null)
  const [unitModal,	setUnitModal] = useState(null)
  const [topicModal, setTopicModal] = useState(null)
  const [companyModal, setCompanyModal] = useState(null)
  const [experienceModal, setExperienceModal] = useState(null)
  const [confirm, setConfirm] = useState(null)

  const totalUnits = subjects.reduce((n, s) => n + s.units.length, 0)
  const totalTopics = subjects.reduce((n, s) => n + s.topicCount, 0)

  const kpis = [
    { label: 'Subjects', value: subjects.length, icon: GraduationCap, tone: 'violet' },
    { label: 'Units', value: totalUnits, icon: Layers, tone: 'blue' },
    { label: 'Topics', value: totalTopics, icon: FileText, tone: 'emerald' },
    { label: 'Companies', value: companies.length, icon: Building2, tone: 'amber' },
    { label: 'Experiences', value: experiences.length, icon: Briefcase, tone: 'cyan' },
    { label: 'Students', value: users.filter((u) => u.role !== 'admin').length, icon: Users, tone: 'rose' }
  ]

  const filteredSubjects = useMemo(
    () => subjects.filter((s) => matchesQuery(`${s.name} ${s.code} ${s.fullName}`, query)),
    [subjects, query]
  )
  const filteredCompanies = useMemo(
    () => companies.filter((c) => matchesQuery(`${c.name} ${c.industry} ${c.locations.join(' ')}`, query)),
    [companies, query]
  )
  const filteredExperiences = useMemo(
    () => experiences.filter((e) => matchesQuery(`${e.companyName} ${e.role} ${e.year}`, query)),
    [experiences, query]
  )
  const filteredUsers = useMemo(
    () => users.filter((u) => matchesQuery(`${u.name} ${u.email} ${u.semester}`, query)),
    [users, query]
  )

  return (
    <>
      <Topbar
        title="Admin Dashboard"
        subtitle="Manage academics, placements and student accounts"
        actions={<Badge tone="violet" size="sm" icon={ShieldCheck}>Admin mode</Badge>}
      />
      <PageContainer wide>
        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {kpis.map((k) => {
            const Icon = k.icon
            const toneMap = {
              violet: 'bg-violet-50 text-violet-600',
              blue: 'bg-blue-50 text-blue-600',
              emerald: 'bg-emerald-50 text-emerald-600',
              amber: 'bg-amber-50 text-amber-600',
              cyan: 'bg-cyan-50 text-cyan-600',
              rose: 'bg-rose-50 text-rose-600'
            }
            return (
              <div key={k.label} className="card p-3.5">
                <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg', toneMap[k.tone])}>
                  <Icon size={15} />
                </span>
                <p className="mt-2.5 font-display text-[19px] font-bold leading-none text-ink-900">{k.value}</p>
                <p className="mt-1 text-[10.5px] font-medium uppercase tracking-wide text-ink-400">{k.label}</p>
              </div>
            )
          })}
        </div>

        <div className="card overflow-hidden p-0">
          <div className="flex flex-col gap-2 border-b border-ink-100 p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-1 overflow-x-auto no-scrollbar">
              {TABS.map((t) => {
                const Icon = t.icon
                return (
                  <button
                    key={t.id}
                    onClick={() => { setTab(t.id); setQuery('') }}
                    className={cn(
                      'flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-semibold transition',
                      tab === t.id ? 'bg-ink-900 text-white' : 'text-ink-500 hover:bg-ink-100 hover:text-ink-800'
                    )}
                  >
                    <Icon size={13} /> {t.label}
                  </button>
                )
              })}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1 sm:w-56">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search records…"
                  className="input py-2 pl-9 text-[12.5px]"
                  aria-label="Search records"
                />
              </div>
              <button
                onClick={() => openCreate({ tab, setSubjectModal, setCompanyModal, setExperienceModal })}
                disabled={tab === 'units' || tab === 'users'}
                title={tab === 'units' ? 'Add units from the subject rows below' : tab === 'users' ? 'Students register themselves' : undefined}
                className="btn-primary btn-sm shrink-0"
              >
                <Plus size={13} /> New
              </button>
            </div>
          </div>

          {/* SUBJECTS */}
          {tab === 'subjects' && (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Subject</th><th>Code</th><th>Semester</th><th>Units</th><th>Topics</th><th>Faculty</th><th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubjects.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <p className="font-medium text-ink-900">{s.name}</p>
                        <p className="text-[11px] text-ink-400">{s.fullName}</p>
                      </td>
                      <td className="font-mono text-[11.5px]">{s.code}</td>
                      <td>Sem {s.semester}</td>
                      <td>{s.units.length}</td>
                      <td>{s.topicCount}</td>
                      <td className="text-[11.5px] text-ink-500">{s.faculty}</td>
                      <td>
                        <div className="flex justify-end gap-1">
                          <button onClick={() => setSubjectModal({ mode: 'edit', draft: s })} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-800" aria-label={`Edit ${s.name}`}>
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={() => setConfirm({
                              title: 'Delete subject?',
                              message: `"${s.fullName}" and all of its units and topics will be removed. This cannot be undone.`,
                              onConfirm: () => { deleteSubject(s.id); success('Subject deleted.', { title: 'Deleted' }) }
                            })}
                            className="rounded-lg p-1.5 text-ink-400 hover:bg-rose-50 hover:text-rose-600"
                            aria-label={`Delete ${s.name}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredSubjects.length === 0 && <EmptyState icon={GraduationCap} title="No subjects found" message="Create a subject to start building the syllabus." />}
            </div>
          )}

          {/* UNITS & TOPICS */}
          {tab === 'units' && (
            <UnitTopicManager
              subjects={filteredSubjects}
              onAddUnit={(subjectId) => setUnitModal({ mode: 'create', subjectId, draft: { number: (subjects.find((s) => s.id === subjectId)?.units.length || 0) + 1, title: '', description: '' } })}
              onEditUnit={(subjectId, unit) => setUnitModal({ mode: 'edit', subjectId, draft: unit })}
              onDeleteUnit={(subjectId, unit) => setConfirm({
                title: 'Delete unit?',
                message: `"${unit.title}" and its ${unit.topics.length} topics will be removed.`,
                onConfirm: () => { deleteUnit(subjectId, unit.id); success('Unit deleted.', { title: 'Deleted' }) }
              })}
              onAddTopic={(subjectId, unit) => setTopicModal({ mode: 'create', subjectId, unitId: unit.id, draft: { title: '', summary: '', important: false, paragraphs: '', videoTitle: '', videoUrl: '', faqQuestion: '', faqAnswer: '' } })}
              onEditTopic={(subjectId, unit, topic) => setTopicModal({ mode: 'edit', subjectId, unitId: unit.id, draft: topic })}
              onDeleteTopic={(subjectId, unit, topic) => setConfirm({
                title: 'Delete topic?',
                message: `"${topic.title}" and all its notes, video and FAQs will be removed.`,
                onConfirm: () => { deleteTopic(subjectId, unit.id, topic.id); success('Topic deleted.', { title: 'Deleted' }) }
              })}
            />
          )}

          {/* COMPANIES */}
          {tab === 'companies' && (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Company</th><th>Industry</th><th>CTC</th><th>Roles</th><th>Stages</th><th>Last visit</th><th className="text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {filteredCompanies.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className={cn('flex h-7 w-7 items-center justify-center rounded-lg text-[9.5px] font-bold text-white', c.color)}>
                            {c.name.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="font-medium text-ink-900">{c.name}</span>
                        </div>
                      </td>
                      <td className="text-[11.5px]">{c.industry}</td>
                      <td className="text-[11.5px] font-semibold text-emerald-700">{formatCtc(c.ctc)}</td>
                      <td>{c.roles.length}</td>
                      <td>{c.stages.length}</td>
                      <td>{c.lastVisited}</td>
                      <td>
                        <div className="flex justify-end gap-1">
                          <button onClick={() => setCompanyModal({ mode: 'edit', draft: c })} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-800" aria-label={`Edit ${c.name}`}>
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={() => setConfirm({
                              title: 'Delete company?',
                              message: `"${c.name}" and its role listings will be removed from the directory.`,
                              onConfirm: () => { deleteCompany(c.id); success('Company deleted.', { title: 'Deleted' }) }
                            })}
                            className="rounded-lg p-1.5 text-ink-400 hover:bg-rose-50 hover:text-rose-600"
                            aria-label={`Delete ${c.name}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredCompanies.length === 0 && <EmptyState icon={Building2} title="No companies found" message="Add a demo company profile to the directory." />}
            </div>
          )}

          {/* EXPERIENCES */}
          {tab === 'experiences' && (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Company</th><th>Role</th><th>Year</th><th>Round</th><th>Outcome</th><th>Profile</th><th className="text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {filteredExperiences.map((e) => (
                    <tr key={e.id}>
                      <td className="font-medium text-ink-900">{e.companyName}</td>
                      <td className="text-[11.5px]">{e.role}</td>
                      <td>{e.year}</td>
                      <td className="text-[11.5px]">{e.roundType}</td>
                      <td>
                        <Badge tone={e.verdict === 'Selected' ? 'emerald' : e.verdict === 'Rejected' ? 'rose' : 'neutral'} size="xs">{e.verdict}</Badge>
                      </td>
                      <td className="text-[11px] text-ink-400">{e.author}</td>
                      <td>
                        <div className="flex justify-end gap-1">
                          <button onClick={() => setExperienceModal({ mode: 'edit', draft: e })} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-800" aria-label="Edit experience">
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={() => setConfirm({
                              title: 'Delete experience?',
                              message: 'This demo interview experience will be removed from the feed.',
                              onConfirm: () => { deleteExperience(e.id); success('Experience deleted.', { title: 'Deleted' }) }
                            })}
                            className="rounded-lg p-1.5 text-ink-400 hover:bg-rose-50 hover:text-rose-600"
                            aria-label="Delete experience"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredExperiences.length === 0 && <EmptyState icon={FileText} title="No experiences found" message="Add a fictional demo experience for a company." />}
            </div>
          )}

          {/* USERS */}
          {tab === 'users' && (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Student</th><th>Email</th><th>Semester</th><th>Role</th><th>Joined</th><th>Status</th><th className="text-right">Actions</th></tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-900 text-[9.5px] font-bold text-white">
                            {u.name?.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                          </span>
                          <span className="font-medium text-ink-900">{u.name}</span>
                        </div>
                      </td>
                      <td className="text-[11.5px] text-ink-500">{u.email}</td>
                      <td>Sem {u.semester}</td>
                      <td>
                        <Badge tone={u.role === 'admin' ? 'violet' : 'neutral'} size="xs">{u.role === 'admin' ? 'Admin' : 'Student'}</Badge>
                      </td>
                      <td className="text-[11.5px]">{formatDate(u.joinedAt, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td>
                        <Badge tone={u.status === 'suspended' ? 'rose' : 'emerald'} size="xs">
                          {u.status === 'suspended' ? 'Suspended' : 'Active'}
                        </Badge>
                      </td>
                      <td>
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => {
                              setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, status: x.status === 'suspended' ? 'active' : 'suspended' } : x)))
                              success(u.status === 'suspended' ? 'Account reactivated.' : 'Account suspended.', { title: 'Updated' })
                            }}
                            className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-800"
                            aria-label={u.status === 'suspended' ? 'Reactivate account' : 'Suspend account'}
                          >
                            {u.status === 'suspended' ? <CheckCircle2 size={13} /> : <Ban size={13} />}
                          </button>
                          <button
                            onClick={() => setConfirm({
                              title: 'Remove student?',
                              message: `${u.name}'s demo account will be deleted from this browser.`,
                              onConfirm: () => {
                                setUsers((prev) => prev.filter((x) => x.id !== u.id))
                                success('Student account removed.', { title: 'Deleted' })
                              }
                            })}
                            className="rounded-lg p-1.5 text-ink-400 hover:bg-rose-50 hover:text-rose-600"
                            aria-label="Delete student account"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredUsers.length === 0 && <EmptyState icon={Users} title="No students found" message="Registered demo accounts appear here." />}
            </div>
          )}
        </div>
      </PageContainer>

      <SubjectModal
        state={subjectModal}
        onClose={() => setSubjectModal(null)}
        onSave={(draft) => {
          saveSubject({ ...draft, semester: Number(draft.semester), credits: Number(draft.credits) || 3 })
          setSubjectModal(null)
          success('Subject saved.', { title: 'Saved' })
        }}
      />

      <UnitModal
        state={unitModal}
        onClose={() => setUnitModal(null)}
        onSave={(draft) => {
          saveUnit(unitModal.subjectId, { ...draft, number: Number(draft.number) })
          setUnitModal(null)
          success('Unit saved.', { title: 'Saved' })
        }}
      />

      <TopicModal
        state={topicModal}
        onClose={() => setTopicModal(null)}
        onSave={(draft) => {
          saveTopic(topicModal.subjectId, topicModal.unitId, draft)
          setTopicModal(null)
          success('Topic saved.', { title: 'Saved' })
        }}
      />

      <CompanyModal
        state={companyModal}
        onClose={() => setCompanyModal(null)}
        onSave={(draft) => {
          saveCompany(draft)
          setCompanyModal(null)
          success('Company saved.', { title: 'Saved' })
        }}
      />

      <ExperienceModal
        state={experienceModal}
        companies={companies}
        onClose={() => setExperienceModal(null)}
        onSave={(draft) => {
          saveExperience(draft)
          setExperienceModal(null)
          success('Experience saved.', { title: 'Saved' })
        }}
      />

      <ConfirmDialog
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        onConfirm={() => {
          confirm?.onConfirm?.()
          setConfirm(null)
        }}
        title={confirm?.title}
        message={confirm?.message}
        confirmLabel="Delete"
      />
    </>
  )
}

function openCreate({ tab, setSubjectModal, setCompanyModal, setExperienceModal }) {
  if (tab === 'companies') {
    setCompanyModal({ mode: 'create', draft: { name: '', industry: '', ctc: 6, color: 'bg-violet-600', size: '', website: '', careersUrl: '', bio: '', locations: '', lastVisited: new Date().getFullYear(), rolesText: '', skillsText: '' } })
  } else if (tab === 'experiences') {
    setExperienceModal({ mode: 'create', draft: { companyId: '', role: '', year: new Date().getFullYear(), roundType: 'Technical', verdict: 'Selected', author: 'Demo profile', summary: '', strategy: '', advice: '' } })
  } else {
    setSubjectModal({ mode: 'create', draft: { name: '', fullName: '', code: '', semester: 3, credits: 3, faculty: '', description: '', accent: 'violet', tagsText: '' } })
  }
}

/* ------------------------------- Unit manager ------------------------------ */
function UnitTopicManager({ subjects, onAddUnit, onEditUnit, onDeleteUnit, onAddTopic, onEditTopic, onDeleteTopic }) {
  const [open, setOpen] = useState(subjects[0]?.id || null)
  return (
    <div className="p-3">
      {subjects.length === 0 && <EmptyState icon={Layers} title="No subjects yet" message="Create a subject first, then add units and topics." />}
      <div className="space-y-2">
        {subjects.map((s) => {
          const isOpen = open === s.id
          return (
            <div key={s.id} className="rounded-xl border border-ink-200">
              <button onClick={() => setOpen(isOpen ? null : s.id)} className="flex w-full items-center gap-3 px-3.5 py-3 text-left">
                <ChevronDown size={15} className={cn('shrink-0 text-ink-400 transition-transform', isOpen && 'rotate-180')} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-semibold text-ink-900">{s.name}</span>
                  <span className="block text-[11px] text-ink-400">{s.units.length} units · {s.topicCount} topics</span>
                </span>
                <span className="btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); onAddUnit(s.id) }}>
                  <Plus size={12} /> Unit
                </span>
              </button>

              {isOpen && (
                <div className="animate-fade-in space-y-2 border-t border-ink-100 bg-ink-50/40 p-3">
                  {s.units.map((u) => (
                    <div key={u.id} className="rounded-lg border border-ink-200 bg-white">
                      <div className="flex items-center gap-2 px-3 py-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-ink-100 text-[10px] font-bold text-ink-600">{u.number}</span>
                        <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink-800">{u.title}</span>
                        <span className="shrink-0 text-[10.5px] text-ink-400">{u.topics.length} topics</span>
                        <button onClick={() => onAddTopic(s.id, u)} className="rounded p-1 text-ink-400 hover:bg-ink-100 hover:text-violet-600" aria-label="Add topic"><Plus size={12} /></button>
                        <button onClick={() => onEditUnit(s.id, u)} className="rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Edit unit"><Pencil size={12} /></button>
                        <button onClick={() => onDeleteUnit(s.id, u)} className="rounded p-1 text-ink-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Delete unit"><Trash2 size={12} /></button>
                      </div>
                      {u.topics.length > 0 && (
                        <ul className="divide-y divide-ink-50 border-t border-ink-100">
                          {u.topics.map((t) => (
                            <li key={t.id} className="flex items-center gap-2 px-3 py-1.5 pl-10">
                              <span className="min-w-0 flex-1 truncate text-[11.5px] text-ink-600">{t.title}</span>
                              {t.faqs?.length > 0 && <span className="shrink-0 text-[9.5px] font-semibold text-ink-400">{t.faqs.length} FAQ</span>}
                              <button onClick={() => onEditTopic(s.id, u, t)} className="rounded p-1 text-ink-400 hover:bg-ink-100" aria-label="Edit topic"><Pencil size={11} /></button>
                              <button onClick={() => onDeleteTopic(s.id, u, t)} className="rounded p-1 text-ink-400 hover:bg-rose-50 hover:text-rose-600" aria-label="Delete topic"><Trash2 size={11} /></button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  {s.units.length === 0 && <p className="py-2 text-center text-[11.5px] text-ink-400">No units yet — add the first unit.</p>}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* --------------------------------- Modals --------------------------------- */
function SubjectModal({ state, onClose, onSave }) {
  const [form, setForm] = useState({})
  const open = Boolean(state)
  useEffect(() => {
    if (state) {
      const d = state.draft
      setForm({
        id: d.id,
        name: d.name || '',
        fullName: d.fullName || '',
        code: d.code || '',
        semester: d.semester || 3,
        credits: d.credits || 3,
        faculty: d.faculty || '',
        description: d.description || '',
        accent: d.accent || 'violet',
        icon: d.icon || 'BookOpen',
        tagsText: (d.tags || []).join(', '),
        units: d.units || []
      })
    }
  }, [state])

  if (!open) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={state.mode === 'edit' ? 'Edit subject' : 'New subject'}
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button
            className="btn-primary"
            onClick={() => {
              if (!form.name?.trim() || !form.code?.trim()) return
              onSave({ ...form, tags: form.tagsText.split(',').map((t) => t.trim()).filter(Boolean) })
            }}
          >
            <Save size={14} /> Save subject
          </button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Short name"><input className="input" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="DBMS" /></Field>
        <Field label="Course code"><input className="input" value={form.code || ''} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="MCA-107" /></Field>
        <Field label="Full name" className="sm:col-span-2"><input className="input" value={form.fullName || ''} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Database Management Systems" /></Field>
        <Field label="Semester">
          <select className="input" value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })}>
            {[1, 2, 3, 4].map((s) => <option key={s} value={s}>Semester {s}</option>)}
          </select>
        </Field>
        <Field label="Credits"><input type="number" className="input" value={form.credits} onChange={(e) => setForm({ ...form, credits: e.target.value })} /></Field>
        <Field label="Faculty"><input className="input" value={form.faculty || ''} onChange={(e) => setForm({ ...form, faculty: e.target.value })} /></Field>
        <Field label="Accent colour">
          <select className="input" value={form.accent} onChange={(e) => setForm({ ...form, accent: e.target.value })}>
            {['violet', 'blue', 'amber', 'emerald', 'cyan', 'rose'].map((c) => <option key={c} value={c}>{titleCase(c)}</option>)}
          </select>
        </Field>
        <Field label="Description" className="sm:col-span-2"><textarea rows={3} className="input resize-none" value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
        <Field label="Tags" hint="Comma separated" className="sm:col-span-2"><input className="input" value={form.tagsText || ''} onChange={(e) => setForm({ ...form, tagsText: e.target.value })} placeholder="SQL, Indexing, Transactions" /></Field>
      </div>
    </Modal>
  )
}

function UnitModal({ state, onClose, onSave }) {
  const [form, setForm] = useState({})
  useEffect(() => { if (state) setForm({ ...state.draft }) }, [state])
  if (!state) return null
  return (
    <Modal
      open
      onClose={onClose}
      title={state.mode === 'edit' ? 'Edit unit' : 'New unit'}
      size="sm"
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => form.title?.trim() && onSave(form)}><Save size={14} /> Save unit</button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Unit number"><input type="number" min="1" className="input" value={form.number || 1} onChange={(e) => setForm({ ...form, number: e.target.value })} /></Field>
        <Field label="Unit title"><input className="input" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Relational Model & SQL" /></Field>
        <Field label="Description"><input className="input" value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
      </div>
    </Modal>
  )
}

function TopicModal({ state, onClose, onSave }) {
  const [form, setForm] = useState({})
  useEffect(() => {
    if (state) {
      const d = state.draft
      setForm({
        id: d.id,
        title: d.title || '',
        summary: d.summary || '',
        important: Boolean(d.important),
        paragraphs: (d.notes?.paragraphs || []).join('\n\n'),
        points: (d.notes?.points || []).join('\n'),
        code: d.notes?.code || '',
        videoTitle: d.video?.title || '',
        videoUrl: d.video?.url || '',
        videoDuration: d.video?.duration || '',
        videoDescription: d.video?.description || '',
        faqQuestion: d.faqs?.[0]?.q || '',
        faqAnswer: d.faqs?.[0]?.a || '',
        faqs: d.faqs || []
      })
    }
  }, [state])

  if (!state) return null

  const submit = () => {
    if (!form.title?.trim()) return
    const faqs = [...(form.faqs || [])]
    if (form.faqQuestion?.trim() && form.faqAnswer?.trim()) {
      const existingIdx = faqs.findIndex((f) => f.q === form.faqQuestion)
      const entry = { id: existingIdx >= 0 ? faqs[existingIdx].id : uid('faq'), q: form.faqQuestion, a: form.faqAnswer, important: Boolean(form.important) }
      if (existingIdx >= 0) faqs[existingIdx] = entry
      else faqs.push(entry)
    }
    onSave({
      id: form.id,
      title: form.title,
      summary: form.summary,
      important: form.important,
      notes: {
        paragraphs: form.paragraphs.split('\n\n').map((p) => p.trim()).filter(Boolean),
        points: form.points.split('\n').map((p) => p.trim()).filter(Boolean),
        code: form.code || null,
        pdf: { title: `${form.title} — written notes`, pages: 6, size: '0.9 MB', updated: new Date().toISOString().slice(0, 10) }
      },
      video: {
        title: form.videoTitle || `${form.title} — concept walkthrough`,
        description: form.videoDescription || 'A focused walkthrough with worked examples.',
        duration: form.videoDuration || '12:40',
        url: form.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        instructor: 'Recorded lecture • demo media',
        related: ['Revision notes (PDF)', 'Practice question set']
      },
      faqs
    })
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={state.mode === 'edit' ? 'Edit topic' : 'New topic'}
      size="lg"
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit}><Save size={14} /> Save topic</button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Topic title" className="sm:col-span-2"><input className="input" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Summary" className="sm:col-span-2"><input className="input" value={form.summary || ''} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></Field>
        </div>

        <label className="flex items-center gap-2 rounded-lg border border-ink-200 px-3 py-2">
          <input type="checkbox" checked={Boolean(form.important)} onChange={(e) => setForm({ ...form, important: e.target.checked })} className="h-4 w-4 rounded border-ink-300 text-violet-600" />
          <span className="text-[12px] font-medium text-ink-700">Mark as exam important</span>
        </label>

        <Field label="Written notes" hint="Separate paragraphs with a blank line">
          <textarea rows={5} className="input resize-none" value={form.paragraphs || ''} onChange={(e) => setForm({ ...form, paragraphs: e.target.value })} />
        </Field>
        <Field label="Key points" hint="One per line">
          <textarea rows={3} className="input resize-none" value={form.points || ''} onChange={(e) => setForm({ ...form, points: e.target.value })} />
        </Field>
        <Field label="Code snippet (optional)">
          <textarea rows={3} className="input resize-none font-mono text-[12px]" value={form.code || ''} onChange={(e) => setForm({ ...form, code: e.target.value })} />
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Video title"><input className="input" value={form.videoTitle || ''} onChange={(e) => setForm({ ...form, videoTitle: e.target.value })} /></Field>
          <Field label="Video duration"><input className="input" value={form.videoDuration || ''} onChange={(e) => setForm({ ...form, videoDuration: e.target.value })} placeholder="12:40" /></Field>
          <Field label="Video URL" className="sm:col-span-2"><input className="input" value={form.videoUrl || ''} onChange={(e) => setForm({ ...form, videoUrl: e.target.value })} placeholder="https://…" /></Field>
        </div>

        <div className="rounded-xl border border-ink-200 bg-ink-50/50 p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-500">Primary FAQ (optional)</p>
          <div className="space-y-2.5">
            <input className="input" placeholder="Question" value={form.faqQuestion || ''} onChange={(e) => setForm({ ...form, faqQuestion: e.target.value })} />
            <textarea rows={2} className="input resize-none" placeholder="Answer" value={form.faqAnswer || ''} onChange={(e) => setForm({ ...form, faqAnswer: e.target.value })} />
          </div>
        </div>
      </div>
    </Modal>
  )
}

function CompanyModal({ state, onClose, onSave }) {
  const [form, setForm] = useState({})
  useEffect(() => {
    if (state) {
      const d = state.draft
      setForm({
        ...d,
        locations: Array.isArray(d.locations) ? d.locations.join(', ') : d.locations,
        rolesText: Array.isArray(d.roles) ? d.roles.map((r) => `${r.title} | ${r.ctc} | ${r.location}`).join('\n') : d.rolesText,
        skillsText: Array.isArray(d.skills) ? d.skills.map((s) => `${s.name} | ${s.level}`).join('\n') : d.skillsText
      })
    }
  }, [state])
  if (!state) return null

  const submit = () => {
    if (!form.name?.trim()) return
    const roles = String(form.rolesText || '')
      .split('\n').map((l) => l.trim()).filter(Boolean)
      .map((l, i) => {
        const [title, ctc, location, description] = l.split('|').map((x) => x?.trim())
        return { id: `${form.id || 'co'}_r${i}`, title: title || 'Role', ctc: Number(ctc) || Number(form.ctc) || 6, location: location || 'Bengaluru', jobType: 'Full-time', openings: 5, description: description || 'Demo role description.' }
      })
    const skills = String(form.skillsText || '')
      .split('\n').map((l) => l.trim()).filter(Boolean)
      .map((l) => {
        const [name, level] = l.split('|').map((x) => x?.trim())
        return { name: name || 'Skill', level: level === 'Plus' ? 'Plus' : 'Core' }
      })

    const existing = Array.isArray(state.draft.stages) ? state.draft.stages : []
    onSave({
      ...form,
      id: form.id || uid('co'),
      ctc: Number(form.ctc) || 6,
      lastVisited: Number(form.lastVisited) || new Date().getFullYear(),
      locations: String(form.locations || '').split(',').map((l) => l.trim()).filter(Boolean),
      roles,
      skills,
      stages: existing.length ? existing : [
        { id: 'oa', name: 'Online Assessment', type: 'oa', detail: 'Aptitude and coding assessment.', duration: '90 min' },
        { id: 'tech', name: 'Technical Interview', type: 'tech', detail: 'Core fundamentals and project discussion.', duration: '45 min' },
        { id: 'hr', name: 'HR Round', type: 'hr', detail: 'Documents and role fit.', duration: '20 min' }
      ],
      eligibility: state.draft.eligibility || {
        degree: 'MCA (full-time)', academicCutoff: '60% aggregate', backlogs: 'No active backlogs', gap: 'Maximum 1 year', conditions: ['Relocation flexibility']
      },
      prepGuide: state.draft.prepGuide || { aptitude: ['Quantitative basics'], coding: ['Arrays and strings'], technical: ['OOP fundamentals'] },
      ctcRange: state.draft.ctcRange || `₹${Number(form.ctc) || 6} LPA`,
      tags: state.draft.tags || ['Demo profile'],
      hiringDifficulty: state.draft.hiringDifficulty || 'Moderate',
      alumniCount: state.draft.alumniCount || 0,
      legalName: form.legalName || `${form.name} (demo entry)`
    })
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={state.mode === 'edit' ? 'Edit company' : 'New company'}
      size="lg"
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit}><Save size={14} /> Save company</button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Company name"><input className="input" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label="Industry"><input className="input" value={form.industry || ''} onChange={(e) => setForm({ ...form, industry: e.target.value })} /></Field>
        <Field label="Base CTC (LPA)"><input type="number" step="0.1" className="input" value={form.ctc || ''} onChange={(e) => setForm({ ...form, ctc: e.target.value })} /></Field>
        <Field label="Last visited year"><input type="number" className="input" value={form.lastVisited || ''} onChange={(e) => setForm({ ...form, lastVisited: e.target.value })} /></Field>
        <Field label="Locations" hint="Comma separated" className="sm:col-span-2"><input className="input" value={form.locations || ''} onChange={(e) => setForm({ ...form, locations: e.target.value })} placeholder="Pune, Bengaluru" /></Field>
        <Field label="Company size"><input className="input" value={form.size || ''} onChange={(e) => setForm({ ...form, size: e.target.value })} /></Field>
        <Field label="Accent colour">
          <select className="input" value={form.color || 'bg-violet-600'} onChange={(e) => setForm({ ...form, color: e.target.value })}>
            {['bg-violet-600', 'bg-blue-600', 'bg-electric-500', 'bg-emerald-600', 'bg-amber-600', 'bg-rose-600', 'bg-cyan-600', 'bg-indigo-600', 'bg-slate-600'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Website"><input className="input" value={form.website || ''} onChange={(e) => setForm({ ...form, website: e.target.value })} /></Field>
        <Field label="Careers URL"><input className="input" value={form.careersUrl || ''} onChange={(e) => setForm({ ...form, careersUrl: e.target.value })} /></Field>
        <Field label="Bio" className="sm:col-span-2"><textarea rows={3} className="input resize-none" value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></Field>
        <Field label="Roles" hint="One per line: Title | CTC | Location" className="sm:col-span-2">
          <textarea rows={3} className="input resize-none font-mono text-[11.5px]" value={form.rolesText || ''} onChange={(e) => setForm({ ...form, rolesText: e.target.value })} placeholder="System Engineer | 7 | Pune" />
        </Field>
        <Field label="Skills" hint="One per line: Skill | Core or Plus" className="sm:col-span-2">
          <textarea rows={3} className="input resize-none font-mono text-[11.5px]" value={form.skillsText || ''} onChange={(e) => setForm({ ...form, skillsText: e.target.value })} placeholder="Java | Core" />
        </Field>
      </div>
    </Modal>
  )
}

function ExperienceModal({ state, companies, onClose, onSave }) {
  const [form, setForm] = useState({})
  useEffect(() => { if (state) setForm({ ...state.draft }) }, [state])
  if (!state) return null

  const submit = () => {
    if (!form.summary?.trim()) return
    const co = companies.find((c) => c.id === form.companyId)
    onSave({
      ...form,
      id: form.id || uid('exp'),
      companyName: co?.name || form.companyName || 'Demo Company',
      year: Number(form.year) || new Date().getFullYear(),
      rounds: form.rounds || [{ name: `${form.roundType} round`, detail: form.summary }],
      questions: form.questions || ['Sample demo question'],
      tags: form.tags || ['Demo profile'],
      consent: 'Sample profile published for demo purposes with fictional consent.',
      authorNote: form.authorNote || 'Demo batch • anonymised sample'
    })
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={state.mode === 'edit' ? 'Edit experience' : 'New experience'}
      footer={
        <>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit}><Save size={14} /> Save experience</button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Company">
          <select className="input" value={form.companyId || ''} onChange={(e) => setForm({ ...form, companyId: e.target.value })}>
            <option value="">Select company</option>
            {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <Field label="Role"><input className="input" value={form.role || ''} onChange={(e) => setForm({ ...form, role: e.target.value })} /></Field>
        <Field label="Year"><input type="number" className="input" value={form.year || ''} onChange={(e) => setForm({ ...form, year: e.target.value })} /></Field>
        <Field label="Round type">
          <select className="input" value={form.roundType || 'Technical'} onChange={(e) => setForm({ ...form, roundType: e.target.value })}>
            {['OA', 'Coding', 'Technical', 'Managerial', 'HR'].map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Outcome">
          <select className="input" value={form.verdict || 'Selected'} onChange={(e) => setForm({ ...form, verdict: e.target.value })}>
            {['Selected', 'Rejected', 'Pending'].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </Field>
        <Field label="Profile label"><input className="input" value={form.author || ''} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder="Demo profile A" /></Field>
        <Field label="Summary" className="sm:col-span-2"><textarea rows={3} className="input resize-none" value={form.summary || ''} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></Field>
        <Field label="Strategy" className="sm:col-span-2"><textarea rows={2} className="input resize-none" value={form.strategy || ''} onChange={(e) => setForm({ ...form, strategy: e.target.value })} /></Field>
        <Field label="Advice" className="sm:col-span-2"><textarea rows={2} className="input resize-none" value={form.advice || ''} onChange={(e) => setForm({ ...form, advice: e.target.value })} /></Field>
      </div>
    </Modal>
  )
}
