import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { LiteratureModulePage } from '@/components/Literature/LiteratureApp'
import { loadLiteratureModule, sectionOfModule } from '@/lib/literature/content'
import {
  literatureModuleNav,
  literatureModulePractice,
} from '@/lib/literature/view'
import { assertLiteratureHost } from '@/lib/study/host-guard'
import { literatureHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; unit: string }>
}): Promise<Metadata> {
  const { unit } = await params
  const m = await loadLiteratureModule(unit)
  return {
    title: m ? `${m.code} · ${m.title} · Literature` : 'Literature',
    description: m?.entry.invitation,
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ section: string; unit: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  await assertLiteratureHost()
  const { section, unit } = await params
  const m = await loadLiteratureModule(unit)
  if (!m || sectionOfModule(m)?.slug !== section) notFound()
  const tab = (await searchParams).tab
  return (
    <LiteratureModulePage
      module={m}
      nav={literatureModuleNav(m)}
      {...literatureModulePractice(m)}
      homeHref={literatureHomeHref((await headers()).get('host') ?? '')}
      initialTab={typeof tab === 'string' ? tab : undefined}
    />
  )
}
