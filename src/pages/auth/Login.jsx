import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, Loader2, LogIn, Info, CheckCircle2 } from 'lucide-react'
import AuthBrandPanel, { AuthMobileHeader } from '../../components/auth/AuthBrandPanel'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { demoCredentials } from '../../data/users'
import { COLLEGE } from '../../data/colleges'
import { cn } from '../../lib/utils'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const { success, error: errorToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [showPw, setShowPw] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from?.pathname || '/dashboard'

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true })
  }, [isAuthenticated, from, navigate])

  const set = (patch) => {
    setForm((f) => ({ ...f, ...patch }))
    if (error) setError('')
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.email.trim()) return setError('Enter your college email address.')
    if (!form.password) return setError('Enter your password.')
    setBusy(true)
    setError('')
    window.setTimeout(() => {
      const result = login(form)
      setBusy(false)
      if (!result.ok) {
        setError(result.error)
        errorToast(result.error, { title: 'Could not sign in' })
        return
      }
      success(`Welcome back, ${result.user.name.split(' ')[0]}.`, { title: 'Signed in' })
      navigate(from, { replace: true })
    }, 420)
  }

  const fillDemo = (cred) => {
    setForm({ email: cred.email, password: cred.password, remember: true })
    setError('')
  }

  return (
    <div className="flex min-h-screen bg-white">
      <AuthBrandPanel />

      <main className="flex w-full flex-col justify-center px-5 py-10 sm:px-10 lg:w-[54%] xl:w-[56%]">
        <div className="mx-auto w-full max-w-[400px]">
          <AuthMobileHeader />

          <div className="animate-fade-up">
            <h1 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink-900">Welcome back</h1>
            <p className="mt-1.5 text-[13.5px] leading-6 text-ink-500">
              Sign in with your college email to pick up where you left off.
            </p>
          </div>

          {location.state?.from && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3.5 py-2.5 text-[12.5px] leading-5 text-violet-700">
              <Info size={14} className="mt-0.5 shrink-0" />
              <span>Sign in to continue to that page.</span>
            </div>
          )}

          <form onSubmit={submit} className="mt-7 space-y-4 animate-fade-up" noValidate>
            <div>
              <label htmlFor="login-email" className="label">College email</label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@mca.edu"
                value={form.email}
                onChange={(e) => set({ email: e.target.value })}
                className={cn('input', error && !form.email && 'border-rose-300')}
              />
            </div>

            <div>
              <label htmlFor="login-password" className="label">Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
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
            </div>

            <div className="flex items-center justify-between gap-3 pt-0.5">
              <label className="flex cursor-pointer select-none items-center gap-2 text-[12.5px] font-medium text-ink-600">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) => set({ remember: e.target.checked })}
                  className="h-4 w-4 rounded border-ink-300 text-violet-600 focus:ring-violet-400"
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-[12.5px] font-semibold text-violet-600 hover:text-violet-700">
                Forgot password?
              </Link>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium leading-5 text-rose-700">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className="btn-primary w-full py-2.5">
              {busy ? <><Loader2 size={15} className="animate-spin" /> Signing in…</> : <><LogIn size={15} /> Sign in</>}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-ink-200 bg-ink-50/60 p-3.5">
            <div className="mb-2 flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-600" />
              <p className="text-[11.5px] font-semibold uppercase tracking-wide text-ink-500">Demo accounts</p>
            </div>
            <div className="space-y-1.5">
              {demoCredentials.map((cred) => (
                <button
                  key={cred.email}
                  type="button"
                  onClick={() => fillDemo(cred)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-transparent bg-white px-2.5 py-2 text-left transition hover:border-ink-200 hover:shadow-soft"
                >
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold text-ink-800">{cred.label}</span>
                    <span className="block truncate text-[11px] text-ink-500">{cred.email} · {cred.password}</span>
                  </span>
                  <span className="shrink-0 text-[10.5px] font-semibold text-violet-600">Use</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-[12.5px] text-ink-500">
            New here?{' '}
            <Link to="/register" className="font-semibold text-ink-900 underline decoration-ink-300 decoration-2 underline-offset-2 hover:decoration-violet-500">
              Create an account
            </Link>
          </p>

          <p className="mt-8 text-center text-[11px] leading-5 text-ink-400">
            {COLLEGE.name} · Demo environment · No real data is collected
          </p>
        </div>
      </main>
    </div>
  )
}
