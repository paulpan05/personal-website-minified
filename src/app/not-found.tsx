import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'That page does not exist.',
  // No robots: Next injects its own noindex on 404s.
  alternates: { canonical: null },
  openGraph: {
    title: 'Page not found',
    description: 'That page does not exist.',
    type: 'website',
  },
  twitter: { card: 'summary', title: 'Page not found' },
}

/**
 * Static root 404 for unmatched URLs. Writing article 404s are
 * handled by the segment not-found files ([topic] on writing
 * hosts, writing/[slug] on previews), which render the series
 * suggestions; a dynamic root not-found rendered an empty body
 * in Next 16.5.3 production builds.
 */
export default function NotFound() {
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
