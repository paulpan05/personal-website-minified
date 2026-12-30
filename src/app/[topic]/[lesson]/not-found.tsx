import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { writingNotFoundMetadata } from '@/lib/writing/metadata'
import { WritingNotFound } from '@/components/Writing/WritingApp'
import {
  SurfaceNotFound,
  surfaceNotFoundMetadata,
} from '@/components/NotFound/SurfaceNotFound'
import { isWritingHost } from '@/lib/study/hosts'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) return writingNotFoundMetadata(host)
  return surfaceNotFoundMetadata(host)
}

/**
 * Segment 404: Writing suggestions on writing hosts (unknown
 * article slug), surface-aware plain page elsewhere (unknown
 * Etch track/lesson, cooking/main-host slug).
 */
export default async function NotFound() {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) return <WritingNotFound host={host} />
  return <SurfaceNotFound host={host} />
}
