import type { Metadata } from 'next'
import { headers } from 'next/headers'
import SystemDesignStudy from '@/components/SystemDesignStudy/SystemDesignStudy'
import { requireAccess } from '@/lib/system-design/access'
import { SITE_NAME } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `System Design Study — ${SITE_NAME}`,
  description: 'Private system design study plan.',
  robots: { index: false, follow: false },
}

export default async function SystemDesignPage() {
  const access = await requireAccess(await headers())
  if (!access.ok) {
    return (
      <main className="sd-page">
        <header className="sd-header">
          <h1>System Design Study</h1>
        </header>
        <p className="sd-notice">
          This is a private study tab. {access.error}. If you are the site
          owner, finish the Cloudflare Access setup in
          docs/system-design-study.md, then reload.
        </p>
      </main>
    )
  }
  return (
    <main className="sd-page">
      <header className="sd-header">
        <h1>System Design Study</h1>
        <p>
          Vetted-source curriculum with Normal and Accelerated plans. The
          System Design Primer is kept as a coverage checklist only.
        </p>
      </header>
      <SystemDesignStudy />
    </main>
  )
}
