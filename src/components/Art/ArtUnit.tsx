'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ArtUnit, ArtUnitMeta, ArtVisual } from '@/lib/art/types'
import type { ArtImageRecord } from '@/lib/art/images'
import { artImageUrl } from '@/lib/art/images'
import type { ArtLectureEntry } from '@/lib/art/lecture'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import type { SectionState } from '@/components/Study/StudySection'
import { ArtLecturePlayer } from './ArtLecturePlayer'
import { SharedLecturePlaceholder } from '@/components/shared/LecturePlayer'
import { readerText } from './readerText'
import { diagramAlt, diagramStructure } from '@/lib/art/diagram-spec'
import {
  ModulePanel,
  ModuleTabs,
  PracticePanel,
  QuizPanel,
  SrsDeck,
} from '@/components/StudyForm/StudyForm'

/**
 * Art unit page, Study form: Learn / Cards / Quiz / Practice tabs
 * (shared StudyForm ModuleTabs + SrsDeck / QuizPanel /
 * PracticePanel). Learn holds the plain-English entry, the lecture
 * slot, the cited study layer, visuals (original code-drawn diagram
 * SVG; rights-cleared image figure with caption/credit/alt/long
 * description/zoom; describe-and-link panel where no cleared image
 * exists), and references.
 *
 * Progress payloads are unchanged by the panel migration
 * (gradeCard / recordQuiz / saveRubricAttempt / setTopic, same
 * fields and card ids); SM-2 grading now uses Study's
 * Again/Hard/Good/Easy set. Progress uses the shared
 * section-keyed machinery under key
 * `art`: signed-out grades/attempts land in the local-state
 * mirror and merge into the account at sign-in (AuthForms);
 * signed-in they sync via /api/state. Content is public either
 * way; sign-in only saves progress.
 */

const SECTION = 'art' as const

interface ArtState {
  state: SectionState
  signedOut: boolean
  post: (
    payload: Record<string, unknown>,
    opts?: { reload?: boolean },
  ) => Promise<boolean>
}

function useArtState(): { ctx: ArtState | null; error: string } {
  const [state, setState] = useState<SectionState | null>(null)
  const [localMode, setLocalMode] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) {
        setLocalMode(true)
        setState(loadLocalState(SECTION))
        setError('')
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setLocalMode(false)
      setState(body)
      setError('')
    } catch (e) {
      setLocalMode(true)
      setState(loadLocalState(SECTION))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>, opts?: { reload?: boolean }) => {
      if (localMode) {
        setState(applyLocalAction(SECTION, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: SECTION, ...payload }),
        })
        const body = (await res.json().catch(() => ({}))) as { error?: string }
        if (!res.ok) {
          setError(body.error ?? `save failed: ${res.status}`)
          return false
        }
      } catch {
        setError('save failed: network error — change not saved')
        return false
      }
      if (opts?.reload !== false) await load()
      return true
    },
    [load, localMode],
  )

  if (!state) return { ctx: null, error }
  return { ctx: { state, signedOut: localMode, post }, error }
}

export interface ArtUnitPageProps {
  unit: ArtUnit
  sectionTitle: string
  sectionHref: string
  homeHref: string
  /** source id -> "Author (year), Title" for citation lines. */
  sourceLabels: Record<string, string>
  /** Sources cited by this unit, for the references list. */
  references: { id: string; label: string; url?: string }[]
  images: ArtImageRecord[]
  lecture: ArtLectureEntry | null
  prerequisites: { label: string; href: string | null }[]
  prev: ArtUnitMeta | null
  next: ArtUnitMeta | null
  prevHref: string | null
  nextHref: string | null
}

function CitationLine({
  refs,
  sourceLabels,
}: {
  refs?: { source: string; locator: string }[]
  sourceLabels: Record<string, string>
}) {
  // Items without sourceRefs carry an internal synthesis
  // justification in the data; that provenance note is not reader
  // copy and is never rendered.
  if (!refs?.length) return null
  return (
    <p className="art-citation">
      {refs
        .map((r) => `${sourceLabels[r.source] ?? r.source} — ${r.locator}`)
        .join('; ')}
    </p>
  )
}

/**
 * Original diagram, drawn from the visual's own authored spec:
 * labelled panels, an ordered step sequence, or a single labelled
 * description panel (see diagram-spec.ts). No generic stock
 * drawing is substituted, and the accessible name lists the same
 * labels the panels show. The caption states the teaching point.
 */
function DiagramGlyph({ label }: { label: string }) {
  const t = label.toLowerCase()
  const kind = /circle|sphere|wheel|round|ellipse|oval|disc|disk/.test(t)
    ? 'circle'
    : /layer|stack|strata|band|level|tier|ground|support|varnish|glaze/.test(t)
      ? 'layers'
      : /grid|weave|warp|weft|tile|mosaic|checker|draft/.test(t)
        ? 'grid'
        : /line|hatch|stroke|contour|edge|axis|path|route|flow|arrow/.test(t)
          ? 'path'
          : /plan|room|gallery|building|temple|church|city|house|tomb|frame|window|door|panel|screen/.test(t)
            ? 'frame'
            : /scale|bar|chart|graph|curve|value|tone|proportion|ratio/.test(t)
              ? 'bars'
              : 'mark'
  return (
    <svg className="art-diagram-glyph" viewBox="0 0 48 36" aria-hidden="true">
      {kind === 'circle' && <circle cx={24} cy={18} r={13} className="art-diagram-shape" />}
      {kind === 'layers' &&
        [0, 1, 2].map((i) => (
          <rect key={i} x={6} y={5 + i * 10} width={36} height={7} className="art-diagram-shape" />
        ))}
      {kind === 'grid' &&
        [0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={9 + c * 11} y={4 + r * 10} width={9} height={8} className="art-diagram-shape" />
          )),
        )}
      {kind === 'path' && (
        <>
          <path d="M4 30 C16 8, 30 28, 42 8" className="art-diagram-stroke" fill="none" />
          <circle cx={4} cy={30} r={3} className="art-diagram-dot" />
          <circle cx={42} cy={8} r={3} className="art-diagram-dot" />
        </>
      )}
      {kind === 'frame' && (
        <>
          <rect x={6} y={4} width={36} height={28} className="art-diagram-shape" />
          <rect x={18} y={14} width={12} height={18} className="art-diagram-shape" />
        </>
      )}
      {kind === 'bars' &&
        [8, 16, 24].map((h, i) => (
          <rect key={i} x={8 + i * 12} y={32 - h} width={8} height={h} className="art-diagram-shape" />
        ))}
      {kind === 'mark' && (
        <>
          <circle cx={16} cy={14} r={8} className="art-diagram-shape" />
          <rect x={26} y={18} width={16} height={12} className="art-diagram-shape" />
        </>
      )}
    </svg>
  )
}

function ArtDiagram({ visual }: { visual: ArtVisual }) {
  const structure = diagramStructure(visual.spec)
  const items = structure.items.map((item) => readerText(item)).filter(Boolean)
  const alt = diagramAlt({ layout: structure.layout, items })
  return (
    <figure className="art-figure">
      <div
        className={`art-diagram art-diagram-${structure.layout}`}
        role="img"
        aria-label={alt}
      >
        {items.map((item, i) => (
          <div className="art-diagram-panel" key={`${i}-${item}`}>
            <DiagramGlyph label={item} />
            <span className="art-diagram-panel-label">
              {structure.layout === 'sequence' && (
                <span className="art-diagram-step">{i + 1}. </span>
              )}
              {item}
            </span>
          </div>
        ))}
      </div>
      <figcaption>
        <span className="art-figure-role">
          {readerText(visual.role)}.
        </span>{' '}
        {readerText(visual.captionDraft)}
      </figcaption>
    </figure>
  )
}

/**
 * Rights-cleared artwork figure: caption (tombstone + teaching
 * note), credit line verbatim, alt text, visible long
 * description, and a zoom view of the larger derivative. If the
 * derivative is not in R2 yet, the image element is replaced by
 * an honest fallback panel — never a hotlink, never a stand-in.
 */
function ArtImageFigure({ record }: { record: ArtImageRecord }) {
  const [failed, setFailed] = useState(false)
  const [zoomFailed, setZoomFailed] = useState(false)
  const [zoom, setZoom] = useState(false)
  const { work } = record
  return (
    <figure className="art-figure">
      {failed ? (
        <div
          className="art-image-fallback"
          role="img"
          aria-label={readerText(record.text.altText)}
        >
          <p>
            This image could not be loaded here. The work itself is
            at the holding institution:
          </p>
          <p>
            <a href={work.objectUrl} target="_blank" rel="noreferrer">
              {work.maker}, {work.title} ({work.date}) — {work.institution}
            </a>
          </p>
        </div>
      ) : (
        // Plain <img>: derivatives are served by /api/art-image from
        // private R2; next/image optimization is not used for them.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="art-image"
          src={artImageUrl(record.id, zoom ? 'zoom' : 'display')}
          alt={readerText(record.text.altText)}
          loading="lazy"
          onError={() => (zoom ? setZoomFailed(true) : setFailed(true))}
        />
      )}
      {zoomFailed && (
        <p className="art-meta">The larger view could not be loaded.</p>
      )}
      <figcaption>
        <p>
          {work.maker}. <i>{work.title}</i>, {work.date}. {work.medium},{' '}
          {work.dimensions}. {work.institution}
          {work.accession ? `, ${work.accession}` : ''}.
        </p>
        <p>{readerText(record.text.caption)}</p>
        <p className="art-credit">{record.rights.attributionLine}</p>
        <details>
          <summary>Describe this image</summary>
          <p>{readerText(record.text.longDescription)}</p>
        </details>
        {!failed && (
          <p className="art-actions">
            <button
              type="button"
              className="sf-pill"
              aria-pressed={zoom}
              onClick={() => setZoom((z) => !z)}
            >
              {zoom ? 'Show display size' : 'Zoom'}
            </button>
            <a
              className="sf-pill"
              href={work.objectUrl}
              target="_blank"
              rel="noreferrer"
            >
              Object record
            </a>
          </p>
        )}
      </figcaption>
    </figure>
  )
}

function ArtVisualPanel({
  visual,
  image,
}: {
  visual: ArtVisual
  image?: ArtImageRecord
}) {
  if (visual.kind === 'diagram') return <ArtDiagram visual={visual} />
  if (image) return <ArtImageFigure record={image} />
  return (
    <figure className="art-figure art-figure-describe">
      <figcaption>
        <p className="art-eyebrow">
          Text-only image study — no image is shown here
        </p>
        <p>
          <span className="art-figure-role">{readerText(visual.role)}.</span>{' '}
          {readerText(visual.captionDraft)}
        </p>
        {readerText(visual.spec) && <p>{readerText(visual.spec)}</p>}
        {visual.holderName && visual.holderUrl && (
          <p className="art-meta">
            See the work at{' '}
            <a href={visual.holderUrl} target="_blank" rel="noreferrer">
              {visual.holderName}
            </a>
            .
          </p>
        )}
        <details>
          <summary>What to look for</summary>
          <p>{readerText(visual.altDraft)}</p>
        </details>
      </figcaption>
    </figure>
  )
}

// Cards/quiz/practice: shared Study-form panels (one pill control
// set each). Progress payloads stay Art-owned and unchanged:
// gradeCard (card id `${unit.id}:${index}`, SM-2 fields), recordQuiz
// (scope/score/total), saveRubricAttempt (checked criteria ids,
// response, score/totalPoints). Citations ride the panels' footer
// slots; practice materials/safety/steps/self-checks ride extras.
function Flashcards({
  unit,
  ctx,
  sourceLabels,
}: {
  unit: ArtUnit
  ctx: ArtState | null
  sourceLabels: Record<string, string>
}) {
  return (
    <section className="art-card" aria-label="Flashcards">
      <SrsDeck
        cards={unit.cards.map((card, index) => ({
          id: `${unit.id}:${index}`,
          front: card.front,
          back: card.back,
          footer: (
            <CitationLine refs={card.sourceRefs} sourceLabels={sourceLabels} />
          ),
        }))}
        getRow={(card) =>
          ctx?.state.cards.find((c) => c.card_id === card.id)
        }
        onGrade={({ card, next }) => {
          if (!ctx) return
          void ctx.post(
            {
              type: 'gradeCard',
              cardId: card.id,
              ease: next.ease,
              intervalDays: next.intervalDays,
              repetitions: next.repetitions,
              dueAt: next.dueAt,
            },
            { reload: false },
          )
        }}
      />
    </section>
  )
}

function Quiz({
  unit,
  ctx,
  sourceLabels,
}: {
  unit: ArtUnit
  ctx: ArtState | null
  sourceLabels: Record<string, string>
}) {
  return (
    <section className="art-card" aria-label="Quiz">
      <QuizPanel
        storageKey={`art:quiz:${unit.id}`}
        questions={unit.quiz.map((q, i) => ({
          id: `${unit.id}-${i}`,
          question: q.safetyGate ? `${q.question} (safety)` : q.question,
          options: q.options,
          answer: q.answerIndex,
          why: q.explanation,
          footer: (
            <CitationLine refs={q.sourceRefs} sourceLabels={sourceLabels} />
          ),
        }))}
        onComplete={(score, total) => {
          if (!ctx) return
          void ctx.post(
            { type: 'recordQuiz', scope: unit.id, score, total },
            { reload: false },
          )
        }}
      />
    </section>
  )
}

function Practice({
  unit,
  ctx,
}: {
  unit: ArtUnit
  ctx: ArtState | null
}) {
  const practice = unit.practice
  const [checkedCount, setCheckedCount] = useState(0)
  return (
    <section className="art-card" aria-label="Practice">
      <PracticePanel
        prompt={<p>{practice.prompt}</p>}
        extras={
          <>
            {practice.materials &&
              (typeof practice.materials === 'string' ? (
                <div>
                  <h3>Materials</h3>
                  <p>{practice.materials}</p>
                </div>
              ) : (
                <p>
                  <b>Materials — Minimal:</b> {practice.materials.minimal}.{' '}
                  <b>Standard:</b> {practice.materials.standard}.
                </p>
              ))}
            {practice.safety && (
              <p className="art-alert" role="note">
                Safety: {practice.safety}
              </p>
            )}
            {practice.stepSequence && practice.stepSequence.length > 0 && (
              <ol>
                {practice.stepSequence.map((step) => (
                  <li key={step.stage}>{step.action}</li>
                ))}
              </ol>
            )}
            {practice.selfChecks && practice.selfChecks.length > 0 && (
              <>
                <h3>Self-checks</h3>
                <ul>
                  {practice.selfChecks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </>
            )}
            <p className="art-meta">
              Check each rubric criterion only if your response does it
              observably.
            </p>
          </>
        }
        rubric={practice.rubric}
        model={<p>{practice.modelAnswer}</p>}
        storageKey={`art:practice:${unit.id}`}
        saveLabel={`Save attempt (${checkedCount}/${practice.rubric.length})`}
        saveDisabled={!ctx}
        onCheckedChange={(checked) =>
          setCheckedCount(checked.filter(Boolean).length)
        }
        onSave={async (state) => {
          if (!ctx) return false
          return ctx.post({
            type: 'saveRubricAttempt',
            promptId: unit.id,
            checkedCriteria: practice.rubric
              .map((_, i) => (state.checked[i] ? `${unit.id}-c${i + 1}` : null))
              .filter(Boolean),
            answers: { response: state.attempt },
            score: state.checkedCount,
            totalPoints: practice.rubric.length,
            durationSec: 0,
          })
        }}
      />
    </section>
  )
}

export function ArtUnitPage(props: ArtUnitPageProps) {
  const { unit, sourceLabels, images, lecture } = props
  const { ctx, error } = useArtState()
  const [tab, setTab] = useState<'learn' | 'cards' | 'quiz' | 'practice'>(
    'learn',
  )
  const status = useMemo(() => {
    const topic = ctx?.state.topics.find((t) => t.topic_id === unit.id)
    return topic?.status === 'done'
      ? 'completed'
      : topic?.status === 'in-progress'
        ? 'in progress'
        : 'not started'
  }, [ctx, unit.id])
  // A hosted record attaches to the image visual whose authored
  // caption it carries (record captions are the teaching clause of
  // the pack captionDraft, whose tombstone half renders from the
  // record's work fields). Positional attachment would put a
  // surviving record in a removed record's slot. Records matching
  // no visual render after the visuals; unmatched image visuals
  // render their text-only panel.
  const normalizeCaption = (text: string) =>
    text.toLowerCase().replace(/\s+/g, ' ').trim().replace(/\.$/, '')
  const imageByVisual = new Map<number, ArtImageRecord>()
  const unassignedImages: ArtImageRecord[] = []
  for (const record of images) {
    const caption = normalizeCaption(record.text.caption)
    const visualIndex = unit.visuals.findIndex(
      (visual, i) =>
        visual.kind === 'image' &&
        !imageByVisual.has(i) &&
        caption.length > 0 &&
        normalizeCaption(visual.captionDraft).length > 0 &&
        (normalizeCaption(visual.captionDraft).includes(caption) ||
          caption.includes(normalizeCaption(visual.captionDraft))),
    )
    if (visualIndex >= 0) imageByVisual.set(visualIndex, record)
    else unassignedImages.push(record)
  }

  return (
    <main className="art-page">
      <p>
        <Link href={props.homeHref} className="art-back">
          ← Art
        </Link>{' '}
        ·{' '}
        <Link href={props.sectionHref} className="art-back">
          {props.sectionTitle}
        </Link>
      </p>
      <header className="art-hero">
        <p className="art-eyebrow">
          Section {unit.section}
          {unit.code ? ` · ${unit.code}` : ''}
          {unit.accelerated ? ' · Accelerated' : ''} · {unit.hours} hours
        </p>
        <h1>{unit.title}</h1>
        <p className="art-lede">{unit.outcome}</p>
        {props.prerequisites.length > 0 && (
          <p className="art-meta">
            Prerequisites:{' '}
            {props.prerequisites.map((p, i) => (
              <span key={i}>
                {i > 0 ? ', ' : ''}
                {p.href ? <Link href={p.href}>{p.label}</Link> : p.label}
              </span>
            ))}
          </p>
        )}
        {error && (
          <p className="art-alert" role="alert">
            Sync unavailable ({error}) — progress is kept in this
            browser for now.
          </p>
        )}
        {ctx && (
          <p className="art-actions">
            <span className="art-meta">
              {status}
              {ctx.signedOut ? ' · saved in this browser' : ''}
            </span>
            <button
              type="button"
              className="sf-pill"
              onClick={() =>
                void ctx.post({
                  type: 'setTopic',
                  topicId: unit.id,
                  status: status === 'completed' ? 'in-progress' : 'done',
                })
              }
            >
              {status === 'completed'
                ? 'Mark in progress'
                : 'Mark unit complete'}
            </button>
          </p>
        )}
      </header>

      <ModuleTabs
        ariaLabel="Unit"
        tabs={[
          { id: 'learn', label: 'Learn' },
          { id: 'cards', label: `Cards (${unit.cards.length})` },
          { id: 'quiz', label: `Quiz (${unit.quiz.length})` },
          { id: 'practice', label: 'Practice' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'learn' ? (
        <ModulePanel tab="learn">
      <section aria-labelledby="art-entry" className="art-card">
        <h2 id="art-entry">Start here</h2>
        {unit.entry.split(/\n\n+/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </section>

      {lecture ? (
        <section aria-labelledby="art-lecture" className="art-card">
          <h2 id="art-lecture">Lecture</h2>
          <ArtLecturePlayer lecture={lecture} title={unit.title} />
        </section>
      ) : (
        <SharedLecturePlaceholder
          sectionClassName="art-card"
          message="Short and deep slide lectures are planned for this unit; the reading and visuals here and the cards, quiz, and practice tabs are the complete unit meanwhile. The lecture outline:"
          outline={[
            {
              heading: 'Short lecture outline',
              chapters: unit.lecture.shortBeats.map((beat) => readerText(beat)),
            },
            {
              heading: 'Deep lecture outline',
              chapters: unit.lecture.deepBeats.map((beat) => readerText(beat)),
            },
          ]}
        />
      )}

      <section aria-labelledby="art-study">
        <h2 id="art-study">Study</h2>
        {unit.study.map((section) => (
          <div key={section.heading} className="art-card">
            <h3>{section.heading}</h3>
            <ul>
              {section.bullets.map((bullet, i) => (
                <li key={i}>
                  {bullet.text}
                  <CitationLine
                    refs={bullet.sourceRefs}
                    sourceLabels={sourceLabels}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="art-visuals">
        <h2 id="art-visuals">Visuals</h2>
        {unit.visuals.map((visual, i) => (
          <ArtVisualPanel
            key={i}
            visual={visual}
            image={imageByVisual.get(i)}
          />
        ))}
        {unassignedImages.map((record) => (
          <ArtImageFigure key={record.id} record={record} />
        ))}
      </section>

      <section aria-labelledby="art-references" className="art-card">
        <h2 id="art-references">References</h2>
        <ul>
          {props.references.map((ref) => (
            <li key={ref.id}>
              {ref.url ? (
                <a href={ref.url} target="_blank" rel="noreferrer">
                  {ref.label}
                </a>
              ) : (
                ref.label
              )}
            </li>
          ))}
        </ul>
      </section>
        </ModulePanel>
      ) : null}
      {tab === 'cards' ? (
        <ModulePanel tab="cards">
          <Flashcards unit={unit} ctx={ctx} sourceLabels={sourceLabels} />
        </ModulePanel>
      ) : null}
      {tab === 'quiz' ? (
        <ModulePanel tab="quiz">
          <Quiz unit={unit} ctx={ctx} sourceLabels={sourceLabels} />
        </ModulePanel>
      ) : null}
      {tab === 'practice' ? (
        <ModulePanel tab="practice">
          <Practice unit={unit} ctx={ctx} />
        </ModulePanel>
      ) : null}

      <nav className="art-prev-next" aria-label="Unit navigation">
        {props.prev && props.prevHref ? (
          <Link href={props.prevHref}>← {props.prev.title}</Link>
        ) : (
          <span />
        )}
        {props.next && props.nextHref ? (
          <Link href={props.nextHref}>{props.next.title} →</Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  )
}
