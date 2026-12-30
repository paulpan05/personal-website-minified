'use client'

import { useEffect, useRef, useState } from 'react'
import {
  validateEstimatorInput,
  type EstimatorDomain,
} from '@/lib/study/polish-logic'

export type EstimatorFieldDef = [string, string, EstimatorDomain?]

/**
 * Estimator inputs with per-field domains (F-31: out-of-domain
 * values are explicit errors, never silently clamped) persisted
 * per calculator so a refresh keeps the user's assumptions (F-34).
 */
export function useEstimatorFields(
  storageKey: string,
  defs: EstimatorFieldDef[],
) {
  const [values, setValues] = useState<string[]>(defs.map(([, v]) => v))
  const restored = useRef(false)
  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const raw = window.localStorage.getItem(
        `study:estimator:${storageKey}`,
      )
      if (!raw) return
      const saved = JSON.parse(raw) as unknown
      if (
        Array.isArray(saved) &&
        saved.length === defs.length &&
        saved.every((v) => typeof v === 'string')
      ) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage
        setValues(saved as string[])
      }
    } catch {
      /* corrupt: defaults */
    }
    // defs are static per calculator
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])
  const setValue = (index: number, next: string) => {
    setValues((prev) => {
      const updated = prev.map((v, i) => (i === index ? next : v))
      try {
        window.localStorage.setItem(
          `study:estimator:${storageKey}`,
          JSON.stringify(updated),
        )
      } catch {
        /* storage unavailable */
      }
      return updated
    })
  }
  const fields = defs.map(([label], i) => ({
    label,
    value: values[i],
    set: (next: string) => setValue(i, next),
  }))
  const validated = defs.map(([label, , domain], i) =>
    validateEstimatorInput(values[i], label, domain),
  )
  const errors = validated.flatMap((v) => (v.ok ? [] : [v.error]))
  const nums = validated.map((v) => (v.ok ? v.value : 0))
  return { fields, errors, nums, validated }
}
