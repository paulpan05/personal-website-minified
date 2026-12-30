import type { Metadata } from 'next'
import { WritingNotFound } from '@/components/Writing/WritingApp'
import { writingNotFoundMetadata } from '@/lib/writing/metadata'

export const metadata: Metadata = writingNotFoundMetadata('localhost')

/** Preview-host Writing article 404: series suggestions. */
export default function NotFound() {
  return <WritingNotFound host="localhost" />
}
