import type { LitModule } from './types'
import { LECTURE_MANIFEST } from './lecture-manifest'

/**
 * Literature slide lectures: short + deep narrated tiers per module,
 * private R2 bucket `study-lectures` under
 * `literature-v1/<slug>/{short,deep}.{mp4,vtt}` and
 * `{short,deep}-transcript.md`, served via
 * /api/literature-lecture/[unit]/[file] with a signed expiring
 * media token (scope `literature:<slug>`), literature hosts only.
 * Manifest entries are measured at render time; the source
 * fingerprint gates derivative freshness (source edit invalidates
 * slides/transcript/audio until re-rendered).
 */
export type LitLectureTier = 'short' | 'deep'
export type LitLectureFile =
  | 'short.mp4' | 'deep.mp4' | 'short.vtt' | 'deep.vtt'
  | 'short-transcript.md' | 'deep-transcript.md'

export interface LitLectureTierEntry {
  durationSec: number; bytes: number; slides: number; words: number
  chapters: { title: string; startSec: number }[]
}
export interface LitLectureEntry {
  slug: string; code: string; sourceHash: string
  short: LitLectureTierEntry; deep: LitLectureTierEntry
}

export { LECTURE_MANIFEST }

export function literatureLectureFor(slug: string): LitLectureEntry | undefined {
  return LECTURE_MANIFEST.find((e) => e.slug === slug)
}

export function formatLectureTimestamp(sec: number): string {
  const total = Math.max(0, Math.round(sec))
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

/** Bump when the lecture generator changes slide order/structure. */
export const LECTURE_GENERATOR_TOKEN = 'literature-v1-entry-context-close-form-readings-limits'

export function lectureSourceFingerprint(m: LitModule): string {
  const canonical = JSON.stringify([
    LECTURE_GENERATOR_TOKEN, m.code, m.title, m.question,
    m.entry, m.primary, m.sections, m.diagram, m.sources,
  ])
  const hash = (seed: number) => {
    let h1 = 0xdeadbeef ^ seed
    let h2 = 0x41c6ce57 ^ seed
    for (let i = 0; i < canonical.length; i++) {
      const ch = canonical.charCodeAt(i)
      h1 = Math.imul(h1 ^ ch, 2654435761)
      h2 = Math.imul(h2 ^ ch, 1597334677)
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')
  }
  return hash(0) + hash(1)
}

const FILES: LitLectureFile[] = [
  'short.mp4', 'deep.mp4', 'short.vtt', 'deep.vtt',
  'short-transcript.md', 'deep-transcript.md',
]

export function parseLiteratureLectureKey(
  unit: string, file: string,
): { key: string; slug: string; file: LitLectureFile; contentType: string } | null {
  if (!FILES.includes(file as LitLectureFile)) return null
  if (!literatureLectureFor(unit)) return null
  const f = file as LitLectureFile
  const contentType = f.endsWith('.mp4')
    ? 'video/mp4'
    : f.endsWith('.vtt')
      ? 'text/vtt; charset=utf-8'
      : 'text/markdown; charset=utf-8'
  return { key: `literature-v1/${unit}/${f}`, slug: unit, file: f, contentType }
}

export function literatureLectureFileUrl(slug: string, file: LitLectureFile): string {
  return `/api/literature-lecture/${slug}/${file}`
}
