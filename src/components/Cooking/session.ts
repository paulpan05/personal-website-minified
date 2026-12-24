'use client'

import { useEffect, useState } from 'react'

export interface RecipeSession {
  signedIn: boolean
  isOwner: boolean
  available: boolean
}

/** Owner/session probe (/api/recipes/session). Null while loading;
 * a failed probe reads as signed-out + unavailable, never owner. */
export function useRecipeSession(): RecipeSession | null {
  const [session, setSession] = useState<RecipeSession | null>(null)
  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const res = await fetch('/api/recipes/session')
        const body = (await res.json().catch(() => null)) as
          | Partial<RecipeSession>
          | null
        if (cancelled) return
        setSession({
          signedIn: Boolean(body?.signedIn),
          isOwner: Boolean(body?.isOwner),
          available: res.ok && body?.available !== false,
        })
      } catch {
        if (!cancelled) {
          setSession({ signedIn: false, isOwner: false, available: false })
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])
  return session
}
