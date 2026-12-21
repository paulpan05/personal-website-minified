import type { StudySection } from '@/lib/study/types'
import type { LectureTier } from '@/lib/study/lecture-logic'

/**
 * Lecture manifest: which units have generated lectures in the private
 * R2 bucket `study-lectures` (keys `<section>/<unit-id>/<tier>.mp4`
 * plus `.vtt` captions and `-transcript.md`).
 *
 * Adding a unit after generation+upload = one entry here (durations in
 * seconds; chapters optional). Units without an entry render the
 * explicit empty state in the Learn view — never a placeholder player.
 * The generation pipeline's manifest.json is the source for durations
 * and chapters; keep this map in sync when uploading a batch.
 * See docs/system-design-study.md (Lecture hosting).
 */

export interface LectureChapter {
  atSec: number
  title: string
}

export interface LectureTierInfo {
  durationSec: number
  chapters?: LectureChapter[]
}

export type UnitLectures = Partial<Record<LectureTier, LectureTierInfo>>

export const LECTURES: Record<StudySection, Record<string, UnitLectures>> = {
  'system-design': {
    'ddia-tradeoffs': {
      short: {
        durationSec: 538,
        chapters: [
        { atSec: 0, title: "Why requirements come first" },
        { atSec: 47, title: "The order of design" },
        { atSec: 89, title: "Load parameters" },
        { atSec: 134, title: "Nonfunctional requirements" },
        { atSec: 178, title: "Performance vs scalability" },
        { atSec: 223, title: "Latency vs throughput" },
        { atSec: 266, title: "Latency percentiles" },
        { atSec: 309, title: "Fan-out makes the tail common" },
        { atSec: 353, title: "One budget, three claims" },
        { atSec: 399, title: "Throughput vs latency: batching" },
        { atSec: 445, title: "Pitfalls" },
        { atSec: 485, title: "Recap and next steps" },
        { atSec: 525, title: "Sources" },
        ],
      },
      deep: {
        durationSec: 948,
        chapters: [
        { atSec: 0, title: "Why requirements come first" },
        { atSec: 56, title: "The order of design" },
        { atSec: 97, title: "Load parameters" },
        { atSec: 149, title: "Designing for growth, honestly" },
        { atSec: 196, title: "Measurable requirements and SLOs" },
        { atSec: 248, title: "Faults vs failures" },
        { atSec: 298, title: "Where faults come from" },
        { atSec: 351, title: "Performance vs scalability" },
        { atSec: 399, title: "Latency, throughput, and queueing" },
        { atSec: 446, title: "Latency percentiles" },
        { atSec: 494, title: "Fan-out arithmetic, worked" },
        { atSec: 549, title: "Why latency varies" },
        { atSec: 600, title: "Taming the tail: hedged, tied, canary" },
        { atSec: 649, title: "Maintainability in three parts" },
        { atSec: 702, title: "One budget, three claims" },
        { atSec: 748, title: "Batching mechanics" },
        { atSec: 796, title: "Decision checklist" },
        { atSec: 844, title: "Pitfalls" },
        { atSec: 888, title: "Recap and next steps" },
        { atSec: 936, title: "Sources" },
        ],
      },
    },
  },
  dsa: {
    'complexity-amortized': {
      short: {
        durationSec: 535,
        chapters: [
        { atSec: 0, title: "Why bounds come first" },
        { atSec: 47, title: "Why we bound growth" },
        { atSec: 86, title: "Growth shapes" },
        { atSec: 126, title: "O, Ω, Θ" },
        { atSec: 169, title: "Notation is not the case" },
        { atSec: 211, title: "What n measures" },
        { atSec: 250, title: "Amortized is not average-case" },
        { atSec: 289, title: "The doubling array" },
        { atSec: 330, title: "The geometric series" },
        { atSec: 380, title: "Pitfalls" },
        { atSec: 420, title: "When amortized misleads" },
        { atSec: 463, title: "Recap and next steps" },
        { atSec: 502, title: "Sources" },
        ],
      },
      deep: {
        durationSec: 890,
        chapters: [
        { atSec: 0, title: "Why bounds come first" },
        { atSec: 45, title: "Why we bound growth" },
        { atSec: 85, title: "Growth shapes" },
        { atSec: 129, title: "The formal definitions" },
        { atSec: 182, title: "O, Ω, Θ in practice" },
        { atSec: 221, title: "Notation is not the case" },
        { atSec: 261, title: "What n measures" },
        { atSec: 301, title: "Constants and lower-order terms" },
        { atSec: 358, title: "Amortized is not average-case" },
        { atSec: 403, title: "The doubling array" },
        { atSec: 438, title: "Method 1: aggregate" },
        { atSec: 480, title: "Method 2: accounting" },
        { atSec: 525, title: "Method 3: potential" },
        { atSec: 593, title: "Three methods, one bound" },
        { atSec: 633, title: "Contraction and thrashing" },
        { atSec: 698, title: "When amortized misleads" },
        { atSec: 742, title: "Pitfalls" },
        { atSec: 784, title: "Decision checklist" },
        { atSec: 819, title: "Recap and next steps" },
        { atSec: 861, title: "Sources" },
        ],
      },
    },
  },
}

export function lecturesFor(
  section: StudySection,
  unitId: string,
): UnitLectures | null {
  const unit = LECTURES[section]?.[unitId]
  return unit && (unit.short || unit.deep) ? unit : null
}

/** Same-origin API URL for a lecture file (Access + JWT gated). */
export function lectureFileUrl(
  section: StudySection,
  unitId: string,
  file: string,
): string {
  return `/api/study/lecture/${section}/${unitId}/${file}`
}

/** 538 -> "8:58"; 3725 -> "1:02:05". */
export function formatLectureTime(totalSec: number): string {
  const sec = Math.max(0, Math.floor(totalSec))
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  const mm = h > 0 ? String(m).padStart(2, '0') : String(m)
  return `${h > 0 ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`
}
