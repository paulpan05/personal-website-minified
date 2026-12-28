import { COMPOUNDING_LESSON } from './content'
import {
  ALLOCATION_LESSON,
  ASSET_CLASSES_LESSON,
  BONDS_LESSON,
  EFFICIENT_MARKETS_LESSON,
  INDEX_FUNDS_LESSON,
  INFLATION_REAL_RETURNS_LESSON,
  RISK_DIVERSIFICATION_LESSON,
} from './finance'
import {
  ARISTOTLE_LESSON,
  DESCARTES_LESSON,
  HUME_INDUCTION_LESSON,
  HUME_IS_OUGHT_LESSON,
  KANT_LESSON,
  MILL_LESSON,
  PLATO_LESSON,
  RAWLS_LESSON,
} from './philosophy'
import {
  ANCHORING_LESSON,
  AVAILABILITY_LESSON,
  CONFIRMATION_LESSON,
  FRAMING_LESSON,
  OVERCONFIDENCE_LESSON,
  PRIMING_REPLICATION_LESSON,
  REGRESSION_LESSON,
  REPRESENTATIVENESS_LESSON,
} from './psychology'
import {
  ATLANTIC_REVOLUTIONS_LESSON,
  COLD_WAR_LESSON,
  DECOLONIZATION_LESSON,
  GERM_THEORY_LESSON,
  INDUSTRIAL_REVOLUTION_LESSON,
  PRINTING_PRESS_LESSON,
  SCIENTIFIC_REVOLUTION_LESSON,
  WORLD_WARS_LESSON,
} from './history'
import {
  CENTRAL_DOGMA_LESSON,
  CLIMATE_LESSON,
  EVOLUTION_LESSON,
  EXPERIMENTS_LESSON,
  MEASUREMENT_LESSON,
  PLATE_TECTONICS_LESSON,
  QUANTUM_LESSON,
  RELATIVITY_LESSON,
} from './science'
import {
  BITS_ENCODING_LESSON,
  ENTROPY_LESSON,
  ERROR_CORRECTION_LESSON,
  IP_ROUTING_LESSON,
  PACKET_SWITCHING_LESSON,
  PUBLIC_KEY_LESSON,
  TCP_LESSON,
  UNIVERSAL_MACHINE_LESSON,
} from './computing'
import type { VisualLesson, VisualTrack } from './types'

/**
 * Etch track registry (expansion structure, Dec 25, 2026).
 *
 * Adding a track is pure content: author lessons (typed data,
 * per-card citations, coverage-derived quiz), append one entry
 * here, register any new sources in src/lib/study/sources.ts —
 * home, track index (/<track>), lesson routes
 * (/<track>/<lesson>), citation groups, the 100%-card clipping
 * gate, and the daily-quiz pool all derive from this registry.
 * No platform-logic edits. Lesson ids must be unique across
 * tracks (progress keys); validateTracks enforces it.
 *
 * Planned tracks (owner, Dec 25, 2026: "we will build those
 * eventually anyway"): Philosophy, Psychology, History, and
 * Science all added Dec 25, 2026. Future tracks are
 * deliberately NOT registered until their lessons exist —
 * an empty track would render a dead index page, and
 * validateTracks rejects empty tracks.
 */
export const BIG_IDEAS_TRACKS: VisualTrack[] = [
  {
    id: 'finance',
    title: 'Finance',
    summary:
      'How money grows, what can hurt it, and how portfolios are assembled — hypothetical illustrations, not financial advice.',
    lessons: [
      COMPOUNDING_LESSON,
      ASSET_CLASSES_LESSON,
      RISK_DIVERSIFICATION_LESSON,
      INFLATION_REAL_RETURNS_LESSON,
      INDEX_FUNDS_LESSON,
      EFFICIENT_MARKETS_LESSON,
      BONDS_LESSON,
      ALLOCATION_LESSON,
    ],
  },
  {
    id: 'philosophy',
    title: 'Philosophy',
    summary:
      'Core arguments visually — Plato to Rawls, each with its honest limits.',
    lessons: [
      PLATO_LESSON,
      ARISTOTLE_LESSON,
      DESCARTES_LESSON,
      HUME_INDUCTION_LESSON,
      HUME_IS_OUGHT_LESSON,
      KANT_LESSON,
      MILL_LESSON,
      RAWLS_LESSON,
    ],
  },
  {
    id: 'psychology',
    title: 'Psychology',
    summary:
      'Judgment and bias through the actual experiments — with each effect’s replication status stated, robust or fragile.',
    lessons: [
      ANCHORING_LESSON,
      AVAILABILITY_LESSON,
      REPRESENTATIVENESS_LESSON,
      CONFIRMATION_LESSON,
      FRAMING_LESSON,
      OVERCONFIDENCE_LESSON,
      REGRESSION_LESSON,
      PRIMING_REPLICATION_LESSON,
    ],
  },
  {
    id: 'history',
    title: 'History',
    summary:
      'Turning points with causal structure, 1440s–1991 — settled facts, majority views, and contested causation labeled as such.',
    lessons: [
      PRINTING_PRESS_LESSON,
      SCIENTIFIC_REVOLUTION_LESSON,
      ATLANTIC_REVOLUTIONS_LESSON,
      INDUSTRIAL_REVOLUTION_LESSON,
      GERM_THEORY_LESSON,
      WORLD_WARS_LESSON,
      DECOLONIZATION_LESSON,
      COLD_WAR_LESSON,
    ],
  },
  {
    id: 'science',
    title: 'Science',
    summary:
      'How we know: measurement and experiments first, then settled cores with honest frontiers — evolution to climate attribution.',
    lessons: [
      MEASUREMENT_LESSON,
      EXPERIMENTS_LESSON,
      EVOLUTION_LESSON,
      CENTRAL_DOGMA_LESSON,
      PLATE_TECTONICS_LESSON,
      RELATIVITY_LESSON,
      QUANTUM_LESSON,
      CLIMATE_LESSON,
    ],
  },
  {
    id: 'internet-computing',
    title: 'Internet & Computing',
    summary:
      'How bits, programs, packets, and keys actually work — representation to trust, from the RFCs and primary papers.',
    lessons: [
      BITS_ENCODING_LESSON,
      UNIVERSAL_MACHINE_LESSON,
      ENTROPY_LESSON,
      ERROR_CORRECTION_LESSON,
      PACKET_SWITCHING_LESSON,
      IP_ROUTING_LESSON,
      TCP_LESSON,
      PUBLIC_KEY_LESSON,
    ],
  },
]

/** Every lesson across every track, in registry order. Derived. */
export const BIG_IDEAS_LESSONS: VisualLesson[] = BIG_IDEAS_TRACKS.flatMap(
  (track) => track.lessons,
)

export function findTrack(trackId: string): VisualTrack | undefined {
  return BIG_IDEAS_TRACKS.find((track) => track.id === trackId)
}

export function findLesson(
  trackId: string,
  lessonId: string,
): VisualLesson | undefined {
  return findTrack(trackId)?.lessons.find((lesson) => lesson.id === lessonId)
}

/** Canonical lesson route: /<track>/<lesson>. */
export function lessonPath(lesson: VisualLesson): string {
  return `/${lesson.trackId}/${lesson.id}`
}
