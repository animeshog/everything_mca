import { useState } from 'react'
import { Save, Mail, GraduationCap, MapPin, Phone, Target, User, ShieldCheck, Loader2, Pencil } from 'lucide-react'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { SEMESTERS } from '../data/colleges'
import { formatDate, cn } from '../lib/utils'

export default function Profile() {
  const { user, updateProfile, isAdmin } = useAuth()
  const { bookmarks } = useData()
  const { success } = useToast()
  const [editing, setEditing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    headline: user?.headline || '',
    targetRole: user?.targetRole || '',
    semester: String(user?.semester ?? 3)
  })

  const set = (patch) => setForm((f) => ({ ...f, ...patch }))

  const save = (e) => {
    e.preventDefault()
    if (form.name.trim().length < 3) return
    setBusy(true)
    window.setTimeout(() => {
      updateProfile({ ...form, semester: Number(form.semester) })
      setBusy(false)
      setEditing(false)
      success('Profile updated.', { title: 'Saved' })
    }, 380)
  }

  return (
    <>
      <Topbar title="Profile" subtitle="Your student record" />
      <PageContainer>
        <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
          <aside className="space-y-3">
            <div className="card p-5 text-center">
              <Avatar name={user?.name} size="xl" tone={user?.avatarColor || 'violet'} className="mx-auto" />
              <h2 className="mt-3 font-display text-[17px] font-bold text-ink-900">{user?.name}</h2>
              <p className="mt-0.5 text-[12px] text-ink-500">{user?.headline}</p>
              <div className="mt-2.5 flex justify-center">
                <Badge tone={isAdmin ? 'violet' : 'neutral'} size="xs" icon={isAdmin ? ShieldCheck : User}>
                  {isAdmin ? 'Administrator' : `Semester ${user?.semester}`}
                </Badge>
              </div>

              <dl className="mt-4 space-y-2.5 border-t border-ink-100 pt-4 text-left">
                {[
                  { icon: Mail, label: 'Email', value: user?.email },
                  { icon: GraduationCap, label: 'Programme', value: user?.course },
                  { icon: User, label: 'Enrollment', value: user?.enrollmentNo },
                  { icon: Phone, label: 'Phone', value: user?.phone || 'Not set' },
                  { icon: MapPin, label: 'Location', value: user?.location || 'Not set' },
                  { icon: Target, label: 'Target role', value: user?.targetRole || 'Not set' }
                ].map((row) => {
                  const Icon = row.icon
                  return (
                    <div key={row.label} className="flex items-start gap-2">
                      <Icon size={12} className="mt-0.5 shrink-0 text-ink-400" />
                      <div className="min-w-0">
                        <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">{row.label}</dt>
                        <dd className="truncate text-[11.5px] text-ink-700">{row.value}</dd>
                      </div>
                    </div>
                  )
                })}
              </dl>
            </div>

            <div className="card p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Activity</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-ink-50 px-3 py-2">
                  <p className="font-display text-[16px] font-bold text-ink-900">{bookmarks.length}</p>
                  <p className="text-[10.5px] text-ink-500">Bookmarks</p>
                </div>
                <div className="rounded-lg bg-ink-50 px-3 py-2">
                  <p className="font-display text-[16px] font-bold text-ink-900">{formatDate(user?.joinedAt, { month: 'short', year: 'numeric' })}</p>
                  <p className="text-[10.5px] text-ink-500">Joined</p>
                </div>
              </div>
            </div>
          </aside>

          <section className="card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="section-title">Personal details</h3>
                <p className="mt-0.5 text-[12px] text-ink-500">Used across your workspace and placement applications.</p>
              </div>
              {!editing && (
                <button onClick={() => setEditing(true)} className="btn-outline btn-sm">
                  <Pencil size={12} /> Edit
                </button>
              )}
            </div>

            {!editing ? (
              <dl className="grid gap-3 sm:grid-cols-2">
                {[
                  ['Full name', user?.name],
                  ['College email', user?.email],
                  ['Phone', user?.phone || 'Not set'],
                  ['Location', user?.location || 'Not set'],
                  ['Headline', user?.headline || 'Not set'],
                  ['Target role', user?.targetRole || 'Not set'],
                  ['Programme', user?.course],
                  ['Semester', `Semester ${user?.semester}`]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-ink-200 px-3.5 py-2.5">
                    <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">{label}</dt>
                    <dd className="mt-0.5 text-[12.5px] text-ink-800">{value || '—'}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <form onSubmit={save} className="space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p-name" className="label">Full name</label>
                    <input id="p-name" value={form.name} onChange={(e) => set({ name: e.target.value })} className="input" />
                  </div>
                  <div>
                    <label className="label">College email</label>
                    <input value={user?.email || ''} disabled className="input bg-ink-50 text-ink-500" />
                  </div>
                  <div>
                    <label htmlFor="p-phone" className="label">Phone</label>
                    <input id="p-phone" value={form.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="+91 98765 43210" className="input" />
                  </div>
                  <div>
                    <label htmlFor="p-location" className="label">Location</label>
                    <input id="p-location" value={form.location} onChange={(e) => set({ location: e.target.value })} placeholder="Pune, Maharashtra" className="input" />
                  </div>
                  <div>
                    <label htmlFor="p-target" className="label">Target role</label>
                    <input id="p-target" value={form.targetRole} onChange={(e) => set({ targetRole: e.target.value })} placeholder="Backend Engineer" className="input" />
                  </div>
                  <div>
                    <label htmlFor="p-sem" className="label">Semester</label>
                    <select id="p-sem" value={form.semester} onChange={(e) => set({ semester: e.target.value })} className="input">
                      {SEMESTERS.map((s) => <option key={s} value={s}>Semester {s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="p-headline" className="label">Headline</label>
                  <input id="p-headline" value={form.headline} onChange={(e) => set({ headline: e.target.value })} placeholder="MCA student • backend curious" className="input" />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button type="button" onClick={() => setEditing(false)} className="btn-outline">Cancel</button>
                  <button type="submit" disabled={busy} className="btn-primary">
                    {busy ? <><Loader2 size={14} className="animate-spin" /> Saving…</> : <><Save size={14} /> Save changes</>}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </PageContainer>
    </>
  )
}
