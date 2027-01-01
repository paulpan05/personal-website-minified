import type { ContentPin } from '../content-store'
import type { FaithTechSection, FaithTechSource, FaithTechUnit, UnitSummary } from './types'
// Require-cast, not a JSON import: a typed JSON import makes tsc
// infer a literal type for the whole bundle (OOM under load).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const meta = require('./meta-data.json') as {
  sections: FaithTechSection[]; sources: FaithTechSource[]
  summaries: UnitSummary[]
  glossary: { term: string; def: string; unitId: string }[]
  pin: ContentPin
}

/**
 * Faith Tech metadata registry: sections, sources, unit summaries,
 * glossary — converted from workspace content/s*.json by
 * scripts/generate-faithtech-content.mjs (re-run before merge so
 * audit fixes land; never hand-copy). Full unit content loads
 * server-side per section (unit-data.ts): importing the whole
 * 196-unit corpus here duplicated it across the SSR and server
 * chunks of the single Worker bundle (3.85 MB x2, Dec 31, 2026
 * bundle dedupe). All counts derived, never hardcoded.
 */
export const FAITHTECH_SECTIONS = meta.sections
export const FAITHTECH_SOURCES = meta.sources
export const FAITHTECH_SUMMARIES = meta.summaries
export const FAITHTECH_GLOSSARY = meta.glossary
/** Content pin for public/faithtech-content/ (see content-store.ts). */
export const FAITHTECH_CONTENT_PIN: ContentPin = meta.pin

export const unitSummary = (u: FaithTechUnit): UnitSummary => ({
  id: u.id, slug: u.slug, title: u.title, question: u.question, minutes: u.minutes,
  accelerated: u.accelerated, section: u.section, sectionSlug: u.sectionSlug,
  sectionTitle: u.sectionTitle, cards: u.cards.length, quiz: u.quiz.length,
})
export const faithtechSection = (slug: string) => FAITHTECH_SECTIONS.find((s) => s.slug === slug)
export const faithtechUnitSummary = (sectionSlug: string, slug: string) =>
  FAITHTECH_SUMMARIES.find((u) => u.sectionSlug === sectionSlug && u.slug === slug)
export const unitHref = (u: { sectionSlug: string; slug: string }) => `/faithtech/${u.sectionSlug}/${u.slug}`
export const sectionHref = (s: { slug: string }) => `/faithtech/${s.slug}`

/** Role paths are views over sections, not duplicate content. */
export const ROLE_PATHS: { id: string; label: string; blurb: string; sections: number[] }[] = [
  { id: 'builder', label: 'Bible-software builder', blurb: 'Building Scripture software that serves readers well.', sections: [3, 8, 9, 10] },
  { id: 'media', label: 'Church-media volunteer', blurb: 'Media, worship technology, and digital formation.', sections: [5, 7, 2] },
  { id: 'missions', label: 'Missions technologist', blurb: 'Technology for mission, with field-safety framing.', sections: [6, 8, 7] },
  { id: 'leader', label: 'Ministry leader / governor', blurb: 'Theology, AI ethics, and tentmaking economics for decisions.', sections: [1, 2, 4, 9] },
]
export const rolePathUnits = (sections: number[]) =>
  FAITHTECH_SUMMARIES.filter((u) => sections.includes(u.section))
