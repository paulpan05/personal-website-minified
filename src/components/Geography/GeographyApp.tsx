import Link from 'next/link'
import MapFigure from './MapFigure'
import GeographyLecturePlayer from './LecturePlayer'
import { SharedLecturePlaceholder } from '@/components/shared/LecturePlayer'
import { PlanList, UnitShell } from './GeographyProgress'
import {
  GEOGRAPHY_SECTIONS,
  GEOGRAPHY_UNIT_SUMMARIES,
  geographyCounts,
  geographySectionHref,
  geographyUnitSummaryById,
  geographyUnitHref,
} from '@/lib/geography/content'
import { geographyLectureFor } from '@/lib/geography/lecture'
import type {
  GeographyMapData,
  GeographySectionMeta,
  GeographyUnit,
  GeographyUnitSummary,
} from '@/lib/geography/types'

/**
 * Geography surface: college geography in Study form (unit tab
 * shell Learn / Cards / Quiz / Practice in GeographyProgress,
 * lecture + maps inside Learn). Hub at the
 * geography.* root (preview /geography on dev hosts); sections
 * and units under /geography/<section>/<unit> on every serving
 * host, mirroring apologetics unit routing so the static segment
 * never collides with Etch's /<topic>/<lesson> dynamic route.
 * Counts and plans derive from the metadata registry
 * (content.ts); full units + map data load server-side per
 * section (unit-data.ts) and arrive as props.
 */

export function GeographyHub({ homeHref }: { homeHref: string }) {
  const counts = geographyCounts()
  return (
    <main className="geo-page">
      <header className="geo-header">
        <p className="geo-eyebrow">Physical · human · regional · techniques</p>
        <h1>Geography</h1>
        <p>
          College geography for self-learners: how places, landscapes,
          peoples, and spatial systems work, and how geographers
          evidence claims about them with maps and data. Every unit
          opens in plain English, then goes to the study layer —
          concepts, worked regional cases, maps built from
          license-clean data, flashcards, quiz, and practice.
        </p>
        <p className="geo-meta">
          {counts.sections} sections · {counts.units} units (
          {counts.acceleratedUnits} accelerated) · {counts.cards} cards ·{' '}
          {counts.quiz} quiz items · {counts.maps} maps · Normal plan
          about {counts.hoursNormal} hours, Accelerated about{' '}
          {counts.hoursAccelerated} hours
        </p>
      </header>

      <PlanList
        units={GEOGRAPHY_UNIT_SUMMARIES.map((unit) => ({
          id: unit.id,
          title: unit.title,
          sectionTitle:
            GEOGRAPHY_SECTIONS.find((s) => s.slug === unit.section)?.title ??
            unit.section,
          href: geographyUnitHref(unit),
          accelerated: unit.accelerated,
          hoursNormal: unit.hoursNormal,
          hoursAccelerated: unit.hoursAccelerated,
        }))}
      />

      <section aria-label="Sections" className="geo-card" id="sections">
        <h2>Sections</h2>
        {[...new Set(GEOGRAPHY_SECTIONS.map((s) => s.block ?? 'Sections'))].map(
          (block) => (
            <div key={block}>
              <h3>{block}</h3>
              <div className="geo-section-grid">
                {GEOGRAPHY_SECTIONS.filter(
                  (s) => (s.block ?? 'Sections') === block,
                ).map((section) => {
            const sectionCounts = geographyCounts(section.units)
            return (
              <article key={section.slug} className="geo-section-card">
                <h3>
                  <Link href={geographySectionHref(section)}>
                    {section.title}
                  </Link>
                </h3>
                {section.summary && <p>{section.summary}</p>}
                <p className="geo-meta">
                  {sectionCounts.units} units · {sectionCounts.cards} cards
                  · {sectionCounts.quiz} quiz · about{' '}
                  {sectionCounts.hoursNormal} hours
                </p>
              </article>
                )
                })}
              </div>
            </div>
          ),
        )}
      </section>

      <section aria-label="How maps work here" className="geo-card">
        <h2>How maps work here</h2>
        <p>
          Maps are evidence, not decoration. Every figure states its
          dataset, license, attribution, projection, normalization,
          and class breaks. Basemaps are static SVG from Natural
          Earth 1:110m (public domain) — no paid tiles, no keys.
          That basemap draws boundaries as they are administered on
          the ground; we present it following United Nations
          cartographic presentation as the reference. Where a
          place&apos;s status is contested, its polygon gets a dashed
          outline and hatching, and the Kashmir, Crimea, and Donbas
          claim lines are drawn dashed and schematic — a guide to
          where claims run, not a surveyed border. Antarctic
          territorial sectors are not drawn. Competing positions are
          attributed to who holds them in the text, and how a
          boundary is drawn here is not an opinion on its legal
          status.
        </p>
        <p>
          Shading, flow arcs, and proportional symbols appear only
          where a figure&apos;s data actually joins to places on the
          basemap. A country left unshaded means there is no joined
          value for it in that figure — not a value of zero. Place
          names use the English exonym with the local endonym at
          first use in regional units.
        </p>
        <p className="geo-meta">
          <Link href={`${homeHref === '/' ? '' : homeHref}#sections`}>
            Browse sections
          </Link>{' '}
          · <Link href="/privacy">Privacy</Link>
        </p>
      </section>
    </main>
  )
}

export function GeographySectionPage({
  section,
  homeHref,
}: {
  section: GeographySectionMeta
  homeHref: string
}) {
  const counts = geographyCounts(section.units)
  return (
    <main className="geo-page">
      <nav aria-label="Breadcrumb" className="geo-breadcrumb">
        <Link href={homeHref}>Geography hub</Link> <span aria-hidden="true">›</span>{' '}
        <span aria-current="page">{section.title}</span>
      </nav>
      <header className="geo-header">
        <p className="geo-eyebrow">Section</p>
        <h1>{section.title}</h1>
        {section.summary && <p>{section.summary}</p>}
        <p className="geo-meta">
          {counts.units} units ({counts.acceleratedUnits} accelerated) ·{' '}
          {counts.cards} cards · {counts.quiz} quiz items · about{' '}
          {counts.hoursNormal} hours Normal
        </p>
      </header>
      <ol className="geo-unit-list">
        {section.units.map((unit) => (
          <li key={unit.id} className="geo-card">
            <h2>
              <Link href={geographyUnitHref(unit)}>{unit.title}</Link>
            </h2>
            <p>{unit.entryLead}.</p>
            <p className="geo-meta">
              {unit.accelerated ? 'Accelerated · ' : ''}
              {unit.hoursNormal} h Normal · {unit.cards} cards ·{' '}
              {unit.quiz} quiz · {unit.maps} maps
            </p>
          </li>
        ))}
      </ol>
      <p className="geo-actions">
        <Link className="sf-pill" href={homeHref}>
          Back to Geography hub
        </Link>
      </p>
    </main>
  )
}

function SourceRefs({ refs, unit }: { refs?: string[]; unit: GeographyUnit }) {
  if (!refs || refs.length === 0) return null
  const labels = refs
    .map((id) => unit.sources.find((s) => s.id === id)?.id ?? id)
    .join(', ')
  return <p className="geo-meta">Sources: {labels}</p>
}

export function GeographyUnitPage({
  unit,
  section,
  mapData,
  homeHref,
}: {
  unit: GeographyUnit
  section: GeographySectionMeta
  mapData: GeographyMapData
  homeHref: string
}) {
  const lecture = geographyLectureFor(unit.id)
  const prereqs = unit.prerequisites
    .map((id) => geographyUnitSummaryById(id))
    .filter((u): u is GeographyUnitSummary => Boolean(u))
  const next = unit.next
    .map((id) => geographyUnitSummaryById(id))
    .filter((u): u is GeographyUnitSummary => Boolean(u))
  const sectionIndex = section.units.findIndex((u) => u.id === unit.id)
  const prevInSection = section.units[sectionIndex - 1]
  const nextInSection = section.units[sectionIndex + 1]
  return (
    <main className="geo-page">
      <nav aria-label="Breadcrumb" className="geo-breadcrumb">
        <Link href={homeHref}>Geography hub</Link> <span aria-hidden="true">›</span>{' '}
        <Link href={geographySectionHref(section)}>{section.title}</Link>{' '}
        <span aria-hidden="true">›</span>{' '}
        <span aria-current="page">{unit.title}</span>
      </nav>
      <header className="geo-header">
        <p className="geo-eyebrow">{section.title}</p>
        <h1>{unit.title}</h1>
        <p className="geo-meta">
          {unit.accelerated ? 'In the Accelerated plan · ' : ''}
          {unit.hoursNormal} h Normal
          {unit.accelerated ? ` · ${unit.hoursAccelerated} h Accelerated` : ''}
        </p>
      </header>

      <UnitShell
        unitId={unit.id}
        cards={unit.cards}
        quiz={unit.quiz}
        practice={unit.practice}
      >
      <section aria-label="The short version" className="geo-card geo-entry">
        <h2>The short version</h2>
        {unit.entry.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </section>

      {lecture ? (
        <GeographyLecturePlayer lecture={lecture} title={unit.title} />
      ) : (
        <SharedLecturePlaceholder sectionClassName="geo-card" />
      )}

      {unit.maps.map((map) => (
        <MapFigure key={map.id} map={map} mapData={mapData} />
      ))}

      <section aria-label="Study" className="geo-card">
        <h2>Study</h2>
        {unit.study.map((part, i) => (
          <article key={i}>
            <h3>{part.heading}</h3>
            {part.body.split('\n\n').map((para, j) => (
              <p key={j}>{para}</p>
            ))}
            <SourceRefs refs={part.sourceRefs} unit={unit} />
            {part.synthesis && (
              <p className="geo-meta">Synthesis: {part.synthesis}</p>
            )}
          </article>
        ))}
      </section>

      {unit.concepts.length > 0 && (
        <section aria-label="Concepts" className="geo-card">
          <h2>Concepts</h2>
          <dl className="geo-concepts">
            {unit.concepts.map((concept) => (
              <div key={concept.term}>
                <dt>{concept.term}</dt>
                <dd>{concept.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {unit.code ? (
        <section aria-label="Code" className="geo-card">
          <h2>Code ({unit.code.language})</h2>
          <pre className="geo-code">
            <code>{unit.code.code}</code>
          </pre>
        </section>
      ) : unit.codeReason ? (
        <p className="geo-meta">No code in this unit: {unit.codeReason}</p>
      ) : null}

      {unit.sources.length > 0 && (
        <section aria-label="Sources" className="geo-card">
          <h2>Sources</h2>
          <ul className="geo-sources">
            {unit.sources.map((source) => (
              <li key={source.id}>
                {source.url ? (
                  <a href={source.url}>{source.citation}</a>
                ) : (
                  source.citation
                )}
                {source.locator ? ` — ${source.locator}` : ''}
                {source.vintage ? ` (${source.vintage})` : ''}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(prereqs.length > 0 || next.length > 0) && (
        <section aria-label="Prerequisites and next units" className="geo-card">
          {prereqs.length > 0 && (
            <>
              <h2>Prerequisites</h2>
              <ul>
                {prereqs.map((u) => (
                  <li key={u.id}>
                    <Link href={geographyUnitHref(u)}>{u.title}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          {next.length > 0 && (
            <>
              <h2>Next</h2>
              <ul>
                {next.map((u) => (
                  <li key={u.id}>
                    <Link href={geographyUnitHref(u)}>{u.title}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      </UnitShell>

      <nav aria-label="Unit navigation" className="geo-actions">
        <Link className="sf-pill" href={homeHref}>
          Geography hub
        </Link>
        <Link
          className="sf-pill"
          href={geographySectionHref(section)}
        >
          {section.title}
        </Link>
        {prevInSection && (
          <Link
            className="sf-pill"
            href={geographyUnitHref(prevInSection)}
          >
            ← {prevInSection.title}
          </Link>
        )}
        {nextInSection && (
          <Link className="sf-pill sf-pill-primary" href={geographyUnitHref(nextInSection)}>
            {nextInSection.title} →
          </Link>
        )}
      </nav>
    </main>
  )
}
