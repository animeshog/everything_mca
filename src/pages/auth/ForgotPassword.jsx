import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Loader2, MailCheck, Send } from 'lucide-react'
import AuthBrandPanel, { AuthMobileHeader } from '../../components/auth/AuthBrandPanel'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { COLLEGE } from '../../data/colleges'
import { cn } from '../../lib/utils'

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth()
  const { info, error: errorToast } = useToast()
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim()) return setError('Enter the college email linked to your account.')
    setBusy(true)
    setError('')
    window.setTimeout(() => {
      const result = requestPasswordReset(email)
      setBusy(false)
      if (!result.ok) {
        setError(result.error)
        errorToast(result.error)
        return
      }
      setSent(true)
      info(result.message, { title: 'Demo reset link' })
    }, 450)
  }

  return (
    <div className="flex min-h-screen bg-white">
      <AuthBrandPanel />

      <main className="flex w-full flex-col justify-center px-5 py-10 sm:px-10 lg:w-[54%] xl:w-[56%]">
        <div className="mx-auto w-full max-w-[400px]">
          <AuthMobileHeader />

          <Link to="/login" className="mb-7 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-500 transition hover:text-ink-900">
            <ArrowLeft size={13} /> Back to sign in
          </Link>

          {!sent ? (
            <div className="animate-fade-up">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <Send size={18} />
              </span>
              <h1 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink-900">Reset your password</h1>
              <p className="mt-1.5 text-[13.5px] leading-6 text-ink-500">
                Enter your college email and we&apos;ll send a demo reset link. No email is actually dispatched in
                this prototype.
              </p>

              <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
                <div>
                  <label htmlFor="forgot-email" className="label">College email</label>
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@mca.edu"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    className={cn('input', error && 'border-rose-300')}
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={busy} className="btn-primary w-full py-2.5">
                  {busy ? <><Loader2 size={15} className="animate-spin" /> Sending…</> : 'Send reset link'}
                </button>
              </form>
            </div>
          ) : (
            <div className="animate-fade-up">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <MailCheck size={19} />
              </span>
              <h1 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink-900">Check your inbox</h1>
              <p className="mt-1.5 text-[13.5px] leading-6 text-ink-500">
                In a real deployment a reset link would be sent to <span className="font-semibold text-ink-800">{email}</span>.
                For this prototype, sign in with the demo credentials instead.
              </p>
              <div className="mt-6 space-y-2.5">
                <Link to="/login" className="btn-primary w-full py-2.5">Return to sign in</Link>
                <button onClick={() => setSent(false)} className="btn-outline w-full py-2.5">
                  Use a different email
                </button>
              </div>
            </div>
          )}

          <p className="mt-8 text-center text-[11px] leading-5 text-ink-400">
            Need help? Contact {COLLEGE.supportEmail} · Demo environment
          </p>
        </div>
      </main>
    </div>
  )
}
