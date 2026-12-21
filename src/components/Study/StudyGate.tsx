import type { ReactNode } from 'react'
import { headers } from 'next/headers'
import { requireAccess } from '@/lib/study/access'

/**
 * Server-side Access gate shared by /study pages. Without a valid
 * Access identity the page renders only a setup notice — no study
 * content or data (fail closed, same as the original study tab).
 */
export default async function StudyGate({
  title,
  intro,
  children,
}: {
  title: string
  intro: ReactNode
  children: ReactNode
}) {
  const access = await requireAccess(await headers())
  if (!access.ok) {
    return (
      <main className="study-page">
        <header className="study-header">
          <h1>{title}</h1>
        </header>
        <p className="study-notice">
          This is a private study tab. {access.error}. If you are the site
          owner, sign in through Cloudflare Access with the owner account,
          then reload this page. If you are already signed in, check that
          the Access policy for this site includes your email.
        </p>
      </main>
    )
  }
  return (
    <main className="study-page">
      <header className="study-header">
        <h1>{title}</h1>
        {intro}
      </header>
      {children}
    </main>
  )
}
