import { useState } from 'react'
import {
  Palette, Bell, Lock, Database, LogOut, Check, RotateCcw, Loader2, AlertTriangle, ShieldCheck
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Topbar from '../components/layout/Topbar'
import { PageContainer } from '../components/layout/AppLayout'
import Modal, { ConfirmDialog } from '../components/ui/Modal'
import Badge from '../components/ui/Badge'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { useUI } from '../context/UIContext'
import { storage } from '../lib/storage'
import { cn } from '../lib/utils'

const TABS = [
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'data', label: 'Data & demo', icon: Database }
]

const Toggle = ({ checked, onChange, label, description }) => (
  <div className="flex items-start justify-between gap-4 border-b border-ink-100 py-3 last:border-0">
    <div className="min-w-0">
      <p className="text-[13px] font-medium text-ink-800">{label}</p>
      {description && <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">{description}</p>}
    </div>
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-violet-600' : 'bg-ink-200')}
    >
      <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-[22px]' : 'translate-x-0.5')} />
    </button>
  </div>
)

export default function Settings() {
  const { user, logout, changePassword, isAdmin } = useAuth()
  const { resetDemoData, clearBookmarks, bookmarks } = useData()
  const { success, error } = useToast()
  const { density, setDensity } = useUI()
  const navigate = useNavigate()

  const [tab, setTab] = useState('appearance')
  const [prefs, setPrefs] = useState(() => storage.get('prefs', {
    emailAnnouncements: true,
    emailPlacements: true,
    emailResources: false,
    pushAll: true,
    weeklyDigest: true
  }))
  const [pwOpen, setPwOpen] = useState(false)
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwBusy, setPwBusy] = useState(false)
  const [pwError, setPwError] = useState('')
  const [resetOpen, setResetOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)

  const setPref = (key, value) => {
    const next = { ...prefs, [key]: value }
    setPrefs(next)
    storage.set('prefs', next)
    success('Preference saved.', { title: 'Settings' })
  }

  const submitPassword = (e) => {
    e.preventDefault()
    if (pwForm.next !== pwForm.confirm) return setPwError('New passwords do not match.')
    setPwBusy(true)
    setPwError('')
    window.setTimeout(() => {
      const result = changePassword({ current: pwForm.current, next: pwForm.next })
      setPwBusy(false)
      if (!result.ok) {
        setPwError(result.error)
        error(result.error)
        return
      }
      setPwOpen(false)
      setPwForm({ current: '', next: '', confirm: '' })
      success('Password updated for this demo account.', { title: 'Saved' })
    }, 400)
  }

  return (
    <>
      <Topbar title="Settings" subtitle="Workspace preferences and demo controls" />
      <PageContainer>
        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          <nav className="card h-fit p-1.5" aria-label="Settings sections">
            {TABS.map((t) => {
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-medium transition',
                    tab === t.id ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
                  )}
                >
                  <Icon size={15} /> {t.label}
                </button>
              )
            })}
            <div className="mt-1 border-t border-ink-100 p-1.5">
              <button onClick={() => setLogoutOpen(true)} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-medium text-rose-600 transition hover:bg-rose-50">
                <LogOut size={15} /> Log out
              </button>
            </div>
          </nav>

          <div className="card p-5 sm:p-6">
            {tab === 'appearance' && (
              <div>
                <h3 className="section-title">Appearance</h3>
                <p className="mt-0.5 text-[12px] text-ink-500">Adjust how dense the workspace feels.</p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    { id: 'comfortable', label: 'Comfortable', note: 'More whitespace between elements' },
                    { id: 'compact', label: 'Compact', note: 'Tighter spacing for scanning' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setDensity(opt.id)
                        success(`Density set to ${opt.label.toLowerCase()}.`, { title: 'Appearance' })
                      }}
                      className={cn(
                        'rounded-xl border p-3.5 text-left transition',
                        density === opt.id ? 'border-violet-400 bg-violet-50/50 ring-2 ring-violet-100' : 'border-ink-200 hover:border-ink-300'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[12.5px] font-semibold text-ink-900">{opt.label}</p>
                        {density === opt.id && <Check size={14} className="text-violet-600" />}
                      </div>
                      <p className="mt-1 text-[11.5px] text-ink-500">{opt.note}</p>
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-ink-200 bg-ink-50/50 p-3.5">
                  <p className="text-[11.5px] font-semibold text-ink-800">Design system</p>
                  <p className="mt-1 text-[11.5px] leading-5 text-ink-500">
                    Inter and Plus Jakarta Sans · violet and electric-blue accents · soft shadows and rounded corners.
                    Dark mode is not part of this prototype.
                  </p>
                </div>
              </div>
            )}

            {tab === 'notifications' && (
              <div>
                <h3 className="section-title">Notifications</h3>
                <p className="mt-0.5 text-[12px] text-ink-500">Demo preferences are stored locally in your browser.</p>
                <div className="mt-3">
                  <Toggle label="New announcements" description="Academic schedules and campus notices." checked={prefs.emailAnnouncements} onChange={(v) => setPref('emailAnnouncements', v)} />
                  <Toggle label="Placement drives" description="New demo companies, roles and experiences." checked={prefs.emailPlacements} onChange={(v) => setPref('emailPlacements', v)} />
                  <Toggle label="New study material" description="Notes, videos and FAQs added to your subjects." checked={prefs.emailResources} onChange={(v) => setPref('emailResources', v)} />
                  <Toggle label="In-app notifications" description="Show the notification bell badge in the top bar." checked={prefs.pushAll} onChange={(v) => setPref('pushAll', v)} />
                  <Toggle label="Weekly digest" description="A Monday summary of saved items and new content." checked={prefs.weeklyDigest} onChange={(v) => setPref('weeklyDigest', v)} />
                </div>
              </div>
            )}

            {tab === 'security' && (
              <div>
                <h3 className="section-title">Security</h3>
                <p className="mt-0.5 text-[12px] text-ink-500">Manage the password for this demo account.</p>

                <dl className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-ink-200 px-3.5 py-2.5">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">Email</dt>
                      <dd className="text-[12.5px] text-ink-800">{user?.email}</dd>
                    </div>
                    <Badge tone="emerald" size="xs">Verified (demo)</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-ink-200 px-3.5 py-2.5">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">Role</dt>
                      <dd className="text-[12.5px] text-ink-800">{isAdmin ? 'Administrator' : 'Student'}</dd>
                    </div>
                    <Badge tone={isAdmin ? 'violet' : 'neutral'} size="xs" icon={ShieldCheck}>{isAdmin ? 'Admin access' : 'Student access'}</Badge>
                  </div>
                </dl>

                <button onClick={() => setPwOpen(true)} className="btn-primary mt-4">
                  <Lock size={14} /> Change password
                </button>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5">
                  <AlertTriangle size={13} className="mt-0.5 shrink-0 text-amber-600" />
                  <p className="text-[11px] leading-4 text-amber-800">
                    Passwords are stored in plain text inside localStorage for demo purposes only. Never do this in production.
                  </p>
                </div>
              </div>
            )}

            {tab === 'data' && (
              <div>
                <h3 className="section-title">Data & demo controls</h3>
                <p className="mt-0.5 text-[12px] text-ink-500">
                  This prototype persists subjects, companies, experiences, bookmarks and accounts in your browser.
                </p>

                <div className="mt-4 space-y-2.5">
                  <div className="rounded-xl border border-ink-200 p-3.5">
                    <p className="text-[12.5px] font-semibold text-ink-900">Reset demo content</p>
                    <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">
                      Restores all subjects, companies, experiences and announcements to their original seed data.
                      Bookmarks and accounts are kept.
                    </p>
                    <button onClick={() => setResetOpen(true)} className="btn-outline btn-sm mt-2.5">
                      <RotateCcw size={12} /> Reset content
                    </button>
                  </div>

                  <div className="rounded-xl border border-ink-200 p-3.5">
                    <p className="text-[12.5px] font-semibold text-ink-900">Clear bookmarks</p>
                    <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">
                      Remove every saved subject, topic, company and resource from your list.
                      {bookmarks.length > 0 && ` You currently have ${bookmarks.length} saved item${bookmarks.length === 1 ? '' : 's'}.`}
                    </p>
                    <button
                      onClick={() => {
                        if (bookmarks.length === 0) {
                          error('You have no bookmarks to clear.')
                          return
                        }
                        clearBookmarks()
                        success('All bookmarks cleared.', { title: 'Cleared' })
                      }}
                      className="btn-outline btn-sm mt-2.5"
                    >
                      Clear bookmarks
                    </button>
                  </div>

                  <div className="rounded-xl border border-ink-200 bg-ink-50/50 p-3.5">
                    <p className="text-[12.5px] font-semibold text-ink-900">Backend integration note</p>
                    <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">
                      All reads and writes flow through <code className="rounded bg-white px-1 py-0.5 font-mono text-[10.5px] text-violet-700">src/lib/dataClient.js</code>.
                      Swap the localStorage calls for REST endpoints to connect a Node/Express + MongoDB backend.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </PageContainer>

      <Modal
        open={pwOpen}
        onClose={() => setPwOpen(false)}
        title="Change password"
        description="Use at least 8 characters."
        size="sm"
        footer={
          <>
            <button className="btn-outline" onClick={() => setPwOpen(false)}>Cancel</button>
            <button className="btn-primary" onClick={submitPassword} disabled={pwBusy}>
              {pwBusy ? <><Loader2 size={14} className="animate-spin" /> Saving…</> : 'Update password'}
            </button>
          </>
        }
      >
        <form onSubmit={submitPassword} className="space-y-3">
          <div>
            <label htmlFor="pw-current" className="label">Current password</label>
            <input id="pw-current" type="password" value={pwForm.current} onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })} className="input" />
          </div>
          <div>
            <label htmlFor="pw-next" className="label">New password</label>
            <input id="pw-next" type="password" value={pwForm.next} onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })} className="input" />
          </div>
          <div>
            <label htmlFor="pw-confirm" className="label">Confirm new password</label>
            <input id="pw-confirm" type="password" value={pwForm.confirm} onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} className="input" />
          </div>
          {pwError && <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] text-rose-700">{pwError}</p>}
        </form>
      </Modal>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={() => {
          resetDemoData()
          setResetOpen(false)
          success('Demo content restored to seed data.', { title: 'Reset complete' })
        }}
        title="Reset demo content?"
        message="All subjects, companies, experiences and announcements return to their original sample data. Your account and bookmarks are not affected."
        confirmLabel="Reset content"
        tone="primary"
      />

      <ConfirmDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => {
          logout()
          navigate('/login', { replace: true })
        }}
        title="Log out?"
        message="You will need your college email and password to sign back in."
        confirmLabel="Log out"
      />
    </>
  )
}
