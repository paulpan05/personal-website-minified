import type { Metadata } from 'next'
import { mathCounts } from './registry'
import type { MathSection, MathUnit } from './types'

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

export function mathSectionMetadata(section: MathSection): Metadata {
  const title = `${section.title} · Math`
  return {
    title,
    description: section.tagline,
    robots: { index: false, follow: false },
    alternates: { canonical: `/${section.id}` },
    openGraph: { title, description: section.tagline, type: 'website' },
    twitter: { card: 'summary', title, description: section.tagline },
  }
}

export function mathUnitMetadata(
  section: MathSection,
  unit: MathUnit,
): Metadata {
  const title = `${unit.title} · ${section.title} · Math`
  const description = unit.entry.split('. ')[0] + '.'
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: `/${section.id}/${unit.id}` },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}
