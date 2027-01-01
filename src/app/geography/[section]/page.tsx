import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { GeographySectionPage } from '@/components/Geography/GeographyApp'
import { geographySection } from '@/lib/geography/content'
import { assertGeographyHost } from '@/lib/study/host-guard'
import { geographyHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const section = geographySection((await params).section)
  return {
    title: section ? `${section.title} · Geography` : 'Geography',
    description: section?.summary,
    robots: { index: false, follow: false },
  }
}

export default async function Page({ params }: Params) {
  await assertGeographyHost()
  const section = geographySection((await params).section)
  if (!section) notFound()
  return (
    <GeographySectionPage
      section={section}
      homeHref={geographyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
