'use client'

import { useEffect, useState } from 'react'
import { fetchVideoMetadata, type VideoMetadata } from '@/lib/study/lectures'

/**
 * Aggregated video metadata from GET /api/video-metadata.
 * Returns null while loading; resolves to (possibly empty)
 * metadata thereafter — absence renders the empty state.
 * The underlying fetch is cached module-wide (lectures.ts), so
 * every component on the page shares one request.
 */
export function useVideoMetadata(): VideoMetadata | null {
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null)
  useEffect(() => {
    let cancelled = false
    fetchVideoMetadata().then((value) => {
      if (!cancelled) setMetadata(value)
    })
    return () => {
      cancelled = true
    }
  }, [])
  return metadata
}
