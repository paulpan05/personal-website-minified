// Known-bad fixture for scripts/art-production-wording-gate.mjs.
// Every line below is production wording that must never render
// to a reader; the gate's --self-test proves it fails on this
// file. Do not import this file anywhere.
export function KnownBad() {
  return (
    <figure>
      <details>
        <summary>Diagram brief</summary>
        <p>CC0/PD candidate only; verify per-image rights record before use</p>
        <p>Host only if verified at build; otherwise describe and link out.</p>
        <p>tomb-relief spec partial; named examples not in pool</p>
        <p>a missing intermediate stage is a production defect</p>
        <p>Synthesis: comparison drawn by combining the cited sources</p>
        <p>Image not yet uploaded. Zoom derivative not yet uploaded.</p>
        <p>337 image studies</p>
      </details>
    </figure>
  )
}
