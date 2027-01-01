import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { PhysicsSectionPage } from '@/components/Physics/PhysicsPages'
import { physicsSection } from '@/lib/physics/registry'
import { physicsSectionHref } from '@/lib/physics/types'
import { assertPhysicsHost } from '@/lib/study/host-guard'
import { isPhysicsServingHost, physicsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionId } = await params
  const host = (await headers()).get('host') ?? ''
  const section = isPhysicsServingHost(host)
    ? physicsSection(sectionId)
    : undefined
  if (!section) {
    return { title: 'Not found · Physics', robots: { index: false, follow: false } }
  }
  const title = `${section.index}. ${section.title} · Physics`
  const description = `${section.units.length} physics units: ${section.units
    .slice(0, 3)
    .map((u) => u.title)
    .join('; ')}…`
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: physicsSectionHref(section.id) },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}

export default async function Page({ params }: Params) {
  await assertPhysicsHost()
  const { section: sectionId } = await params
  const host = (await headers()).get('host') ?? ''
  const section = physicsSection(sectionId)
  if (!section) notFound()
  return (
    <PhysicsSectionPage section={section} homeHref={physicsHomeHref(host)} />
  )
}

