import type { Metadata } from 'next'
import { headers } from 'next/headers'
import {
  SurfaceNotFound,
  surfaceNotFoundMetadata,
} from '@/components/NotFound/SurfaceNotFound'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  return surfaceNotFoundMetadata(host)
}

/** Segment 404: surface-aware plain page (unknown physics
 * section/unit/item, or physics routes on a non-serving host). */
export default async function NotFound() {
  const host = (await headers()).get('host') ?? ''
  return <SurfaceNotFound host={host} />
}
