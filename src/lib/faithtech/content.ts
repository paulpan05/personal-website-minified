import type { FaithTechSection, FaithTechSource, FaithTechUnit, UnitSummary } from './types'
// Require-cast, not a JSON import: a typed JSON import makes tsc
// infer a literal type for the whole 196-unit bundle (OOM under load).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const data = require('./content-data.json') as {
  sections: FaithTechSection[]; units: FaithTechUnit[]; sources: FaithTechSource[]
}

/**
 * Faith Tech content, converted from workspace content/s*.json by
 * scripts/generate-faithtech-content.mjs (re-run before merge so
 * audit fixes land; never hand-copy). Server-side only: pages pass
 * summaries/one unit to the client so the full bundle never ships
 * to the browser. All counts derived, never hardcoded.
 */
export const FAITHTECH_SECTIONS = data.sections
export const FAITHTECH_UNITS = data.units
export const FAITHTECH_SOURCES = data.sources

export const unitSummary = (u: FaithTechUnit): UnitSummary => ({
  id: u.id, slug: u.slug, title: u.title, question: u.question, minutes: u.minutes,
  accelerated: u.accelerated, section: u.section, sectionSlug: u.sectionSlug,
  sectionTitle: u.sectionTitle, cards: u.cards.length, quiz: u.quiz.length,
})
export const FAITHTECH_SUMMARIES = FAITHTECH_UNITS.map(unitSummary)
export const faithtechSection = (slug: string) => FAITHTECH_SECTIONS.find((s) => s.slug === slug)
export const faithtechUnit = (sectionSlug: string, slug: string) =>
  FAITHTECH_UNITS.find((u) => u.sectionSlug === sectionSlug && u.slug === slug)
export const faithtechUnitById = (id: string) => FAITHTECH_UNITS.find((u) => u.id === id)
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
export const FAITHTECH_GLOSSARY = (() => {
  const map = new Map<string, { term: string; def: string; unitId: string }>()
  for (const u of FAITHTECH_UNITS) for (const g of u.glossary)
    if (!map.has(g.term.toLowerCase())) map.set(g.term.toLowerCase(), { ...g, unitId: u.id })
  return [...map.values()].sort((a, b) => a.term.localeCompare(b.term))
})()
