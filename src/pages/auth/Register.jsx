import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, UserPlus, Check, AlertCircle } from 'lucide-react'
import AuthBrandPanel, { AuthMobileHeader } from '../../components/auth/AuthBrandPanel'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { COLLEGE, SEMESTERS, isCollegeEmail, passwordStrength } from '../../data/colleges'
import { cn } from '../../lib/utils'

export default function Register() {
  const { register, isAuthenticated } = useAuth()
  const { success, error: errorToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    semester: '3',
    terms: false
  })
  const [showPw, setShowPw] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated, navigate])

  const set = (patch) => {
    setForm((f) => ({ ...f, ...patch }))
    if (error) setError('')
  }

  const strength = passwordStrength(form.password)
  const emailOk = Boolean(form.email) && isCollegeEmail(form.email)
  const emailTouched = Boolean(form.email) && !emailOk
  const pwMatch = Boolean(form.confirmPassword) && form.password === form.confirmPassword
  const pwMismatch = Boolean(form.confirmPassword) && form.password !== form.confirmPassword

  const submit = (e) => {
    e.preventDefault()
    if (form.name.trim().length < 3) return setError('Enter your full name as it appears on college records.')
    if (!emailOk) return setError(`Use a valid college email (${COLLEGE.allowedDomains.map((d) => `@${d}`).join(', ')}).`)
    if (form.password.length < 8) return setError('Password must be at least 8 characters.')
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.')
    if (!form.terms) return setError('Please accept the demo terms to continue.')

    setBusy(true)
    setError('')
    window.setTimeout(() => {
      const result = register(form)
      setBusy(false)
      if (!result.ok) {
        setError(result.error)
        errorToast(result.error, { title: 'Could not create account' })
        return
      }
      success('Your account is ready. Welcome to Everything MCA.', { title: 'Account created' })
      navigate('/dashboard', { replace: true })
    }, 480)
  }

  const barTone = {
    rose: 'bg-rose-500',
    amber: 'bg-amber-500',
    emerald: 'bg-emerald-500',
    ink: 'bg-ink-300'
  }

  return (
    <div className="flex min-h-screen bg-white">
      <AuthBrandPanel />

      <main className="flex w-full flex-col justify-center px-5 py-10 sm:px-10 lg:w-[54%] xl:w-[56%]">
        <div className="mx-auto w-full max-w-[420px]">
          <AuthMobileHeader />

          <div className="animate-fade-up">
            <h1 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink-900">Create your account</h1>
            <p className="mt-1.5 text-[13.5px] leading-6 text-ink-500">
              Use your college email to join your batch workspace.
            </p>
          </div>

          <form onSubmit={submit} className="mt-7 space-y-4 animate-fade-up" noValidate>
            <div>
              <label htmlFor="reg-name" className="label">Full name</label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                placeholder="Animesh Verma"
                value={form.name}
                onChange={(e) => set({ name: e.target.value })}
                className="input"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="label">College email</label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                placeholder="you@mca.edu"
                value={form.email}
                onChange={(e) => set({ email: e.target.value })}
                className={cn('input', emailTouched && 'border-amber-300 focus:border-amber-400 focus:ring-amber-100')}
                aria-describedby="reg-email-hint"
              />
              <p id="reg-email-hint" className={cn('mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-4', emailTouched ? 'text-amber-700' : 'text-ink-400')}>
                {emailTouched ? <AlertCircle size={12} className="mt-0.5 shrink-0" /> : <Check size={12} className={cn('mt-0.5 shrink-0', emailOk ? 'text-emerald-600' : 'text-ink-300')} />}
                <span>
                  {emailOk
                    ? 'Domain verified for this demo.'
                    : `Allowed domains: ${COLLEGE.allowedDomains.map((d) => `@${d}`).join(', ')}`}
                </span>
              </p>
            </div>

            <div>
              <label htmlFor="reg-password" className="label">Password</label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={(e) => set({ password: e.target.value })}
                  className="input pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex flex-1 gap-1">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={cn('h-1 flex-1 rounded-full transition-colors', i < strength.score ? barTone[strength.tone] : 'bg-ink-100')}
                      />
                    ))}
                  </div>
                  <span className="w-14 text-right text-[11px] font-medium text-ink-500">{strength.label}</span>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="reg-confirm" className="label">Confirm password</label>
              <input
                id="reg-confirm"
                type={showPw ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={(e) => set({ confirmPassword: e.target.value })}
                className={cn('input', pwMismatch && 'border-rose-300 focus:border-rose-400 focus:ring-rose-100')}
              />
              {form.confirmPassword && (
                <p className={cn('mt-1.5 flex items-center gap-1.5 text-[11.5px]', pwMatch ? 'text-emerald-700' : 'text-rose-600')}>
                  {pwMatch ? <Check size={12} /> : <AlertCircle size={12} />}
                  {pwMatch ? 'Passwords match' : 'Passwords do not match yet'}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="reg-semester" className="label">Current semester</label>
              <select
                id="reg-semester"
                value={form.semester}
                onChange={(e) => set({ semester: e.target.value })}
                className="input appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22none%22%20stroke%3D%22%238D95A6%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M4%206l4%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_0.85rem_center] bg-no-repeat pr-10"
              >
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>Semester {s}</option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-ink-200 bg-ink-50/50 px-3.5 py-3">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => set({ terms: e.target.checked })}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink-300 text-violet-600 focus:ring-violet-400"
              />
              <span className="text-[12px] leading-5 text-ink-600">
                I understand this is a demo prototype and that all academic and placement data shown is
                fictional sample content.
              </span>
            </label>

            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium leading-5 text-rose-700">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className="btn-primary w-full py-2.5">
              {busy ? <><Loader2 size={15} className="animate-spin" /> Creating account…</> : <><UserPlus size={15} /> Create account</>}
            </button>
          </form>

          <p className="mt-6 text-center text-[12.5px] text-ink-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-ink-900 underline decoration-ink-300 decoration-2 underline-offset-2 hover:decoration-violet-500">
              Sign in
            </Link>
          </p>

          <p className="mt-8 text-center text-[11px] leading-5 text-ink-400">
            {COLLEGE.name} · Demo environment · Credentials are stored locally in your browser
          </p>
        </div>
      </main>
    </div>
  )
}
