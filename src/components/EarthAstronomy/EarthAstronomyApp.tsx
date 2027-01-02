import Link from 'next/link'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import {
  ACCELERATED_PLAN,
  ASTRONOMY_SECTIONS,
  EARTH_SECTIONS,
  NORMAL_PLAN,
  EARTH_ASTRONOMY_UNIT_META,
  SECTIONS,
  formatHours,
  halfTotals,
  loadSources,
  nextUnit,
  sectionTotals,
  sourceCite,
  summarize,
  unitMetaById,
  unitSectionId,
} from '@/lib/earth-astronomy/content'
import type {
  EarthAstronomySource,
  EarthAstronomyUnit,
  EarthAstronomyUnitMeta,
  SectionDef,
  SourceRef,
} from '@/lib/earth-astronomy/types'
import { DiagramFigure } from './DiagramFigure'
import { HubSearch, SectionUnitList, UnitInteractive } from './Interactive'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'
import { RichText } from './RichText'

/**
 * Earth/Astronomy server-rendered pages: hub (Earth + Astronomy
 * sections, Normal/Accelerated plans, search), section index, and
 * unit reading layer. `basePath` is '' on earth-astronomy hosts
 * (hub at `/`, sections at `/<section>`, units at
 * `/<section>/<slug>`) and '/earth-astronomy' on dev/preview hosts.
 * Counts and hours are derived from content, never hardcoded.
 */

function homeHref(basePath: string): string {
  return basePath || '/'
}

function CitationLine({
  refs,
  sources,
}: {
  refs: SourceRef[]
  sources: EarthAstronomySource[]
}) {
  if (refs.length === 0) return null
  return (
    <span className="ea-citation">
      {' '}
      [
      {refs
        .map((r) => `${sourceCite(sources, r.sourceId)} — ${r.locator}`)
        .join('; ')}
      ]
    </span>
  )
}

function SectionCard({
  section,
  basePath,
}: {
  section: SectionDef
  basePath: string
}) {
  const totals = sectionTotals(section)
  return (
    <article className="ea-card">
      <p className="ea-meta">
        {section.half === 'earth' ? 'Earth' : 'Astronomy'} {section.letter} ·{' '}
        {totals.units} units · {formatHours(totals.hours)}h
      </p>
      <h3>
        <Link href={`${basePath}/${section.id}`}>{section.title}</Link>
      </h3>
      <SectionUnitsDetails
        label={`Units in ${section.title}`}
        count={section.units.length}
      >
        <ul className="ea-unit-list">
          {section.units.map((u) => (
            <li key={u.id}>
              <Link href={`${basePath}/${section.id}/${u.slug}`}>
                {u.id} · {u.title}
              </Link>{' '}
              <span className="ea-meta">
                {formatHours(u.hours)}h{u.accelerated ? ' · accelerated' : ''}
              </span>
            </li>
          ))}
        </ul>
      </SectionUnitsDetails>
    </article>
  )
}

export function EarthAstronomyHub({
  basePath,
  sitesHubHref,
}: {
  basePath: string
  sitesHubHref: string
}) {
  const earth = halfTotals('earth')
  const astronomy = halfTotals('astronomy')
  return (
    <main className="ea-page">
      <header className="ea-header">
        <p className="ea-eyebrow">Earth &amp; Astronomy</p>
        <h1>Earth and Astronomy, from the ground to the cosmos</h1>
        <p>
          A college-depth course in two halves: Earth-system science
          (solid Earth, surface, water, ice, ocean, atmosphere, and
          climate) and astronomy/astrophysics (planetary science,
          stars, galaxies, and cosmology). Every unit has a plain
          entry, a cited study layer, diagrams, practice, flashcards,
          a quiz, and short/deep lectures. Browse freely — sign in
          only to save and sync progress.
        </p>
        <p className="ea-meta">
          {NORMAL_PLAN.units} units · {SECTIONS.length} sections ·{' '}
          {NORMAL_PLAN.cards} flashcards · {NORMAL_PLAN.quiz} quiz
          questions · <a href={sitesHubHref}>Sites Hub</a>
        </p>
      </header>

      <LocalMergePrompt />

      <section className="ea-card" aria-label="Study plans">
        <h2>Study plans</h2>
        <div className="ea-plans">
          <article>
            <h3>Normal plan</h3>
            <p>
              Every unit in order: {NORMAL_PLAN.units} units, about{' '}
              {formatHours(NORMAL_PLAN.hours)} hours (Earth{' '}
              {earth.units} units / {formatHours(earth.hours)}h,
              Astronomy {astronomy.units} units /{' '}
              {formatHours(astronomy.hours)}h).
            </p>
          </article>
          <article>
            <h3>Accelerated plan</h3>
            <p>
              The flagged core path: {ACCELERATED_PLAN.units} units,
              about {formatHours(ACCELERATED_PLAN.hours)} hours. Units
              on this plan are marked “accelerated” in the listings
              below and in search.
            </p>
          </article>
        </div>
      </section>

      <HubSearch summaries={EARTH_ASTRONOMY_UNIT_META.map(summarize)} basePath={basePath} />

      <h2 className="ea-section-title" id="earth">
        Earth ({earth.units} units · {formatHours(earth.hours)}h)
      </h2>
      {EARTH_SECTIONS.map((section) => (
        <SectionCard key={section.id} section={section} basePath={basePath} />
      ))}

      <h2 className="ea-section-title" id="astronomy">
        Astronomy ({astronomy.units} units · {formatHours(astronomy.hours)}h)
      </h2>
      {ASTRONOMY_SECTIONS.map((section) => (
        <SectionCard key={section.id} section={section} basePath={basePath} />
      ))}

      <p className="ea-meta">
        <Link href="/privacy">Privacy</Link> ·{' '}
        <a href={sitesHubHref}>Sites Hub</a>
      </p>
    </main>
  )
}

export function EarthAstronomySectionPage({
  section,
  basePath,
  sitesHubHref,
}: {
  section: SectionDef
  basePath: string
  sitesHubHref: string
}) {
  const totals = sectionTotals(section)
  const accelerated = section.units.filter((u) => u.accelerated)
  return (
    <main className="ea-page">
      <p className="ea-actions">
        <Link href={homeHref(basePath)} className="ea-back">
          ← Earth &amp; Astronomy hub
        </Link>
        <a href={sitesHubHref} className="ea-back">
          Sites Hub ↗
        </a>
      </p>
      <header className="ea-header">
        <p className="ea-eyebrow">
          {section.half === 'earth' ? 'Earth' : 'Astronomy'} {section.letter}
        </p>
        <h1>{section.title}</h1>
        <p className="ea-meta">
          {totals.units} units · {formatHours(totals.hours)}h ·{' '}
          {totals.cards} flashcards · {totals.quiz} quiz questions
          {accelerated.length > 0
            ? ` · ${accelerated.length} on the accelerated plan`
            : ''}
        </p>
      </header>
      <SectionUnitList
        summaries={section.units.map(summarize)}
        basePath={basePath}
      />
    </main>
  )
}

export async function EarthAstronomyUnitPage({
  unit,
  basePath,
  sitesHubHref,
}: {
  unit: EarthAstronomyUnit
  basePath: string
  sitesHubHref: string
}) {
  const sectionId = unitSectionId(unit)
  const section = SECTIONS.find((s) => s.id === sectionId)
  const next = nextUnit(unit)
  const sources = await loadSources()
  const prereqs = unit.prereqs
    .map((id) => unitMetaById(id))
    .filter((u): u is EarthAstronomyUnitMeta => Boolean(u))
  const entry = unit.entry

  return (
    <main className="ea-page">
      <p className="ea-actions">
        <Link href={homeHref(basePath)} className="ea-back">
          ← Earth &amp; Astronomy hub
        </Link>
        {section && (
          <Link href={`${basePath}/${section.id}`} className="ea-back">
            {section.half === 'earth' ? 'Earth' : 'Astronomy'}{' '}
            {section.letter}: {section.title}
          </Link>
        )}
        <a href={sitesHubHref} className="ea-back">
          Sites Hub ↗
        </a>
      </p>

      <header className="ea-header">
        <p className="ea-eyebrow">
          {unit.id} · {unit.half === 'earth' ? 'Earth' : 'Astronomy'}
          {section ? ` ${section.letter}` : ''} · {formatHours(unit.hours)}h
          {unit.accelerated ? ' · accelerated plan' : ''}
        </p>
        <h1>{unit.title}</h1>
        <p className="ea-question">{unit.question}</p>
        <p>{unit.summary}</p>
        {prereqs.length > 0 && (
          <p className="ea-meta">
            Prerequisites:{' '}
            {prereqs.map((p, i) => (
              <span key={p.id}>
                {i > 0 ? ', ' : ''}
                <Link
                  href={`${basePath}/${unitSectionId(p)}/${p.slug}`}
                >
                  {p.id} {p.title}
                </Link>
              </span>
            ))}
          </p>
        )}
      </header>

      <section className="ea-card" aria-label="Start here">
        <p className="ea-eyebrow">Start here</p>
        <p className="ea-invitation">{entry.invitation}</p>
        <h2>Why it matters</h2>
        <p>
          <RichText text={entry.whyItMatters} />
        </p>
        <h2>The short answer</h2>
        <p>
          <RichText text={entry.shortAnswer} />
        </p>
        <h3>You can say</h3>
        <ul className="ea-bullets">
          {entry.canSay.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
        <h3>Be careful not to claim</h3>
        <ul className="ea-bullets">
          {entry.shouldNotClaim.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
        <h3>Where this lands</h3>
        <p>
          <RichText text={entry.whereThisLands} />
        </p>
      </section>

      <UnitInteractive
        unit={{
          id: unit.id,
          slug: unit.slug,
          sectionId: unitSectionId(unit),
          title: unit.title,
          practice: unit.practice,
          cards: unit.cards,
          quiz: unit.quiz,
        }}
        lectureOutline={unit.sections.map((s) => s.title)}
      >
        <section aria-label="Study layer">
          <h2 className="ea-section-title">Go deeper</h2>
          {unit.sections.map((studySection) => (
            <article key={studySection.id} className="ea-card">
              <h3>{studySection.title}</h3>
              <ul className="ea-bullets">
                {studySection.bullets.map((bullet, i) => (
                  <li key={i}>
                    <RichText text={bullet.text} />
                    <CitationLine refs={bullet.sourceRefs} sources={sources} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section aria-label="Diagrams">
          <h2 className="ea-section-title">Diagrams</h2>
          {unit.diagrams.map((diagram) => (
            <DiagramFigure
              key={diagram.id}
              diagram={diagram}
              seed={`${unit.id}${diagram.id}`}
            />
          ))}
        </section>

        {unit.code ? (
          <section className="ea-card" aria-label="Code">
            <p className="ea-eyebrow">Code · {unit.code.language}</p>
            <h2>{unit.code.title}</h2>
            <pre className="ea-code">
              <code>{unit.code.code}</code>
            </pre>
            <p>
              <RichText text={unit.code.explanation} />
            </p>
          </section>
        ) : null}

        <section className="ea-card" aria-label="Sources">
          <h2>Sources and further reading</h2>
          <ul className="ea-sources">
            {unit.sources.map((source) => (
              <li key={source.sourceId}>
                {sourceCite(sources, source.sourceId)}{' '}
                <span className="ea-meta">— {source.note}</span>
              </li>
            ))}
          </ul>
          {unit.datedFacts.length > 0 && (
            <>
              <h3>Dated facts</h3>
              <ul className="ea-bullets">
                {unit.datedFacts.map((fact, i) => (
                  <li key={i}>
                    {fact.fact}{' '}
                    <span className="ea-meta">
                      (as of {fact.asOf}; {sourceCite(sources, fact.sourceId)})
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </UnitInteractive>

      <nav className="ea-card" aria-label="Continue">
        {next ? (
          <p>
            Next unit:{' '}
            <Link href={`${basePath}/${unitSectionId(next)}/${next.slug}`}>
              {next.id} · {next.title}
            </Link>
          </p>
        ) : (
          <p>This is the final unit in the course.</p>
        )}
        <p className="ea-actions">
          <Link href={homeHref(basePath)} className="ea-button ea-button-ghost">
            Back to hub
          </Link>
          <a href={sitesHubHref} className="ea-button ea-button-ghost">
            Sites Hub ↗
          </a>
        </p>
      </nav>
    </main>
  )
}
