'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ArtUnit, ArtUnitMeta, ArtVisual } from '@/lib/art/types'
import type { ArtImageRecord } from '@/lib/art/images'
import { artImageUrl } from '@/lib/art/images'
import type { ArtLectureEntry } from '@/lib/art/lecture'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import { gradeCardSm2 } from '@/lib/study/polish-logic'
import type { SectionState } from '@/components/Study/StudySection'
import { ArtLecturePlayer } from './ArtLecturePlayer'

/**
 * Art unit page: plain-English entry, cited study layer, visuals
 * (original code-drawn diagram SVG; rights-cleared image figure
 * with caption/credit/alt/long description/zoom; describe-and-link
 * panel where no cleared image exists), flashcards, quiz with
 * feedback, rubric practice, and the lecture slot.
 *
 * Progress uses the shared section-keyed machinery under key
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
  synthesis,
  sourceLabels,
}: {
  refs?: { source: string; locator: string }[]
  synthesis?: string
  sourceLabels: Record<string, string>
}) {
  if (synthesis) return <p className="art-citation">{synthesis}</p>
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
 * Original code-drawn diagram. The schematic form is chosen from
 * the visual's spec (color system, perspective, layers, timeline,
 * plan, or composition grid); values are computed in code, never
 * hand-typed figure data. The spec text stays visible as the
 * diagram brief so the drawing never pretends to be the artwork.
 */
function ArtDiagram({ visual }: { visual: ArtVisual }) {
  const spec = visual.spec.toLowerCase()
  const kind = /color|hue|chroma|wheel/.test(spec)
    ? 'color'
    : /perspective|vanishing|horizon/.test(spec)
      ? 'perspective'
      : /layer|stratigraph|stack|support|ground/.test(spec)
        ? 'layers'
        : /timeline|minute|sequence|stage/.test(spec)
          ? 'timeline'
          : /plan|section|elevation|building|city/.test(spec)
            ? 'plan'
            : 'composition'
  return (
    <figure className="art-figure">
      <svg
        className="art-diagram"
        viewBox="0 0 320 200"
        role="img"
        aria-label={visual.altDraft}
      >
        <title>{visual.altDraft}</title>
        {kind === 'color' &&
          Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2
            return (
              <circle
                key={i}
                cx={160 + Math.cos(a) * 62}
                cy={100 + Math.sin(a) * 62}
                r={20}
                className={`art-diagram-swatch art-diagram-swatch-${i % 4}`}
              />
            )
          })}
        {kind === 'color' && (
          <circle cx={160} cy={100} r={26} className="art-diagram-neutral" />
        )}
        {kind === 'perspective' && (
          <>
            <line x1={10} y1={70} x2={310} y2={70} className="art-diagram-line" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1={20 + i * 56}
                y1={195}
                x2={160}
                y2={70}
                className="art-diagram-line"
              />
            ))}
            <rect x={120} y={45} width={80} height={90} className="art-diagram-box" />
            <circle cx={160} cy={70} r={4} className="art-diagram-point" />
          </>
        )}
        {kind === 'layers' &&
          ['Varnish', 'Paint', 'Ground', 'Support'].map((label, i) => (
            <g key={label}>
              <rect
                x={60}
                y={30 + i * 40}
                width={200}
                height={32}
                className={`art-diagram-layer art-diagram-layer-${i}`}
              />
              <text x={160} y={51 + i * 40} textAnchor="middle" className="art-diagram-label">
                {label}
              </text>
            </g>
          ))}
        {kind === 'timeline' && (
          <>
            <line x1={20} y1={100} x2={300} y2={100} className="art-diagram-line" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <circle cx={40 + i * 80} cy={100} r={14} className="art-diagram-point" />
                <text x={40 + i * 80} y={140} textAnchor="middle" className="art-diagram-label">
                  {`Step ${i + 1}`}
                </text>
              </g>
            ))}
          </>
        )}
        {kind === 'plan' && (
          <>
            <rect x={50} y={35} width={220} height={130} className="art-diagram-box" />
            <rect x={50} y={35} width={90} height={70} className="art-diagram-box" />
            <rect x={180} y={105} width={90} height={60} className="art-diagram-box" />
            <circle cx={160} cy={100} r={24} className="art-diagram-box" />
          </>
        )}
        {kind === 'composition' && (
          <>
            {[1, 2].map((i) => (
              <line
                key={`v${i}`}
                x1={(320 / 3) * i}
                y1={10}
                x2={(320 / 3) * i}
                y2={190}
                className="art-diagram-grid"
              />
            ))}
            {[1, 2].map((i) => (
              <line
                key={`h${i}`}
                x1={10}
                y1={(200 / 3) * i}
                x2={310}
                y2={(200 / 3) * i}
                className="art-diagram-grid"
              />
            ))}
            <circle cx={107} cy={67} r={34} className="art-diagram-box" />
            <rect x={180} y={110} width={90} height={55} className="art-diagram-box" />
            <line x1={20} y1={185} x2={300} y2={30} className="art-diagram-line" />
          </>
        )}
      </svg>
      <figcaption>
        <span className="art-figure-role">{visual.role}.</span>{' '}
        {visual.captionDraft}
        <details>
          <summary>Diagram brief</summary>
          <p>{visual.spec}</p>
        </details>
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
        <div className="art-image-fallback" role="img" aria-label={record.text.altText}>
          <p>
            Image not yet uploaded. The work itself is at the holding
            institution:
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
          alt={record.text.altText}
          loading="lazy"
          onError={() => (zoom ? setZoomFailed(true) : setFailed(true))}
        />
      )}
      {zoomFailed && (
        <p className="art-meta">Zoom derivative not yet uploaded.</p>
      )}
      <figcaption>
        <p>
          {work.maker}. <i>{work.title}</i>, {work.date}. {work.medium},{' '}
          {work.dimensions}. {work.institution}
          {work.accession ? `, ${work.accession}` : ''}.
        </p>
        <p>{record.text.caption}</p>
        <p className="art-credit">{record.rights.attributionLine}</p>
        <details>
          <summary>Describe this image</summary>
          <p>{record.text.longDescription}</p>
        </details>
        {!failed && (
          <p className="art-actions">
            <button
              type="button"
              className="art-button art-button-ghost"
              aria-pressed={zoom}
              onClick={() => setZoom((z) => !z)}
            >
              {zoom ? 'Show display size' : 'Zoom'}
            </button>
            <a
              className="art-button art-button-ghost"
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
        <p className="art-eyebrow">Image study</p>
        <p>
          <span className="art-figure-role">{visual.role}.</span>{' '}
          {visual.captionDraft}
        </p>
        <p>{visual.spec}</p>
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
          <summary>Describe this image</summary>
          <p>{visual.altDraft}</p>
        </details>
      </figcaption>
    </figure>
  )
}

function Flashcards({
  unit,
  ctx,
  sourceLabels,
}: {
  unit: ArtUnit
  ctx: ArtState | null
  sourceLabels: Record<string, string>
}) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const card = unit.cards[index]
  if (!card) return null
  const grade = (quality: number) => {
    if (ctx) {
      const cardId = `${unit.id}:${index}`
      const row = ctx.state.cards.find((c) => c.card_id === cardId)
      const next = gradeCardSm2(
        row ? { ...row, card_id: cardId } : null,
        quality,
        Date.now(),
      )
      void ctx.post(
        {
          type: 'gradeCard',
          cardId,
          ease: next.ease,
          intervalDays: next.intervalDays,
          repetitions: next.repetitions,
          dueAt: next.dueAt,
        },
        { reload: false },
      )
    }
    setRevealed(false)
    setIndex((i) => Math.min(i + 1, unit.cards.length - 1))
  }
  return (
    <section aria-labelledby="art-cards" className="art-card">
      <h2 id="art-cards">Flashcards</h2>
      <p className="art-meta">
        Card {index + 1} of {unit.cards.length}
      </p>
      <p className="art-card-front">{card.front}</p>
      {revealed ? (
        <>
          <p>{card.back}</p>
          <CitationLine
            refs={card.sourceRefs}
            synthesis={card.synthesis}
            sourceLabels={sourceLabels}
          />
          <p className="art-actions">
            <button type="button" className="art-button" onClick={() => grade(1)}>
              Again
            </button>
            <button type="button" className="art-button" onClick={() => grade(4)}>
              Got it
            </button>
          </p>
        </>
      ) : (
        <p className="art-actions">
          <button
            type="button"
            className="art-button"
            onClick={() => setRevealed(true)}
          >
            Reveal answer
          </button>
        </p>
      )}
      <p className="art-actions">
        <button
          type="button"
          className="art-button art-button-ghost"
          disabled={index === 0}
          onClick={() => {
            setIndex((i) => Math.max(0, i - 1))
            setRevealed(false)
          }}
        >
          Previous card
        </button>
        <button
          type="button"
          className="art-button art-button-ghost"
          disabled={index >= unit.cards.length - 1}
          onClick={() => {
            setIndex((i) => Math.min(unit.cards.length - 1, i + 1))
            setRevealed(false)
          }}
        >
          Next card
        </button>
      </p>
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
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState(false)
  const recorded = useRef(false)
  const score = unit.quiz.filter(
    (q, i) => answers[i] === q.answerIndex,
  ).length
  const check = () => {
    setChecked(true)
    if (ctx && !recorded.current) {
      recorded.current = true
      void ctx.post(
        { type: 'recordQuiz', scope: unit.id, score, total: unit.quiz.length },
        { reload: false },
      )
    }
  }
  return (
    <section aria-labelledby="art-quiz" className="art-card">
      <h2 id="art-quiz">Quiz</h2>
      {unit.quiz.map((q, qi) => (
        <fieldset key={qi} className="art-quiz-item">
          <legend>
            {qi + 1}. {q.question}
            {q.safetyGate ? ' (safety)' : ''}
          </legend>
          {q.options.map((option, oi) => {
            const isAnswer = oi === q.answerIndex
            const isPicked = answers[qi] === oi
            return (
              <label
                key={oi}
                className={
                  checked && isAnswer
                    ? 'art-quiz-option art-quiz-correct'
                    : checked && isPicked
                      ? 'art-quiz-option art-quiz-wrong'
                      : 'art-quiz-option'
                }
              >
                <input
                  type="radio"
                  name={`art-quiz-${unit.id}-${qi}`}
                  checked={isPicked}
                  disabled={checked}
                  onChange={() =>
                    setAnswers((a) => ({ ...a, [qi]: oi }))
                  }
                />{' '}
                {option}
                {checked && isAnswer ? ' — correct' : ''}
                {checked && isPicked && !isAnswer ? ' — your answer' : ''}
              </label>
            )
          })}
          {checked && (
            <>
              <p>{q.explanation}</p>
              <CitationLine
                refs={q.sourceRefs}
                synthesis={q.synthesis}
                sourceLabels={sourceLabels}
              />
            </>
          )}
        </fieldset>
      ))}
      {checked ? (
        <p role="status">
          Score: {score} of {unit.quiz.length}.{' '}
          <button
            type="button"
            className="art-button art-button-ghost"
            onClick={() => {
              setAnswers({})
              setChecked(false)
              recorded.current = false
            }}
          >
            Retake quiz
          </button>
        </p>
      ) : (
        <p className="art-actions">
          <button type="button" className="art-button" onClick={check}>
            Check answers
          </button>
        </p>
      )}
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
  const [response, setResponse] = useState('')
  const [checked, setChecked] = useState<Record<number, boolean>>({})
  const [showModel, setShowModel] = useState(false)
  const [saved, setSaved] = useState(false)
  const practice = unit.practice
  const score = practice.rubric.filter((_, i) => checked[i]).length
  const save = async () => {
    if (!ctx) return
    const ok = await ctx.post({
      type: 'saveRubricAttempt',
      promptId: unit.id,
      checkedCriteria: practice.rubric
        .map((_, i) => (checked[i] ? `${unit.id}-c${i + 1}` : null))
        .filter(Boolean),
      answers: { response },
      score,
      totalPoints: practice.rubric.length,
      durationSec: 0,
    })
    if (ok) setSaved(true)
  }
  return (
    <section aria-labelledby="art-practice" className="art-card">
      <h2 id="art-practice">Practice</h2>
      <p>{practice.prompt}</p>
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
      <label className="art-response-label" htmlFor="art-practice-response">
        Your response
      </label>
      <textarea
        id="art-practice-response"
        className="art-response"
        rows={8}
        value={response}
        onChange={(e) => setResponse(e.target.value)}
      />
      <h3>Self-rubric</h3>
      <p className="art-meta">
        Check each criterion only if your response does it observably.
      </p>
      {practice.rubric.map((criterion, i) => (
        <label key={i} className="art-quiz-option">
          <input
            type="checkbox"
            checked={Boolean(checked[i])}
            onChange={(e) =>
              setChecked((c) => ({ ...c, [i]: e.target.checked }))
            }
          />{' '}
          {criterion}
        </label>
      ))}
      <p className="art-actions">
        <button
          type="button"
          className="art-button"
          onClick={() => setShowModel((s) => !s)}
          aria-expanded={showModel}
        >
          {showModel ? 'Hide model answer' : 'Show model answer'}
        </button>
        <button
          type="button"
          className="art-button"
          onClick={() => void save()}
          disabled={!ctx}
        >
          Save attempt ({score}/{practice.rubric.length})
        </button>
      </p>
      {saved && <p role="status">Attempt saved.</p>}
      {showModel && (
        <div>
          <h3>Model answer</h3>
          <p>{practice.modelAnswer}</p>
        </div>
      )}
    </section>
  )
}

export function ArtUnitPage(props: ArtUnitPageProps) {
  const { unit, sourceLabels, images, lecture } = props
  const { ctx, error } = useArtState()
  const status = useMemo(() => {
    const topic = ctx?.state.topics.find((t) => t.topic_id === unit.id)
    return topic?.status === 'done'
      ? 'completed'
      : topic?.status === 'in-progress'
        ? 'in progress'
        : 'not started'
  }, [ctx, unit.id])
  // Pilot image records attach to the unit's first image visual;
  // other image visuals render their describe-and-link panel.
  const firstImageVisual = unit.visuals.findIndex((v) => v.kind === 'image')
  const imageAssigned = firstImageVisual >= 0 && images.length > 0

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
              className="art-button art-button-ghost"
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

      <section aria-labelledby="art-entry" className="art-card">
        <h2 id="art-entry">Start here</h2>
        {unit.entry.split(/\n\n+/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </section>

      <section aria-labelledby="art-lecture" className="art-card">
        <h2 id="art-lecture">Lecture</h2>
        {lecture ? (
          <ArtLecturePlayer lecture={lecture} />
        ) : (
          <>
            <p>
              Short and deep slide lectures are planned for this unit;
              the reading, visuals, cards, quiz, and practice below
              are the complete unit meanwhile.
            </p>
            <div className="art-grid">
              <div>
                <h3>Short lecture outline</h3>
                <ol>
                  {unit.lecture.shortBeats.map((beat) => (
                    <li key={beat}>{beat}</li>
                  ))}
                </ol>
              </div>
              <div>
                <h3>Deep lecture outline</h3>
                <ol>
                  {unit.lecture.deepBeats.map((beat) => (
                    <li key={beat}>{beat}</li>
                  ))}
                </ol>
              </div>
            </div>
          </>
        )}
      </section>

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
                    synthesis={bullet.synthesis}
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
            image={i === firstImageVisual ? images[0] : undefined}
          />
        ))}
        {images.slice(imageAssigned ? 1 : 0).map((record) => (
          <ArtImageFigure key={record.id} record={record} />
        ))}
      </section>

      <Flashcards unit={unit} ctx={ctx} sourceLabels={sourceLabels} />
      <Quiz unit={unit} ctx={ctx} sourceLabels={sourceLabels} />
      <Practice unit={unit} ctx={ctx} />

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
