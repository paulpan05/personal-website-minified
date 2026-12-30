import type { ReactNode } from 'react'
import Link from 'next/link'
import { AuthFlash, LocalMergePrompt } from '@/components/Study/AuthForms'

/**
 * Study page shell. Content is public on study hosts — no auth wall.
 * An account is only needed to save/sync progress (state, drafts,
 * history APIs fail closed signed-out; the UI falls back to
 * localStorage). The merge prompt appears when a signed-in browser
 * still holds signed-out progress.
 */
export default function StudyGate({
  title,
  intro,
  backHref,
  backLabel = 'Study',
  mergePrompt = true,
  children,
}: {
  title: string
  intro: ReactNode
  backHref?: string
  backLabel?: string
  /** Signed-out study-progress merge prompt; off on cooking pages. */
  mergePrompt?: boolean
  children: ReactNode
}) {
  const back = backHref ? (
    <Link className="study-back" href={backHref}>
      ← {backLabel}
    </Link>
  ) : null
  return (
    <main className="study-page" id="main-content" tabIndex={-1}>
      <header className="study-header">
        {back}
        <h1>{title}</h1>
        {intro}
      </header>
      <AuthFlash />
      {mergePrompt ? <LocalMergePrompt /> : null}
      <noscript>
        <p className="study-callout">
          JavaScript is off: reading and navigation links still work,
          but progress, quizzes, flashcards, and sign-in need
          JavaScript enabled.
        </p>
      </noscript>
      {children}
    </main>
  )
}
