'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  formatIngredientAmount,
  type Recipe,
} from '@/lib/cooking/recipes'
import {
  contentLang,
  newTimer,
  parseTimer,
  pauseTimer,
  resetChecks,
  servingsInputError,
  startTimer,
  timerRemainingAt,
  timerStartDecision,
  type CookingProgress,
  type StepTimerState,
} from '@/lib/cooking/cooking-state'
import { useRecipeSession } from './session'

/** Cooking-mode position + deadline-based timer are restored
 * after reload and survive step navigation / exiting the mode. */
type Progress = CookingProgress

function progressKey(slug: string): string {
  return `cooking-progress:${slug}`
}

function loadProgress(recipe: Recipe): Progress {
  const fallback: Progress = {
    servings: recipe.servings,
    checkedIngredients: [],
    checkedSteps: [],
    cookingMode: false,
    stepIndex: 0,
    timer: null,
  }
  try {
    const raw = localStorage.getItem(progressKey(recipe.slug))
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<Progress>
    const stepIndex =
      Number.isInteger(parsed.stepIndex) &&
      (parsed.stepIndex as number) >= 0 &&
      (parsed.stepIndex as number) < recipe.steps.length
        ? (parsed.stepIndex as number)
        : 0
    const timer = parseTimer(parsed.timer)
    return {
      servings:
        typeof parsed.servings === 'number' &&
        parsed.servings >= 1 &&
        parsed.servings <= 100
          ? parsed.servings
          : recipe.servings,
      checkedIngredients: Array.isArray(parsed.checkedIngredients)
        ? parsed.checkedIngredients.filter((n) => Number.isInteger(n))
        : [],
      checkedSteps: Array.isArray(parsed.checkedSteps)
        ? parsed.checkedSteps.filter((n) => Number.isInteger(n))
        : [],
      cookingMode: parsed.cookingMode === true && recipe.steps.length > 0,
      stepIndex,
      timer:
        timer && timer.stepIndex < recipe.steps.length ? timer : null,
    }
  } catch {
    return fallback
  }
}

/**
 * Recipe detail: servings scaler (numeric amounts scale,
 * non-numeric stay as written), ingredient/step check-off
 * (persisted per recipe in localStorage), and a one-step-at-a-time
 * cooking mode with optional per-step timer and Wake Lock. The
 * timer lives here, not in the step panel, so Next/Prev, exiting
 * cooking mode, and reload never discard it.
 */
export default function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const session = useRecipeSession()
  const [servings, setServings] = useState(recipe.servings)
  const [servingsText, setServingsText] = useState(String(recipe.servings))
  const [servingsError, setServingsError] = useState<string | null>(null)
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    new Set(),
  )
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set())
  const [cooking, setCooking] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [timer, setTimer] = useState<StepTimerState | null>(null)
  const hydrated = useRef(false)

  // Restore check-offs/servings/cooking-mode/timer after mount
  // (localStorage is client-only; SSR renders the base recipe).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const progress = loadProgress(recipe)
      setServings(progress.servings)
      setServingsText(String(progress.servings))
      setCheckedIngredients(new Set(progress.checkedIngredients))
      setCheckedSteps(new Set(progress.checkedSteps))
      setCooking(progress.cookingMode)
      setStepIndex(progress.stepIndex)
      setTimer(progress.timer)
      hydrated.current = true
    })
    return () => cancelAnimationFrame(id)
  }, [recipe])

  useEffect(() => {
    if (!hydrated.current) return
    try {
      const progress: Progress = {
        servings,
        checkedIngredients: [...checkedIngredients],
        checkedSteps: [...checkedSteps],
        cookingMode: cooking,
        stepIndex,
        timer,
      }
      localStorage.setItem(progressKey(recipe.slug), JSON.stringify(progress))
    } catch {
      // Storage full/blocked: state still works for the session.
    }
  }, [recipe.slug, servings, checkedIngredients, checkedSteps, cooking, stepIndex, timer])

  const scale = servings / recipe.servings

  function toggle(set: Set<number>, index: number): Set<number> {
    const next = new Set(set)
    if (next.has(index)) next.delete(index)
    else next.add(index)
    return next
  }

  function changeServings(value: number) {
    setServings(value)
    setServingsText(String(value))
    setServingsError(null)
  }

  // Reset checks clears check-offs ONLY (Codex re-audit Dec 30:
  // it silently discarded servings, step position, and a live
  // timer). Servings/mode/step/timer are unrelated work.
  function resetProgress() {
    const next = resetChecks({
      servings,
      checkedIngredients: [...checkedIngredients],
      checkedSteps: [...checkedSteps],
      cookingMode: cooking,
      stepIndex,
      timer,
    })
    setCheckedIngredients(new Set(next.checkedIngredients))
    setCheckedSteps(new Set(next.checkedSteps))
  }

  // Header action: open cooking mode if closed, and always bring
  // the panel into view — while already open it was inert
  // (Codex re-audit Dec 30).
  function goToCookingMode() {
    setCooking(true)
    setStepIndex((i) => Math.min(i, recipe.steps.length - 1))
    requestAnimationFrame(() => {
      document
        .getElementById('cooking-mode-panel')
        ?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <main className="cooking-page" id="main-content" tabIndex={-1}>
      <header className="cooking-header">
        <Link className="cooking-back" href="/">
          ← Recipes
        </Link>
        <h1 lang={contentLang(recipe.title)}>{recipe.title}</h1>
        {recipe.description ? (
          <p lang={contentLang(recipe.description)}>{recipe.description}</p>
        ) : null}
        <p className="cooking-meta">
          Base {recipe.servings} servings · updated{' '}
          {recipe.updatedAt.slice(0, 10)}
          {recipe.tags.length > 0 ? (
            <>
              {' · '}
              <span lang={contentLang(recipe.tags.join(' '))}>
                {recipe.tags.join(' · ')}
              </span>
            </>
          ) : null}
        </p>
        <p className="cooking-header-actions">
          <button
            type="button"
            className="cooking-button cooking-button-primary"
            onClick={goToCookingMode}
          >
            {cooking
              ? 'Go to cooking mode'
              : stepIndex > 0 || timer
                ? 'Resume cooking mode'
                : 'Start cooking mode'}
          </button>
          {session?.isOwner ? (
            <Link
              className="cooking-button"
              href={`/recipes/${recipe.slug}/edit`}
            >
              Edit recipe
            </Link>
          ) : null}
          <button type="button" className="cooking-button" onClick={resetProgress}>
            Reset checks
          </button>
        </p>
        {timer && !cooking ? (
          <TimerBanner
            timer={timer}
            onOpen={() => {
              setStepIndex(timer.stepIndex)
              setCooking(true)
              requestAnimationFrame(() => {
                document
                  .getElementById('cooking-mode-panel')
                  ?.scrollIntoView({ block: 'start' })
              })
            }}
          />
        ) : null}
      </header>

      {cooking ? (
        <CookingMode
          recipe={recipe}
          stepIndex={stepIndex}
          onStepChange={setStepIndex}
          checkedSteps={checkedSteps}
          onToggleStep={(i) => setCheckedSteps((s) => toggle(s, i))}
          onExit={() => setCooking(false)}
          timer={timer}
          onTimerChange={setTimer}
        />
      ) : null}

      <section className="cooking-section" aria-labelledby="ingredients-heading">
        <div className="cooking-section-head">
          <h2 id="ingredients-heading">Ingredients</h2>
          <div className="cooking-scaler">
            <button
              type="button"
              aria-label="Fewer servings"
              disabled={servings <= 1}
              onClick={() => changeServings(Math.max(1, servings - 1))}
            >
              −
            </button>
            <label>
              <span>Servings</span>
              <input
                type="number"
                min={1}
                max={100}
                value={servingsText}
                aria-invalid={servingsError !== null}
                aria-describedby={servingsError ? 'servings-error' : undefined}
                onChange={(e) => {
                  setServingsText(e.target.value)
                  const error = servingsInputError(e.target.value)
                  setServingsError(error)
                  if (!error) setServings(Number(e.target.value))
                }}
                onBlur={() => {
                  setServingsText(String(servings))
                  setServingsError(null)
                }}
              />
            </label>
            <button
              type="button"
              aria-label="More servings"
              disabled={servings >= 100}
              onClick={() => changeServings(Math.min(100, servings + 1))}
            >
              +
            </button>
          </div>
        </div>
        {servingsError ? (
          <p className="cooking-field-error" id="servings-error" role="alert">
            {servingsError} Amounts still show {servings}{' '}
            {servings === 1 ? 'serving' : 'servings'}.
          </p>
        ) : null}
        {servings !== recipe.servings ? (
          <p className="cooking-meta">
            Amounts scaled from the {recipe.servings}-serving base.
            Amounts without a number, and notes, stay as written.
          </p>
        ) : null}
        <ul className="cooking-checklist">
          {recipe.ingredients.map((ingredient, i) => {
            const amount = formatIngredientAmount(ingredient, scale)
            const checked = checkedIngredients.has(i)
            return (
              <li key={i} className={checked ? 'checked' : undefined}>
                <label>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setCheckedIngredients((s) => toggle(s, i))
                    }
                  />
                  <span
                    className="cooking-ingredient-name"
                    lang={contentLang(ingredient.name)}
                  >
                    {ingredient.name}
                  </span>
                  {amount ? (
                    <span className="cooking-ingredient-amount">{amount}</span>
                  ) : null}
                  {ingredient.note ? (
                    <span
                      className="cooking-ingredient-note"
                      lang={contentLang(ingredient.note)}
                    >
                      {ingredient.note}
                      {scale !== 1 && /\d/.test(ingredient.note)
                        ? ' (as written, not scaled)'
                        : ''}
                    </span>
                  ) : null}
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="cooking-section" aria-labelledby="steps-heading">
        <h2 id="steps-heading">Steps</h2>
        <ol className="cooking-steps">
          {recipe.steps.map((step, i) => {
            const checked = checkedSteps.has(i)
            return (
              <li key={i} className={checked ? 'checked' : undefined}>
                <label className="cooking-step-check">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setCheckedSteps((s) => toggle(s, i))}
                    aria-label={`Mark step ${i + 1} done`}
                  />
                </label>
                <div>
                  <h3>
                    {i + 1}.{' '}
                    <span lang={contentLang(step.title)}>
                      {step.title || `Step ${i + 1}`}
                    </span>
                    {step.minutes !== null ? (
                      <span className="cooking-meta"> · {step.minutes} min</span>
                    ) : null}
                  </h3>
                  <p lang={contentLang(step.body)}>{step.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      {recipe.tips.length > 0 ? (
        <section className="cooking-section" aria-labelledby="tips-heading">
          <h2 id="tips-heading">Tips</h2>
          <ul className="cooking-tips">
            {recipe.tips.map((tip, i) => (
              <li key={i} lang={contentLang(tip)}>
                {tip}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  )
}

function formatClock(totalSeconds: number): string {
  const mm = Math.floor(totalSeconds / 60)
  const ss = String(totalSeconds % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

/** Live countdown text for a timer owned by the page. Ticks only
 * while running; the deadline in state is the source of truth. */
function useTimerRemaining(timer: StepTimerState | null): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!timer?.running) return
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [timer?.running, timer?.deadlineEpochMs])
  return timer ? timerRemainingAt(timer, now) : 0
}

function TimerBanner({
  timer,
  onOpen,
}: {
  timer: StepTimerState
  onOpen: () => void
}) {
  const remaining = useTimerRemaining(timer)
  return (
    <p className="cooking-callout" role="status">
      Step {timer.stepIndex + 1} timer{' '}
      {remaining === 0 ? 'is done' : `${formatClock(remaining)} left`}
      {timer.running ? ' (running)' : ''}.{' '}
      <button type="button" className="cooking-inline-button" onClick={onOpen}>
        Open cooking mode
      </button>
    </p>
  )
}

function CookingMode({
  recipe,
  stepIndex,
  onStepChange,
  checkedSteps,
  onToggleStep,
  onExit,
  timer,
  onTimerChange,
}: {
  recipe: Recipe
  stepIndex: number
  onStepChange: (index: number) => void
  checkedSteps: Set<number>
  onToggleStep: (index: number) => void
  onExit: () => void
  timer: StepTimerState | null
  onTimerChange: (timer: StepTimerState | null) => void
}) {
  const step = recipe.steps[stepIndex]
  const total = recipe.steps.length
  const panelRef = useRef<HTMLElement>(null)

  // Keep the screen awake while cooking, when the browser allows
  // it; silently continue without it otherwise.
  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null
    let cancelled = false
    const nav = navigator as Navigator & {
      wakeLock?: {
        request: (type: 'screen') => Promise<{ release: () => Promise<void> }>
      }
    }
    async function acquire() {
      try {
        if (nav.wakeLock && document.visibilityState === 'visible') {
          lock = await nav.wakeLock.request('screen')
          if (cancelled) await lock.release().catch(() => {})
        }
      } catch {
        lock = null
      }
    }
    void acquire()
    const onVisible = () => void acquire()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisible)
      void lock?.release().catch(() => {})
    }
  }, [])

  useEffect(() => {
    panelRef.current?.scrollIntoView({ block: 'start' })
  }, [stepIndex])

  if (!step) return null
  const checked = checkedSteps.has(stepIndex)
  const stepTimer =
    timer && timer.stepIndex === stepIndex ? timer : null
  const otherTimer =
    timer && timer.stepIndex !== stepIndex ? timer : null

  return (
    <section
      ref={panelRef}
      id="cooking-mode-panel"
      className="cooking-mode"
      aria-label={`Cooking mode, step ${stepIndex + 1} of ${total}`}
    >
      <p className="cooking-meta">
        Step {stepIndex + 1} of {total}
      </p>
      <div
        className="cooking-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={stepIndex + 1}
        aria-label="Cooking progress"
      >
        <span style={{ width: `${((stepIndex + 1) / total) * 100}%` }} />
      </div>
      <h2>
        {stepIndex + 1}.{' '}
        <span lang={contentLang(step.title)}>
          {step.title || `Step ${stepIndex + 1}`}
        </span>
      </h2>
      <p className="cooking-mode-body" lang={contentLang(step.body)}>
        {step.body}
      </p>
      {otherTimer ? (
        <TimerBanner
          timer={otherTimer}
          onOpen={() => onStepChange(otherTimer.stepIndex)}
        />
      ) : null}
      {step.minutes !== null && step.minutes > 0 ? (
        <StepTimer
          minutes={step.minutes}
          timer={stepTimer}
          conflictTimer={otherTimer}
          onTimerChange={(t) =>
            onTimerChange(
              t ?? newTimer(stepIndex, step.minutes as number),
            )
          }
          onClear={() => onTimerChange(null)}
          stepIndex={stepIndex}
        />
      ) : null}
      <div className="cooking-mode-actions">
        <button
          type="button"
          className="cooking-button"
          disabled={stepIndex === 0}
          onClick={() => onStepChange(stepIndex - 1)}
        >
          ← Prev
        </button>
        <button
          type="button"
          className={checked ? 'cooking-button' : 'cooking-button cooking-button-primary'}
          aria-pressed={checked}
          onClick={() => onToggleStep(stepIndex)}
        >
          {checked ? 'Done ✓ (undo)' : 'Mark done'}
        </button>
        {stepIndex < total - 1 ? (
          <button
            type="button"
            className="cooking-button cooking-button-primary"
            onClick={() => onStepChange(stepIndex + 1)}
          >
            Next →
          </button>
        ) : (
          <button
            type="button"
            className="cooking-button cooking-button-primary"
            onClick={onExit}
          >
            Finish
          </button>
        )}
        <button type="button" className="cooking-button" onClick={onExit}>
          Exit cooking mode
        </button>
      </div>
    </section>
  )
}

function StepTimer({
  minutes,
  timer,
  conflictTimer,
  onTimerChange,
  onClear,
  stepIndex,
}: {
  minutes: number
  timer: StepTimerState | null
  /** Another step's running/paused timer: starting this one must
   * be an explicit replace/keep choice, never silent loss. */
  conflictTimer: StepTimerState | null
  onTimerChange: (timer: StepTimerState) => void
  onClear: () => void
  stepIndex: number
}) {
  const effective = timer ?? newTimer(stepIndex, minutes)
  const remaining = useTimerRemaining(effective)
  const conflictRemaining = useTimerRemaining(conflictTimer)
  const done = remaining === 0 && timer !== null
  const announced = useRef(false)
  const [confirmingReplace, setConfirmingReplace] = useState(false)

  function startThisTimer() {
    announced.current = false
    setConfirmingReplace(false)
    onTimerChange(startTimer(effective, Date.now()))
  }

  // Completion signal once per run (vibrate + beep); state itself
  // is deadline-derived, so a reload past the deadline shows done.
  useEffect(() => {
    if (!done || announced.current) return
    announced.current = true
    if (timer?.running) onTimerChange(pauseTimer(timer, Date.now()))
    try {
      navigator.vibrate?.(300)
    } catch {
      // No vibration support; the visual state still shows done.
    }
    try {
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext
      if (Ctx) {
        const ctx = new Ctx()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.frequency.value = 880
        gain.gain.value = 0.08
        osc.connect(gain).connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.6)
        osc.onended = () => void ctx.close().catch(() => {})
      }
    } catch {
      // Audio blocked; timer state is still visible.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  return (
    <div className="cooking-timer" role="timer" aria-label="Step timer">
      <span className={done ? 'cooking-timer-clock done' : 'cooking-timer-clock'}>
        {done ? 'Time!' : formatClock(remaining)}
      </span>
      {effective.running ? (
        <button
          type="button"
          className="cooking-button"
          onClick={() => onTimerChange(pauseTimer(effective, Date.now()))}
        >
          Pause timer
        </button>
      ) : (
        <button
          type="button"
          className="cooking-button"
          disabled={done}
          onClick={() => {
            if (
              timerStartDecision(conflictTimer, stepIndex) ===
              'confirm-replace'
            ) {
              setConfirmingReplace(true)
            } else {
              startThisTimer()
            }
          }}
        >
          {remaining === effective.totalSeconds
            ? `Start ${minutes} min timer`
            : 'Resume timer'}
        </button>
      )}
      {confirmingReplace && conflictTimer ? (
        <p className="cooking-callout" role="alert">
          Step {conflictTimer.stepIndex + 1} timer is{' '}
          {conflictTimer.running ? 'running' : 'paused'} (
          {formatClock(conflictRemaining)} left). Starting this timer
          replaces it.{' '}
          <button
            type="button"
            className="cooking-inline-button"
            onClick={startThisTimer}
          >
            Replace step {conflictTimer.stepIndex + 1} timer
          </button>{' '}
          <button
            type="button"
            className="cooking-inline-button"
            onClick={() => setConfirmingReplace(false)}
          >
            Keep step {conflictTimer.stepIndex + 1} timer
          </button>
        </p>
      ) : null}
      <button
        type="button"
        className="cooking-button"
        disabled={timer === null}
        onClick={() => {
          announced.current = false
          onClear()
        }}
      >
        Reset timer
      </button>
    </div>
  )
}
