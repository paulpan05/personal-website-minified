import Link from 'next/link'
import {
  ECONOMICS_SECTIONS,
  economicsSectionRoute,
} from '@/lib/economics/sections'
import { ECONOMICS_COUNTS } from '@/lib/economics/manifest'

/**
 * Economics & Finance hub: the full 16-section structure with live
 * sections linked (derived counts from the converter manifest) and
 * later-wave sections listed honestly as coming in their wave —
 * no dead links. Server-rendered; no section content bundles here.
 */
export default function EconomicsHub() {
  const live = ECONOMICS_SECTIONS.filter((section) => section.live)
  const liveUnits = live.reduce(
    (sum, section) => sum + (ECONOMICS_COUNTS[section.number]?.units ?? 0),
    0,
  )
  const liveAccelerated = live.reduce(
    (sum, section) =>
      sum + (ECONOMICS_COUNTS[section.number]?.acceleratedUnits ?? 0),
    0,
  )
  return (
    <div className="study-study">
      <p>
        Economics and finance from first principles to graduate-adjacent
        depth: {ECONOMICS_SECTIONS.length} sections in the full structure,{' '}
        {live.length} live now ({liveUnits} units, {liveAccelerated} in the
        Accelerated core). Every unit opens with a plain-language entry,
        then a cited study layer with formulas, figures, worked examples,
        flashcards, quiz, and practice. Everything is open to browse and
        study without an account; sign in only to save and sync progress.
      </p>
      <p>
        Normal and Accelerated plans run inside each section. Contested
        questions are attributed in prose and weighted by evidence design,
        dated numbers carry vintage and jurisdiction, and personal-finance
        material is education, not advice — no product picks, trading tips,
        or forecasts.
      </p>
      <div className="study-hub-grid">
        {ECONOMICS_SECTIONS.map((section) => {
          const counts = ECONOMICS_COUNTS[section.number]
          return (
            <article key={section.id} className="study-hub-card">
              <h2>
                {section.number}. {section.label}
              </h2>
              <p>{section.blurb}</p>
              {section.live && counts ? (
                <>
                  <p className="study-unit-meta">
                    {counts.units} units · {counts.acceleratedUnits}{' '}
                    Accelerated · {counts.cards} cards · {counts.quiz} quiz
                    · {counts.practice} practice · ~{counts.hours}h
                  </p>
                  <p>
                    <Link
                      href={economicsSectionRoute(section)}
                      className="study-hub-open"
                    >
                      Open section →
                    </Link>
                  </p>
                </>
              ) : (
                <p className="study-unit-meta">
                  {`Coming in Wave ${section.wave} — not yet available.`}
                </p>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
