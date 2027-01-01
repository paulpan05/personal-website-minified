import type { Metadata } from 'next'
import { mathCounts } from './registry'
import { firstSentence, plainMathText } from './render-math'
import type { MathSectionSummary, MathUnitSummary } from './types'

/** Math page metadata: public but noindex (surface convention). */
export function mathHubMetadata(): Metadata {
  const counts = mathCounts()
  const description = `University mathematics: ${counts.sections} sections, ${counts.units} units with plans, flashcards, quiz, and practice from vetted textbooks.`
  return {
    title: 'Math',
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: '/' },
    openGraph: { title: 'Math', description, type: 'website', url: '/' },
    twitter: { card: 'summary', title: 'Math', description },
  }
}

export function mathSectionMetadata(section: MathSectionSummary): Metadata {
  // Metadata cannot typeset: flatten any TeX instead of leaking it.
  const title = `${plainMathText(section.title)} · Math`
  const description = plainMathText(section.tagline)
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: `/${section.id}` },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}

export function mathUnitMetadata(
  section: MathSectionSummary,
  unit: MathUnitSummary,
): Metadata {
  const title = `${plainMathText(unit.title)} · ${plainMathText(section.title)} · Math`
  const description = plainMathText(firstSentence(unit.entry))
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: `/${section.id}/${unit.id}` },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}
