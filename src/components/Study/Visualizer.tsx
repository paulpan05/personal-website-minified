'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CitationLine } from '@/components/Study/CitationLine'
import {
  PRESETS, VISUALIZERS, VISUALIZER_BY_ID, parseCustomArray, presetArray, traceFor,
  type Preset, type TraceStep, type VisualizerId,
} from '@/lib/dsa/visualizer/traces'
import {
  GpuDeviceManager, SCALE_KERNELS, resultMatchesSelection, runScale,
  scaleErrorAdvice, scaleResultHeading,
  type AdapterInfo, type ScaleKernel, type ScaleResult,
} from '@/lib/dsa/visualizer/webgpu'

type Mode = 'learn' | 'scale'
const GRAPH_ALGOS: VisualizerId[] = ['bfs', 'dfs', 'dijkstra']
const ARRAY_ALGOS: VisualizerId[] = ['quicksort', 'mergesort', 'binary-search', 'heap']

export default function Visualizer({ initialAlgo = 'quicksort', initialMode = 'learn' }: {
  initialAlgo?: string; initialMode?: string
}) {
  const searchParams = useSearchParams()
  const paramAlgo = searchParams.get('algo') ?? initialAlgo
  const paramMode = searchParams.get('mode') ?? initialMode
  const [mode, setMode] = useState<Mode>(paramMode === 'scale' ? 'scale' : 'learn')
  const [algo, setAlgo] = useState<VisualizerId>(
    VISUALIZER_BY_ID.has(paramAlgo as VisualizerId) ? (paramAlgo as VisualizerId) : 'quicksort')
  const [preset, setPreset] = useState<Preset>(
    (PRESETS.some((p) => p.id === searchParams.get('preset'))
      ? searchParams.get('preset') : 'random') as Preset)
  const [seed, setSeed] = useState(() => {
    const s = Number(searchParams.get('seed'))
    return Number.isFinite(s) && searchParams.get('seed') ? s : 42
  })
  const [custom, setCustom] = useState('')
  const [customError, setCustomError] = useState('')
  const [customValues, setCustomValues] = useState<number[] | null>(null)
  const [target, setTarget] = useState(28)
  const [stepIdx, setStepIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  const meta = VISUALIZER_BY_ID.get(algo)!
  const input = useMemo(
    () => customValues ?? presetArray(preset, seed),
    [customValues, preset, seed])
  const steps = useMemo(() => traceFor(algo, input, target), [algo, input, target])
  const step = steps[Math.min(stepIdx, steps.length - 1)]

  // Reflect state in the URL so a configuration is bookmarkable and
  // Back/refresh restore it (replaceState: no history spam per step).
  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set('mode', mode)
    url.searchParams.set('algo', algo)
    if (mode === 'learn') {
      url.searchParams.set('preset', preset)
      url.searchParams.set('seed', String(seed))
    }
    window.history.replaceState(null, '', url)
  }, [mode, algo, preset, seed])

  // Reset the player when the trace identity changes (render-time
  // state adjustment, per React docs — not an effect).
  const traceKey = `${algo}|${input.join(',')}|${target}`
  const [seenTraceKey, setSeenTraceKey] = useState(traceKey)
  if (seenTraceKey !== traceKey) {
    setSeenTraceKey(traceKey); setStepIdx(0); setPlaying(false)
  }
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setStepIdx((i) => {
      if (i >= steps.length - 1) { setPlaying(false); return i }
      return i + 1
    }), 900 / speed)
    return () => clearInterval(id)
  }, [playing, speed, steps.length])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); setStepIdx((i) => Math.min(i + 1, steps.length - 1)) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setStepIdx((i) => Math.max(i - 1, 0)) }
    if (e.key === ' ') { e.preventDefault(); setPlaying((p) => !p) }
  }

  const applyCustom = () => {
    const parsed = parseCustomArray(custom)
    if (parsed.error) { setCustomError(parsed.error); return }
    setCustomError(''); setCustomValues(parsed.values!)
  }

  return (
    <div className="viz">
      <div className="viz-modes" role="tablist" aria-label="Visualizer mode">
        <button type="button" role="tab" aria-selected={mode === 'learn'}
          className={mode === 'learn' ? 'viz-pill viz-pill-on' : 'viz-pill'}
          onClick={() => setMode('learn')}>Learn — step-by-step trace</button>
        <button type="button" role="tab" aria-selected={mode === 'scale'}
          className={mode === 'scale' ? 'viz-pill viz-pill-on' : 'viz-pill'}
          onClick={() => setMode('scale')}>Scale — WebGPU parallel lab</button>
      </div>

      {mode === 'scale' ? <ScaleMode /> : (
        <>
          <div className="viz-algos" role="group" aria-label="Algorithm">
            {VISUALIZERS.map((v) => (
              <button key={v.id} type="button" aria-pressed={algo === v.id}
                className={algo === v.id ? 'viz-pill viz-pill-on' : 'viz-pill'}
                onClick={() => setAlgo(v.id)}>{v.title}</button>
            ))}
          </div>
          <p className="viz-meta">
            Unit: <Link href={`/dsa?tab=learn&unit=${meta.unitId}`}>{meta.unitTitle}</Link>
            {' · '}{meta.complexity}
            <CitationLine item={{ sourceRefs: meta.sourceRefs }} />
          </p>
          <p>{meta.watch}</p>

          {ARRAY_ALGOS.includes(algo) && (
            <div className="viz-controls">
              <label>Input preset{' '}
                <select value={preset} onChange={(e) => { setPreset(e.target.value as Preset); setCustomValues(null) }}>
                  {PRESETS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
              </label>
              <label>Seed{' '}
                <input type="number" value={seed} min={0} max={999999}
                  onChange={(e) => { setSeed(Number(e.target.value)); setCustomValues(null) }} />
              </label>
              {algo === 'binary-search' && (
                <label>Target{' '}
                  <input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
                </label>
              )}
              <label>Custom numbers{' '}
                <input type="text" value={custom} placeholder="e.g. 9 3 7 3 12"
                  onChange={(e) => setCustom(e.target.value)} />
              </label>
              <button type="button" className="viz-btn" onClick={applyCustom}>Use custom</button>
              {customValues && <span className="viz-meta">custom input active</span>}
              {customError && <span role="alert" className="viz-error">{customError}</span>}
            </div>
          )}

          <div className="viz-stage" tabIndex={0} onKeyDown={onKey}
            aria-label={`${meta.title} visualization. Arrow keys step, space plays or pauses.`}>
            {GRAPH_ALGOS.includes(algo)
              ? <GraphView step={step} />
              : algo === 'union-find'
                ? <UnionFindView step={step} />
                : <ArrayView step={step} />}
          </div>
          <p className="viz-message" role="status">{step.message}</p>
          <p className="viz-invariant"><strong>Invariant:</strong> {step.invariant}</p>

          <div className="viz-player">
            <button type="button" className="viz-btn" onClick={() => { setStepIdx(0); setPlaying(false) }}>↺ Restart</button>
            <button type="button" className="viz-btn" disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(i - 1, 0))}>← Step back</button>
            <button type="button" className="viz-btn viz-btn-primary"
              onClick={() => setPlaying((p) => !p)}>{playing ? '❚❚ Pause' : '▶ Play'}</button>
            <button type="button" className="viz-btn" disabled={stepIdx >= steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(i + 1, steps.length - 1))}>Step →</button>
            <label>Speed{' '}
              <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
                {[0.5, 1, 2, 4].map((s) => <option key={s} value={s}>{s}×</option>)}
              </select>
            </label>
            <span className="viz-meta">step {Math.min(stepIdx, steps.length - 1) + 1} / {steps.length}</span>
          </div>
          <input type="range" className="viz-scrub" aria-label="Scrub through steps"
            min={0} max={steps.length - 1} value={Math.min(stepIdx, steps.length - 1)}
            onChange={(e) => { setPlaying(false); setStepIdx(Number(e.target.value)) }} />

          <div className="viz-panels">
            <div className="viz-panel">
              <h4>Pseudocode</h4>
              <ol className="viz-code">
                {meta.pseudocode.map((line, i) => (
                  <li key={i} className={i === step.line ? 'viz-code-on' : ''} aria-current={i === step.line || undefined}>
                    {i === step.line ? '▸ ' : ''}{line}
                  </li>
                ))}
              </ol>
            </div>
            <div className="viz-panel">
              <h4>Counters</h4>
              <dl className="viz-counters">
                {Object.entries(step.counters).map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p className="viz-meta">
                Deep link: <Link href={`/dsa/visualize/${algo}?mode=learn&preset=${preset}&seed=${seed}`}>
                  /dsa/visualize/{algo}</Link>
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ArrayView({ step }: { step: TraceStep }) {
  const a = step.array ?? []
  const max = Math.max(...a, 1)
  const role = (i: number): string => {
    const m = step.marks ?? {}
    if (m.settled?.includes(i)) return 'settled'
    if (m.pivot?.includes(i)) return 'pivot'
    if (m.compare?.includes(i)) return 'compare'
    if (m.range?.includes(i)) return 'range'
    return ''
  }
  const glyph = (r: string) => r === 'settled' ? '✓' : r === 'pivot' ? '◆' : r === 'compare' ? '▲' : ''
  return (
    <div>
      <div className="viz-bars" role="img"
        aria-label={`Array: ${a.join(', ')}`}>
        {a.map((v, i) => (
          <div key={i} className={`viz-bar viz-bar-${role(i) || 'plain'}`}>
            <span className="viz-bar-glyph" aria-hidden="true">{glyph(role(i))}</span>
            <div className="viz-bar-fill" style={{ height: `${Math.max(6, (v / max) * 100)}%` }} />
            <span className="viz-bar-val">{v}</span>
            <span className="viz-bar-idx">{i}</span>
          </div>
        ))}
      </div>
      <p className="viz-meta">✓ settled · ◆ pivot · ▲ comparing/active · shaded = current range</p>
    </div>
  )
}

function GraphView({ step }: { step: TraceStep }) {
  const g = step.graph!
  const pos = new Map(g.nodes.map((n) => [n.id, n]))
  return (
    <div>
      <svg viewBox="0 0 100 64" className="viz-graph" role="img"
        aria-label={`Graph state: ${g.nodes.map((n) => `${n.id} ${step.nodeState?.[n.id] ?? 'unvisited'} ${step.labels?.[n.id] ?? ''}`).join('; ')}`}>
        {g.edges.map((e, i) => {
          const a = pos.get(e.from)!, b = pos.get(e.to)!
          return (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="viz-edge" />
              {e.weight !== undefined && (
                <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 1} className="viz-edge-label">{e.weight}</text>
              )}
            </g>
          )
        })}
        {g.nodes.map((n) => {
          const state = step.nodeState?.[n.id] ?? 'unvisited'
          return (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={6} className={`viz-node viz-node-${state}`} />
              <text x={n.x} y={n.y + 1.6} className="viz-node-label">{n.id}</text>
              <text x={n.x} y={n.y + 11} className="viz-node-sub">
                {state === 'settled' ? '✓ ' : state === 'current' ? '▶ ' : state === 'frontier' ? '◐ ' : ''}
                {step.labels?.[n.id] ?? ''}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="viz-meta">▶ current · ◐ frontier/tentative · ✓ settled/finished · label = distance or discovery order</p>
    </div>
  )
}

function UnionFindView({ step }: { step: TraceStep }) {
  const parent = step.parent ?? {}
  const ids = Object.keys(parent).map(Number).sort((a, b) => a - b)
  return (
    <div>
      <div className="viz-uf" role="img"
        aria-label={`Sets: ${ids.map((i) => `${i} parent ${parent[i]}`).join('; ')}`}>
        {ids.map((i) => (
          <div key={i} className={`viz-uf-node${parent[i] === i ? ' viz-uf-root' : ''}${step.marks?.compare?.includes(i) ? ' viz-uf-active' : ''}`}>
            <strong>{i}</strong>
            <span>{step.labels?.[String(i)]}</span>
          </div>
        ))}
      </div>
      <p className="viz-meta">Root nodes are outlined and labeled with rank; →p means parent pointer to p.</p>
    </div>
  )
}

function ScaleMode() {
  const [kernel, setKernel] = useState<ScaleKernel>('bitonic-sort')
  const [n, setN] = useState(262144)
  const [seed, setSeed] = useState(42)
  const [adapterInfo, setAdapterInfo] = useState<AdapterInfo | null>(null)
  // One manager per mount: it owns adapter/device reuse across runs
  // (a GPUAdapter is consumed by requestDevice in Chrome).
  const [gpu] = useState(() => new GpuDeviceManager())
  const [unsupported, setUnsupported] = useState('')
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<ScaleResult | null>(null)
  const [error, setError] = useState('')
  const cancelRef = useRef(false)

  useEffect(() => {
    let live = true
    gpu.probe().then((r) => {
      if (!live) return
      if ('error' in r) setUnsupported(r.error)
      else setAdapterInfo(r.info)
    }).catch((e) => { if (live) setUnsupported(`WebGPU adapter request failed: ${e instanceof Error ? e.message : String(e)}`) })
    return () => { live = false }
  }, [gpu])

  const run = useCallback(async () => {
    if (!adapterInfo) return
    cancelRef.current = false
    setRunning(true); setError(''); setResult(null)
    try {
      const device = await gpu.getDevice()
      const r = await runScale(device, kernel, n, seed, () => cancelRef.current)
      setResult(r)
    } catch (e) {
      // Device-class failures must not reuse a consumed adapter/device.
      const msg = e instanceof Error ? e.message : String(e)
      if (/consumed|requestDevice|device.*lost|lost.*device/i.test(msg)) gpu.invalidate()
      setError(scaleErrorAdvice(e))
    } finally { setRunning(false) }
  }, [adapterInfo, gpu, kernel, n, seed])

  // A verified result belongs to its run parameters only: changing
  // kernel/n/seed clears it so stale numbers can never relabel.
  const clearResult = () => { setResult(null); setError('') }

  const kernelMeta = SCALE_KERNELS.find((k) => k.id === kernel)!
  return (
    <div>
      <p>
        Parallel algorithms at scale, computed on your GPU with raw WebGPU/WGSL.
        This mode is WebGPU-only by design; Learn mode needs no GPU.
        Timing is wall time including upload/readback, warmup excluded, median of 5 runs —
        labeled as such because GPU timestamp queries are not assumed.
      </p>
      {unsupported && <p role="alert" className="viz-error">{unsupported}</p>}
      {adapterInfo && (
        <dl className="viz-counters viz-adapter">
          <div><dt>vendor</dt><dd>{adapterInfo.vendor}</dd></div>
          <div><dt>architecture</dt><dd>{adapterInfo.architecture}</dd></div>
          <div><dt>max buffer</dt><dd>{adapterInfo.maxBufferSize ? `${Math.round(adapterInfo.maxBufferSize / 1048576)} MiB` : 'not exposed'}</dd></div>
          <div><dt>timestamp-query</dt><dd>{adapterInfo.timestampQuery ? 'yes' : 'no'}</dd></div>
          <div><dt>shader-f16</dt><dd>{adapterInfo.shaderF16 ? 'yes' : 'no'}</dd></div>
        </dl>
      )}
      <div className="viz-algos" role="group" aria-label="Scale kernel">
        {SCALE_KERNELS.map((k) => (
          <button key={k.id} type="button" aria-pressed={kernel === k.id} disabled={running}
            className={kernel === k.id ? 'viz-pill viz-pill-on' : 'viz-pill'}
            onClick={() => { setKernel(k.id); clearResult() }}>{k.title}</button>
        ))}
      </div>
      <p>{kernelMeta.note}</p>
      <div className="viz-controls">
        <label>n{' '}
          <select value={n} disabled={running} onChange={(e) => { setN(Number(e.target.value)); clearResult() }}>
            {[65536, 262144, 1048576].map((v) => <option key={v} value={v}>{v.toLocaleString()}</option>)}
          </select>
        </label>
        <label>Seed{' '}
          <input type="number" value={seed} disabled={running} onChange={(e) => { setSeed(Number(e.target.value)); clearResult() }} />
        </label>
        <button type="button" className="viz-btn viz-btn-primary" disabled={!adapterInfo || running} onClick={() => void run()}>
          {running ? 'Running…' : '▶ Run on GPU'}
        </button>
        {running && (
          <button type="button" className="viz-btn" onClick={() => { cancelRef.current = true }}>Cancel</button>
        )}
      </div>
      {error && <p role="alert" className="viz-error">{error}</p>}
      {result && resultMatchesSelection(result, kernel, n, seed) && (
        <div className="viz-panel" role="status">
          <h4>{scaleResultHeading(result)}</h4>
          <p>{result.detail}</p>
          {result.ok && (
            <dl className="viz-counters">
              <div><dt>GPU median (wall, incl. transfer)</dt><dd>{result.gpuMedianMs.toFixed(2)} ms</dd></div>
              <div><dt>runs</dt><dd>{result.runsMs.map((r) => r.toFixed(1)).join(', ')} ms</dd></div>
              <div><dt>CPU reference (once)</dt><dd>{result.cpuMs.toFixed(2)} ms</dd></div>
              <div><dt>throughput</dt><dd>{result.throughput}</dd></div>
            </dl>
          )}
          {result.bins ? (
            <div className="viz-hist" role="img" aria-label="Histogram bins">
              {result.bins.map((b, i) => (
                <div key={i} className="viz-hist-bar" title={`bin ${i}: ${b}`}
                  style={{ height: `${Math.max(2, (b / Math.max(...result.bins!)) * 100)}%` }} />
              ))}
            </div>
          ) : (
            <p className="viz-meta">First values: {result.sample.slice(0, 16).join(', ')}…</p>
          )}
        </div>
      )}
      <details className="viz-wgsl">
        <summary>WGSL source (exact shader dispatched)</summary>
        <pre>{kernelMeta.wgsl}</pre>
      </details>
    </div>
  )
}
