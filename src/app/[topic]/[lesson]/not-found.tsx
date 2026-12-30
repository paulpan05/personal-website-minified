import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { writingNotFoundMetadata } from '@/lib/writing/metadata'
import Link from 'next/link'
import { WritingNotFound } from '@/components/Writing/WritingApp'
import { isWritingHost } from '@/lib/study/hosts'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) return writingNotFoundMetadata(host)
  return {
    title: 'Page not found',
    description: 'That page does not exist.',
    alternates: { canonical: null },
  }
}

/**
 * Single-segment 404: Writing suggestions on writing hosts
 * (unknown article slug), plain page elsewhere (unknown Etch
 * track / main-host slug).
 */
export default async function NotFound() {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) return <WritingNotFound host={host} />
  return (
    <main className="writing-page">
      <header className="writing-header">
        <p className="writing-eyebrow">404</p>
        <h1>Page not found</h1>
        <p>That page does not exist. It may have been renamed, or the link may be mistyped.</p>
      </header>
      <p className="writing-back">
        <Link href="/">← Home</Link>
      </p>
    </main>
  )
}
