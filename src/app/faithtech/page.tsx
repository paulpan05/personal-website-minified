import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { FaithTechHome } from '@/components/FaithTech/FaithTechApp'
import { FAITHTECH_SECTIONS, FAITHTECH_SUMMARIES, ROLE_PATHS, rolePathUnits } from '@/lib/faithtech/content'
import { FAITHTECH_PREVIEW_HOME_ROUTE, isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Faith Tech',
  description: 'Technology in service of the church: theology, Bible software, AI ethics, media, missions, discipleship, privacy, and tentmaking.',
  robots: { index: false, follow: false },
}

/** Preview home only; faithtech hosts serve home at `/`, other hosts 404. */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <FaithTechHome homeHref={FAITHTECH_PREVIEW_HOME_ROUTE} sections={FAITHTECH_SECTIONS} units={FAITHTECH_SUMMARIES}
    rolePaths={ROLE_PATHS.map((r) => ({ ...r, units: rolePathUnits(r.sections) }))} />
}
