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

export default async function NotFound() {
  const host = (await headers()).get('host') ?? ''
  return <SurfaceNotFound host={host} />
}
