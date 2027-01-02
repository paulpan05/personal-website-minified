import Link from 'next/link'
import {
  ART_UNIT_INDEX,
  artCounts,
  artSectionCounts,
  artSectionHref,
  artUnitHref,
  artUnitsInSection,
  loadAllArtUnits,
  loadArtSectionUnits,
} from '@/lib/art/content'
import { artFigureCounts } from '@/lib/art/figure-counts'
import type { ArtUnit } from '@/lib/art/types'
import { loadArtImageRecords } from '@/lib/art/image-data'
import type { ArtImageRecord } from '@/lib/art/images'
import {
  ART_MATERIALS_COSTS,
  ART_PATHS,
  ART_SECTIONS,
  artSectionByNumber,
  type ArtSectionDef,
} from '@/lib/art/sections'

/**
 * Art hub and section pages (server components). They import only
 * the metadata index — full unit bodies load per unit page — and
 * every count/hour shown is derived from that index at render.
 */

function hoursLabel(hours: number): string {
  return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} hours`
}

/**
 * Figure counts as actually rendered, derived from the full unit
 * bodies plus the hosted-image records through the same matching
 * and diagram classification the unit pages render with
 * (figure-counts.ts): drawn diagrams, study outlines (checklist
 * visuals, not counted as diagrams), hosted images, and text-only
 * image studies. Counting from the metadata index alone cannot
 * know which image visuals a record replaces or which diagram
 * specs are drawn, and previously disagreed with unit pages.
 */
function figureLabel(units: ArtUnit[], records: ArtImageRecord[]): string {
  const figures = artFigureCounts(units, records)
  return (
    `${figures.diagrams} original diagrams · ` +
    (figures.outlines > 0 ? `${figures.outlines} study outlines · ` : '') +
    `${figures.hosted} hosted images · ` +
    `${figures.textOnly} text-only image studies (no image shown)`
  )
}

/**
 * Rights basis of the hosted images, grouped from the records
 * themselves so the wording can never claim a licence the records
 * do not carry. Library of Congress "no known restrictions" is a
 * rights advisory, not a licence, and is worded as one.
 */
function rightsBasisLabel(records: ArtImageRecord[]): string {
  const groups = new Map<string, number>()
  for (const record of records) {
    const key = record.rights.program.startsWith('Library of Congress')
      ? 'loc-advisory'
      : record.rights.license
    groups.set(key, (groups.get(key) ?? 0) + 1)
  }
  const parts = [...groups.entries()].map(([key, n]) =>
    key === 'loc-advisory'
      ? `${n} Library of Congress images whose rights advisory ` +
        `says no known restrictions (an advisory, not a licence)`
      : `${n} under ${key}`,
  )
  return parts.join(' and ')
}

export async function ArtHub({ homeHref }: { homeHref: string }) {
  const [records, allUnits] = await Promise.all([
    loadArtImageRecords(),
    loadAllArtUnits(),
  ])
  const counts = artCounts()
  const firstUnit = ART_UNIT_INDEX[0]
  return (
    <main className="art-page">
      <header className="art-hero">
        <p className="art-eyebrow">Visual art · college survey</p>
        <h1>Art</h1>
        <p className="art-lede">
          Learn to see, learn what has been made across the world and
          why, learn to make, and learn to judge and steward. Every
          unit opens in plain English, then goes deeper with cited
          sources, diagrams, hosted images with credit lines where
          rights allow and text-only studies where they do not,
          flashcards, quiz, and practice. Reading needs no account;
          signing in only saves and syncs progress.
        </p>
        <p className="art-meta">
          {counts.sections} sections · {counts.units} units ·{' '}
          {counts.cards} flashcards · {counts.quiz} quiz questions ·{' '}
          {figureLabel(allUnits, records)}
        </p>
        {firstUnit && (
          <p className="art-actions">
            <Link className="art-button" href={artUnitHref(firstUnit)}>
              Start here: {firstUnit.title}
            </Link>
          </p>
        )}
      </header>

      <section aria-labelledby="art-plans" className="art-card">
        <h2 id="art-plans">Two plans</h2>
        <div className="art-grid">
          <div>
            <h3>Normal</h3>
            <p>
              All {counts.units} units, about{' '}
              {hoursLabel(counts.normalHours)} including studio
              practice. The full survey, in section order or by path.
            </p>
          </div>
          <div>
            <h3>Accelerated</h3>
            <p>
              The {counts.acceleratedUnits} marked units, about{' '}
              {hoursLabel(counts.acceleratedHours)}. The load-bearing
              units of each section, for a faster first pass. The route
              is prerequisite-closed: every unit-level prerequisite of a
              marked unit is marked too; a section-level prerequisite
              means that section&rsquo;s marked units as background.
            </p>
          </div>
        </div>
        <p>
          Studio materials are the one learner-side cost: Minimal
          route {ART_MATERIALS_COSTS.minimal}; Standard route{' '}
          {ART_MATERIALS_COSTS.standard}. No unit requires a purchase
          to read, take the quiz, or attempt the practice in
          substitute form.
        </p>
      </section>

      <section aria-labelledby="art-paths" className="art-card" id="paths">
        <h2 id="art-paths">Four paths</h2>
        <div className="art-grid">
          {ART_PATHS.map((path) => {
            const units = ART_UNIT_INDEX.filter((u) =>
              path.sections.includes(u.section),
            )
            const pathCounts = artCounts(units)
            return (
              <div key={path.id}>
                <h3>{path.title}</h3>
                <p>{path.blurb}</p>
                <p className="art-meta">
                  {pathCounts.units} units · Normal{' '}
                  {hoursLabel(pathCounts.normalHours)} · Accelerated{' '}
                  {pathCounts.acceleratedUnits} units,{' '}
                  {hoursLabel(pathCounts.acceleratedHours)}
                </p>
                <ol className="art-path-sections">
                  {path.sections.map((n) => {
                    const section = artSectionByNumber(n)
                    return section ? (
                      <li key={n}>
                        <Link href={artSectionHref(n)}>
                          {n}. {section.title}
                        </Link>
                      </li>
                    ) : null
                  })}
                </ol>
              </div>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="art-sections">
        <h2 id="art-sections">Sections</h2>
        <div className="art-grid">
          {ART_SECTIONS.map((section) => {
            const sectionCounts = artSectionCounts(section.number)
            return (
              <article key={section.number} className="art-card">
                <p className="art-eyebrow">Section {section.number}</p>
                <h3>
                  <Link href={artSectionHref(section.number)}>
                    {section.title}
                  </Link>
                </h3>
                <p>{section.blurb}</p>
                <p className="art-meta">
                  {sectionCounts.units} units · Normal{' '}
                  {hoursLabel(sectionCounts.normalHours)} · Accelerated{' '}
                  {sectionCounts.acceleratedUnits} units,{' '}
                  {hoursLabel(sectionCounts.acceleratedHours)}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      <p className="art-meta">
        <Link href={homeHref}>Art home</Link> · Hosted images are
        shown only with a credit line and a recorded rights basis:{' '}
        {rightsBasisLabel(records)}. Works still in copyright are described
        and linked, never imitated.
      </p>
    </main>
  )
}

export async function ArtSectionPage({
  section,
  homeHref,
}: {
  section: ArtSectionDef
  homeHref: string
}) {
  const [records, fullUnits] = await Promise.all([
    loadArtImageRecords(),
    loadArtSectionUnits(section.number),
  ])
  const units = artUnitsInSection(section.number)
  const fullById = new Map(fullUnits.map((u) => [u.id, u]))
  const counts = artCounts(units)
  return (
    <main className="art-page">
      <p>
        <Link href={homeHref} className="art-back">
          ← Art
        </Link>
      </p>
      <header className="art-hero">
        <p className="art-eyebrow">Section {section.number}</p>
        <h1>{section.title}</h1>
        <p className="art-lede">{section.blurb}</p>
        <p className="art-meta">
          {counts.units} units · Normal {hoursLabel(counts.normalHours)}{' '}
          · Accelerated {counts.acceleratedUnits} units,{' '}
          {hoursLabel(counts.acceleratedHours)} · {counts.cards}{' '}
          flashcards · {counts.quiz} quiz questions ·{' '}
          {figureLabel(fullUnits, records)}
        </p>
      </header>
      <ol className="art-unit-list">
        {units.map((unit, i) => (
          <li key={unit.id} className="art-card">
            <p className="art-eyebrow">
              {section.number}.{i + 1}
              {unit.accelerated ? ' · Accelerated' : ''} ·{' '}
              {hoursLabel(unit.hours)}
            </p>
            <h2>
              <Link href={artUnitHref(unit)}>{unit.title}</Link>
            </h2>
            <p>{unit.outcome}</p>
            <p className="art-meta">
              {unit.cardCount} flashcards · {unit.quizCount} quiz ·{' '}
              {figureLabel(fullById.has(unit.id) ? [fullById.get(unit.id)!] : [], records)}
            </p>
          </li>
        ))}
      </ol>
    </main>
  )
}
