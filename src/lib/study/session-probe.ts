'use client'

/**
 * One shared signed-in check per page load. Signed-out learners
 * must not trigger /api/state or /api/drafts requests: those 401
 * and fill the console with errors on every page. The auth
 * endpoint answers 200 with a null session instead. A failed or
 * rate-limited probe returns null (unknown) and callers fall
 * through to their normal request, so sync behavior is unchanged
 * whenever the probe cannot prove signed-out.
 */
let probe: Promise<boolean | null> | null = null

export function signedInProbe(): Promise<boolean | null> {
  probe ??= (async () => {
    try {
      const res = await fetch('/api/auth/get-session')
      if (!res.ok) return null
      const body = (await res.json().catch(() => null)) as {
        session?: unknown
        user?: unknown
      } | null
      return Boolean(body?.session && body?.user)
    } catch {
      return null
    }
  })()
  return probe
}
