import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { FaithTechGlossary } from '@/components/FaithTech/FaithTechApp'
import { FAITHTECH_GLOSSARY } from '@/lib/faithtech/content'
import { assertFaithTechHost } from '@/lib/study/host-guard'
import { faithtechHomeHref } from '@/lib/study/hosts'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Glossary · Faith Tech', robots: { index: false, follow: false } }
export default async function Page() {
  await assertFaithTechHost()
  return <FaithTechGlossary homeHref={faithtechHomeHref((await headers()).get('host') ?? '')} terms={FAITHTECH_GLOSSARY} />
}
