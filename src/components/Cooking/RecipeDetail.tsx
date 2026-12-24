'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  formatIngredientAmount,
  type Recipe,
} from '@/lib/cooking/recipes'
import { useRecipeSession } from './session'

interface Progress {
  servings: number
  checkedIngredients: number[]
  checkedSteps: number[]
}

function progressKey(slug: string): string {
  return `cooking-progress:${slug}`
}

function loadProgress(slug: string, baseServings: number): Progress {
  const fallback: Progress = {
    servings: baseServings,
    checkedIngredients: [],
    checkedSteps: [],
  }
  try {
    const raw = localStorage.getItem(progressKey(slug))
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<Progress>
    return {
      servings:
        typeof parsed.servings === 'number' && parsed.servings >= 1
          ? parsed.servings
          : baseServings,
      checkedIngredients: Array.isArray(parsed.checkedIngredients)
        ? parsed.checkedIngredients.filter((n) => Number.isInteger(n))
        : [],
      checkedSteps: Array.isArray(parsed.checkedSteps)
        ? parsed.checkedSteps.filter((n) => Number.isInteger(n))
        : [],
    }
  } catch {
    return fallback
  }
}

/**
 * Recipe detail: servings scaler (numeric amounts scale,
 * non-numeric stay as written), ingredient/step check-off
 * (persisted per recipe in localStorage), and a one-step-at-a-time
 * cooking mode with optional per-step timer and Wake Lock.
 */
export default function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const session = useRecipeSession()
  const [servings, setServings] = useState(recipe.servings)
  const [servingsText, setServingsText] = useState(String(recipe.servings))
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    new Set(),
  )
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set())
  const [cooking, setCooking] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const hydrated = useRef(false)

  // Restore check-offs/servings after mount (localStorage is
  // client-only; SSR renders the base recipe).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const progress = loadProgress(recipe.slug, recipe.servings)
      setServings(progress.servings)
      setServingsText(String(progress.servings))
      setCheckedIngredients(new Set(progress.checkedIngredients))
      setCheckedSteps(new Set(progress.checkedSteps))
      hydrated.current = true
    })
    return () => cancelAnimationFrame(id)
  }, [recipe.slug, recipe.servings])

  useEffect(() => {
    if (!hydrated.current) return
    try {
      const progress: Progress = {
        servings,
        checkedIngredients: [...checkedIngredients],
        checkedSteps: [...checkedSteps],
      }
      localStorage.setItem(progressKey(recipe.slug), JSON.stringify(progress))
    } catch {
      // Storage full/blocked: check-offs still work for the session.
    }
  }, [recipe.slug, servings, checkedIngredients, checkedSteps])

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
  }

  function resetProgress() {
    changeServings(recipe.servings)
    setCheckedIngredients(new Set())
    setCheckedSteps(new Set())
    setStepIndex(0)
  }

  return (
    <main className="cooking-page">
      <header className="cooking-header">
        <Link className="cooking-back" href="/">
          ← Recipes
        </Link>
        <h1>{recipe.title}</h1>
        {recipe.description ? <p>{recipe.description}</p> : null}
        <p className="cooking-meta">
          Base {recipe.servings} servings · updated{' '}
          {recipe.updatedAt.slice(0, 10)}
          {recipe.tags.length > 0 ? ` · ${recipe.tags.join(' · ')}` : ''}
        </p>
        <p className="cooking-header-actions">
          <button
            type="button"
            className="cooking-button cooking-button-primary"
            onClick={() => {
              setCooking(true)
              setStepIndex((i) => Math.min(i, recipe.steps.length - 1))
            }}
          >
            Start cooking mode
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
      </header>

      {cooking ? (
        <CookingMode
          recipe={recipe}
          stepIndex={stepIndex}
          onStepChange={setStepIndex}
          checkedSteps={checkedSteps}
          onToggleStep={(i) => setCheckedSteps((s) => toggle(s, i))}
          onExit={() => setCooking(false)}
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
                onChange={(e) => {
                  setServingsText(e.target.value)
                  const value = Number(e.target.value)
                  if (Number.isInteger(value) && value >= 1 && value <= 100) {
                    setServings(value)
                  }
                }}
                onBlur={() => setServingsText(String(servings))}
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
        {servings !== recipe.servings ? (
          <p className="cooking-meta">
            Amounts scaled from the {recipe.servings}-serving base.
            Amounts without a number stay as written.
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
                  <span className="cooking-ingredient-name">
                    {ingredient.name}
                  </span>
                  {amount ? (
                    <span className="cooking-ingredient-amount">{amount}</span>
                  ) : null}
                  {ingredient.note ? (
                    <span className="cooking-ingredient-note">
                      {ingredient.note}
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
                    {i + 1}. {step.title || `Step ${i + 1}`}
                    {step.minutes !== null ? (
                      <span className="cooking-meta"> · {step.minutes} min</span>
                    ) : null}
                  </h3>
                  <p>{step.body}</p>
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
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  )
}

function CookingMode({
  recipe,
  stepIndex,
  onStepChange,
  checkedSteps,
  onToggleStep,
  onExit,
}: {
  recipe: Recipe
  stepIndex: number
  onStepChange: (index: number) => void
  checkedSteps: Set<number>
  onToggleStep: (index: number) => void
  onExit: () => void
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

  return (
    <section
      ref={panelRef}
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
        {stepIndex + 1}. {step.title || `Step ${stepIndex + 1}`}
      </h2>
      <p className="cooking-mode-body">{step.body}</p>
      {step.minutes !== null && step.minutes > 0 ? (
        <StepTimer key={stepIndex} minutes={step.minutes} />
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

function StepTimer({ minutes }: { minutes: number }) {
  const totalSeconds = Math.round(minutes * 60)
  const [remaining, setRemaining] = useState(totalSeconds)
  const [running, setRunning] = useState(false)
  const deadlineRef = useRef<number | null>(null)

  const stop = useCallback(() => {
    setRunning(false)
    deadlineRef.current = null
  }, [])

  useEffect(() => {
    if (!running) return
    deadlineRef.current = Date.now() + remaining * 1000
    const tick = () => {
      if (deadlineRef.current === null) return
      const left = Math.max(
        0,
        Math.round((deadlineRef.current - Date.now()) / 1000),
      )
      setRemaining(left)
      if (left <= 0) {
        stop()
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
      }
    }
    const id = window.setInterval(tick, 250)
    return () => window.clearInterval(id)
    // remaining is read once at start; deadline drives the rest.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, stop])

  const mm = Math.floor(remaining / 60)
  const ss = String(remaining % 60).padStart(2, '0')
  const done = remaining === 0

  return (
    <div className="cooking-timer" role="timer" aria-label="Step timer">
      <span className={done ? 'cooking-timer-clock done' : 'cooking-timer-clock'}>
        {done ? 'Time!' : `${mm}:${ss}`}
      </span>
      {running ? (
        <button type="button" className="cooking-button" onClick={stop}>
          Pause timer
        </button>
      ) : (
        <button
          type="button"
          className="cooking-button"
          disabled={done}
          onClick={() => setRunning(true)}
        >
          {remaining === totalSeconds ? `Start ${minutes} min timer` : 'Resume timer'}
        </button>
      )}
      <button
        type="button"
        className="cooking-button"
        onClick={() => {
          stop()
          setRemaining(totalSeconds)
        }}
      >
        Reset timer
      </button>
    </div>
  )
}
