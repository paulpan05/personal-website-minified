'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  fetchVideoMetadataResult,
  type VideoMetadata,
} from '@/lib/study/lectures'

export interface VideoMetadataState {
  /** Null while loading. */
  metadata: VideoMetadata | null
  /** Fetch failed — render an error + retry, not "generating" (F-30). */
  error: boolean
  retry: () => void
}

/**
 * Aggregated video metadata from GET /api/video-metadata, with an
 * explicit error state and retry. The underlying fetch is cached
 * module-wide (lectures.ts), so every component shares one request;
 * failures are not cached.
 */
export function useVideoMetadataState(): VideoMetadataState {
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let cancelled = false
    fetchVideoMetadataResult().then((result) => {
      if (cancelled) return
      setMetadata(result.metadata)
      setError(result.error)
    })
    return () => {
      cancelled = true
    }
  }, [attempt])
  const retry = useCallback(() => {
    setMetadata(null)
    setError(false)
    setAttempt((n) => n + 1)
  }, [])
  return { metadata, error, retry }
}

/** Metadata only (null while loading); prefer the state hook where
 * an error must be distinguishable from genuinely-missing media. */
export function useVideoMetadata(): VideoMetadata | null {
  return useVideoMetadataState().metadata
}
