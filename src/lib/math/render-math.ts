import katex from 'katex'

/**
 * Server-side math rendering. Content text carries $...$ inline
 * and $$...$$ display TeX; this renders it to HTML+MathML with
 * KaTeX in strict mode — an unsupported command throws, so bad
 * TeX fails the build/gate instead of reaching a reader as raw
 * TeX. Non-math text is HTML-escaped; the only markup emitted is
 * KaTeX's own plus the display wrapper (scrollable at phone width
 * via .math-display in _math.scss).
 */

export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export function renderTex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    output: 'htmlAndMathml',
    strict: true,
    throwOnError: true,
    trust: false,
  })
}

interface Segment {
  kind: 'text' | 'inline' | 'display'
  value: string
}

/** Split content text into text/inline/display segments. Throws on
 * an unmatched delimiter so gates catch malformed content. */
export function splitMath(text: string): Segment[] {
  const segments: Segment[] = []
  let rest = text
  while (rest.length > 0) {
    const displayAt = rest.indexOf('$$')
    const inlineAt = rest.indexOf('$')
    if (inlineAt < 0) {
      segments.push({ kind: 'text', value: rest })
      break
    }
    if (displayAt === inlineAt) {
      const end = rest.indexOf('$$', displayAt + 2)
      if (end < 0) throw new Error(`unmatched $$ in: ${text.slice(0, 80)}`)
      if (displayAt > 0) {
        segments.push({ kind: 'text', value: rest.slice(0, displayAt) })
      }
      segments.push({
        kind: 'display',
        value: rest.slice(displayAt + 2, end).trim(),
      })
      rest = rest.slice(end + 2)
      continue
    }
    const end = rest.indexOf('$', inlineAt + 1)
    if (end < 0) throw new Error(`unmatched $ in: ${text.slice(0, 80)}`)
    if (inlineAt > 0) {
      segments.push({ kind: 'text', value: rest.slice(0, inlineAt) })
    }
    segments.push({ kind: 'inline', value: rest.slice(inlineAt + 1, end) })
    rest = rest.slice(end + 1)
  }
  return segments
}

/** Render one content string to safe HTML (math + escaped text). */
export function renderMathText(text: string): string {
  return splitMath(text)
    .map((segment) => {
      if (segment.kind === 'text') return escapeHtml(segment.value)
      if (segment.kind === 'inline') return renderTex(segment.value, false)
      return `<span class="math-display">${renderTex(segment.value, true)}</span>`
    })
    .join('')
}

/** Every TeX formula in a string (for the strict gate). */
export function formulasIn(text: string): Array<{
  tex: string
  display: boolean
}> {
  return splitMath(text)
    .filter((s) => s.kind !== 'text')
    .map((s) => ({ tex: s.value, display: s.kind === 'display' }))
}
