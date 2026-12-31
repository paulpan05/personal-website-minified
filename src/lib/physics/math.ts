import katex from 'katex'

/**
 * Server-side KaTeX rendering for Physics. Strict mode: an
 * unsupported command throws at render/build time, never raw TeX
 * to a reader. Output is htmlAndMathml so assistive tech gets
 * MathML. The gates script renders every equation and inline span
 * in the corpus the same way, so a content edit that breaks
 * typesetting fails before deploy.
 *
 * Inline math in prose is $...$-delimited; everything outside the
 * delimiters is HTML-escaped here, so the returned string is safe
 * to inject for our own authored content.
 */

function renderTex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    output: 'htmlAndMathml',
    strict: true,
    trust: false,
    throwOnError: true,
  })
}

/** Display equation (TeX without delimiters) -> HTML. */
export function equationHtml(tex: string): string {
  return renderTex(tex, true)
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Prose with $...$ inline math -> HTML string. */
export function inlineHtml(text: string): string {
  const parts = text.split('$')
  if (parts.length % 2 === 0) {
    throw new Error(`physics: unpaired $ in prose: ${text.slice(0, 80)}`)
  }
  return parts
    .map((part, i) =>
      i % 2 === 1 ? renderTex(part, false) : escapeHtml(part),
    )
    .join('')
}

/** Plain-text view (metadata, aria labels): math kept as TeX text. */
export function plainText(text: string): string {
  return text.replace(/\$/g, '')
}
