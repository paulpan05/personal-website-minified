'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { hasLocalProgress, mergeLocalProgress } from '@/lib/study/local-state'

/**
 * Email/password + optional Google SSO forms talking to Better
 * Auth endpoints under
 * /api/auth. Content never requires an account; signing in only
 * saves/syncs progress. After sign-in, local progress is merged
 * into the account (kept locally if the merge fails).
 */

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: { sitekey: string; callback: (token: string) => void },
      ) => void
    }
  }
}

function TurnstileWidget({
  siteKey,
  onToken,
}: {
  siteKey: string
  onToken: (token: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    script.async = true
    script.onload = () => {
      if (ref.current && window.turnstile) {
        window.turnstile.render(ref.current, {
          sitekey: siteKey,
          callback: onToken,
        })
      }
    }
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [siteKey, onToken])
  return <div ref={ref} />
}

function useTurnstile(siteKey: string | null) {
  const [token, setToken] = useState('')
  const widget = siteKey ? (
    <TurnstileWidget siteKey={siteKey} onToken={setToken} />
  ) : null
  return { widget, token }
}

async function authPost(
  path: string,
  body: Record<string, unknown>,
  captchaToken: string,
): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(`/api/auth${path}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(captchaToken ? { 'x-captcha-response': captchaToken } : {}),
      },
      body: JSON.stringify(body),
    })
    const data = (await res.json().catch(() => ({}))) as {
      message?: string
      code?: string
    }
    if (!res.ok) {
      return {
        ok: false,
        message:
          data.message ??
          (res.status === 429
            ? 'Too many attempts — wait a bit and retry.'
            : `Request failed (${res.status}).`),
      }
    }
    return { ok: true, message: '' }
  } catch {
    return { ok: false, message: 'Network error — try again.' }
  }
}

/**
 * Google SSO button. Rendered only when the server reports this
 * surface's Google credentials set (googleEnabled prop; per-surface
 * projects, see src/lib/study/google-credentials.ts), so it never
 * appears before the OAuth client exists.
 * Better Auth answers POST /sign-in/social with the Google
 * authorize URL; callback lands on the hub, where LocalMergePrompt
 * offers merging signed-out progress.
 */
function GoogleButton() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function onClick() {
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/auth/sign-in/social', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ provider: 'google', callbackURL: '/' }),
      })
      const data = (await res.json().catch(() => ({}))) as {
        url?: string
        message?: string
      }
      if (!res.ok || !data.url) {
        setBusy(false)
        setError(data.message ?? 'Google sign-in is unavailable right now.')
        return
      }
      window.location.href = data.url
    } catch {
      setBusy(false)
      setError('Network error — try again.')
    }
  }
  return (
    <>
      {error ? (
        <p className="study-alert" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="button"
        className="study-google-button"
        disabled={busy}
        aria-label="Sign in with Google"
        onClick={() => void onClick()}
      >
        <svg
          className="study-google-button-logo"
          viewBox="0 0 48 48"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
        <span>{busy ? 'Redirecting to Google…' : 'Sign in with Google'}</span>
      </button>
      <p className="study-unit-meta">or with email</p>
    </>
  )
}

export function SignInForm({
  turnstileSiteKey,
  googleEnabled = false,
  surface = 'study',
  next = '/',
}: {
  turnstileSiteKey: string | null
  googleEnabled?: boolean
  surface?: 'study' | 'cooking' | 'etch' | 'apologetics'
  /** Same-site path to land on after sign-in (validated server-side). */
  next?: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(
    searchParams.get('verified') ? 'Email verified — sign in to continue.' : '',
  )
  const [busy, setBusy] = useState(false)
  const turnstile = useTurnstile(turnstileSiteKey)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await authPost(
      '/sign-in/email',
      { email, password, callbackURL: next },
      turnstile.token,
    )
    if (!result.ok) {
      setBusy(false)
      setError(
        /verif/i.test(result.message)
          ? 'Verify your email first — check your inbox, or resend below.'
          : result.message,
      )
      return
    }
    if (surface !== 'cooking' && hasLocalProgress()) {
      try {
        setNotice(await mergeLocalProgress())
      } catch {
        setNotice(
          'Signed in. Local progress could not merge yet — it is kept in this browser; use the merge prompt on the hub.',
        )
      }
    }
    router.push(next)
    router.refresh()
  }

  return (
    <form className="study-auth-form" onSubmit={onSubmit}>
      {notice ? <p className="study-callout" role="status">{notice}</p> : null}
      {error ? <p className="study-alert" role="alert">{error}</p> : null}
      {googleEnabled ? <GoogleButton /> : null}
      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Password
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {turnstile.widget}
      <button type="submit" className="study-auth-submit" disabled={busy}>
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
      <p className="study-unit-meta">
        <Link href="/forgot-password">Forgot password?</Link> ·{' '}
        <Link href="/verify-email">Resend verification email</Link> ·{' '}
        New here? <Link href="/sign-up">Create an account</Link>
      </p>
      <p className="study-unit-meta">
        {surface === 'cooking'
          ? 'No account needed to browse recipes — signing in only enables recipe editing for the owner.'
          : surface === 'etch'
            ? 'No account needed for Etch lessons — signing in only saves and syncs your progress.'
            : surface === 'apologetics'
              ? 'No account needed to study apologetics — signing in only saves and syncs your progress.'
            : 'No account needed to study — signing in only saves and syncs your progress.'}{' '}
        <Link href="/privacy">Privacy Policy</Link>
      </p>
    </form>
  )
}

export function SignUpForm({
  turnstileSiteKey,
  googleEnabled = false,
  surface = 'study',
}: {
  turnstileSiteKey: string | null
  googleEnabled?: boolean
  surface?: 'study' | 'cooking' | 'etch' | 'apologetics'
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const turnstile = useTurnstile(turnstileSiteKey)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await authPost(
      '/sign-up/email',
      { name: name || email.split('@')[0], email, password, callbackURL: '/sign-in?verified=1' },
      turnstile.token,
    )
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setDone(true)
  }

  if (done) {
    return (
      <div className="study-auth-form">
        <p className="study-callout" role="status">
          Check your inbox to verify your email, then sign in.
          {surface !== 'cooking'
            ? ' Progress you made signed out merges into your account at sign-in.'
            : ''}
        </p>
        <p className="study-unit-meta">
          <Link href="/sign-in">Go to sign in</Link> ·{' '}
          <Link href="/">
            {surface === 'cooking'
              ? 'Keep browsing recipes signed out'
              : surface === 'etch'
                ? 'Keep learning signed out'
                : surface === 'apologetics'
                  ? 'Keep studying signed out'
                : 'Keep studying signed out'}
          </Link>
        </p>
      </div>
    )
  }
  return (
    <form className="study-auth-form" onSubmit={onSubmit}>
      {error ? <p className="study-alert" role="alert">{error}</p> : null}
      {googleEnabled ? <GoogleButton /> : null}
      <label>
        Name
        <input
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Password (at least 8 characters)
        <input
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {turnstile.widget}
      <button type="submit" className="study-auth-submit" disabled={busy}>
        {busy ? 'Creating account…' : 'Create account'}
      </button>
      <p className="study-unit-meta">
        Already have an account? <Link href="/sign-in">Sign in</Link> ·{' '}
        <Link href="/privacy">Privacy Policy</Link>
      </p>
    </form>
  )
}

export function ForgotPasswordForm({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | null
}) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const turnstile = useTurnstile(turnstileSiteKey)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await authPost(
      '/request-password-reset',
      { email, redirectTo: '/reset-password' },
      turnstile.token,
    )
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setDone(true)
  }

  if (done) {
    return (
      <p className="study-callout" role="status">
        If an account exists for that email, a reset link is on its way.
      </p>
    )
  }
  return (
    <form className="study-auth-form" onSubmit={onSubmit}>
      {error ? <p className="study-alert" role="alert">{error}</p> : null}
      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      {turnstile.widget}
      <button type="submit" className="study-auth-submit" disabled={busy}>
        {busy ? 'Sending…' : 'Send reset link'}
      </button>
      <p className="study-unit-meta">
        <Link href="/sign-in">Back to sign in</Link>
      </p>
    </form>
  )
}

export function ResetPasswordForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [error, setError] = useState(
    token ? '' : 'This reset link is missing its token — request a new one.',
  )
  const [busy, setBusy] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await authPost(
      '/reset-password',
      { newPassword: password, token },
      '',
    )
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    router.push('/sign-in')
  }

  return (
    <form className="study-auth-form" onSubmit={onSubmit}>
      {error ? <p className="study-alert" role="alert">{error}</p> : null}
      <label>
        New password (at least 8 characters)
        <input
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <button
        type="submit"
        className="study-auth-submit"
        disabled={busy || !token}
      >
        {busy ? 'Resetting…' : 'Reset password'}
      </button>
      <p className="study-unit-meta">
        <Link href="/forgot-password">Request a new reset link</Link>
      </p>
    </form>
  )
}

export function VerifyEmailForm({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | null
}) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const turnstile = useTurnstile(turnstileSiteKey)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await authPost(
      '/send-verification-email',
      { email, callbackURL: '/sign-in?verified=1' },
      turnstile.token,
    )
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setDone(true)
  }

  if (done) {
    return (
      <p className="study-callout" role="status">
        If that email needs verification, a new link is on its way.
      </p>
    )
  }
  return (
    <form className="study-auth-form" onSubmit={onSubmit}>
      {error ? <p className="study-alert" role="alert">{error}</p> : null}
      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      {turnstile.widget}
      <button type="submit" className="study-auth-submit" disabled={busy}>
        {busy ? 'Sending…' : 'Resend verification email'}
      </button>
      <p className="study-unit-meta">
        <Link href="/sign-in">Back to sign in</Link>
      </p>
    </form>
  )
}

interface SessionUser {
  email: string
  name?: string
  emailVerified?: boolean
}

export function AccountPanel({
  surface = 'study',
}: {
  surface?: 'study' | 'cooking' | 'etch' | 'apologetics'
} = {}) {
  const router = useRouter()
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/auth/get-session')
        const body = (await res.json().catch(() => null)) as {
          user?: SessionUser
        } | null
        setUser(res.ok ? (body?.user ?? null) : null)
      } catch {
        setUser(null)
      }
    })()
  }, [])

  if (user === undefined) return <p className="study-loading">Loading…</p>
  if (!user) {
    return (
      <div className="study-auth-form">
        <p className="study-callout">
          {surface === 'cooking'
            ? 'You are signed out. Browsing recipes works without an account; recipe editing is owner-only.'
            : surface === 'etch'
              ? 'You are signed out. Etch lessons work without an account; progress is kept in this browser until you sign in.'
              : surface === 'apologetics'
                ? 'You are signed out. Apologetics units work without an account; progress is kept in this browser until you sign in.'
              : 'You are signed out. Studying works without an account; progress is kept in this browser until you sign in.'}
        </p>
        <p className="study-unit-meta">
          <Link href="/sign-in">Sign in</Link> ·{' '}
          <Link href="/sign-up">Create an account</Link>
        </p>
      </div>
    )
  }

  async function signOut() {
    setBusy(true)
    await authPost('/sign-out', {}, '')
    router.push('/')
    router.refresh()
  }

  async function changePassword(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    const result = await authPost(
      '/change-password',
      { currentPassword, newPassword, revokeOtherSessions: true },
      '',
    )
    setBusy(false)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setCurrentPassword('')
    setNewPassword('')
    setNotice('Password changed. Other sessions were signed out.')
  }

  return (
    <div className="study-auth-form">
      {notice ? <p className="study-callout" role="status">{notice}</p> : null}
      {error ? <p className="study-alert" role="alert">{error}</p> : null}
      <p>
        Signed in as <strong>{user.email}</strong>
        {user.emailVerified ? '' : ' (email not verified yet)'}
      </p>
      <form className="study-auth-form" onSubmit={changePassword}>
        <label>
          Current password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </label>
        <label>
          New password (at least 8 characters)
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </label>
        <button type="submit" className="study-auth-submit" disabled={busy}>
          Change password
        </button>
      </form>
      <button
        type="button"
        className="study-auth-submit"
        disabled={busy}
        onClick={() => void signOut()}
      >
        Sign out
      </button>
    </div>
  )
}

/** Non-blocking prompt: signed-in with unmerged local progress. */
export function LocalMergePrompt() {
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    void (async () => {
      if (!hasLocalProgress()) return
      try {
        const res = await fetch('/api/auth/get-session')
        const body = (await res.json().catch(() => null)) as {
          user?: unknown
        } | null
        if (res.ok && body?.user) setShow(true)
      } catch {
        // Signed out or auth unavailable: local progress stays put.
      }
    })()
  }, [])

  if (message) {
    return (
      <p className="study-callout" role="status">
        {message}
      </p>
    )
  }
  if (!show) return null
  return (
    <p className="study-callout">
      This browser has progress from studying signed out.{' '}
      <button
        type="button"
        className="study-auth-inline"
        disabled={busy}
        onClick={() => {
          setBusy(true)
          mergeLocalProgress()
            .then((summary) => {
              setMessage(`${summary} Reload to see it here.`)
              setShow(false)
            })
            .catch(() =>
              setMessage(
                'Merge failed — local progress is kept in this browser.',
              ),
            )
            .finally(() => setBusy(false))
        }}
      >
        {busy ? 'Merging…' : 'Merge it into my account'}
      </button>{' '}
      <button
        type="button"
        className="study-auth-inline"
        onClick={() => setShow(false)}
      >
        Not now
      </button>
    </p>
  )
}
