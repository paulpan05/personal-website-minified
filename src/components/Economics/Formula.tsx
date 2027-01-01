'use client'

import { useMemo, type ReactNode } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

/**
 * KaTeX formula rendering for Economics & Finance. This module is
 * imported only by the economics section wrapper, so KaTeX (JS +
 * CSS + fonts) bundles only on economics routes, never on Study
 * pages. Formulas render client-side from TeX source stored in
 * content data; the spoken form rides as the accessible label.
 */
export function Formula({
  tex,
  spoken,
  display = false,
}: {
  tex: string
  spoken?: string
  display?: boolean
}) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      }),
    [tex, display],
  )
  return (
    <span
      className={display ? 'econ-formula econ-formula-display' : 'econ-formula'}
      role="math"
      aria-label={spoken ?? tex}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

const INLINE_MATH_RE = /\\\((.+?)\\\)|\\\[(.+?)\\\]/g

/**
 * Rich text for reading/card/quiz strings: `\(...\)` inline math
 * and `\[...\]` display math render through KaTeX; everything else
 * is plain text. Delimiters are TeX-style, never bare `$`, so money
 * amounts in prose can never parse as math.
 */
export function economicsRichText(text: string): ReactNode {
  if (!text.includes('\\(') && !text.includes('\\[')) return text
  const parts: ReactNode[] = []
  let last = 0
  let key = 0
  for (const match of text.matchAll(INLINE_MATH_RE)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    const tex = match[1] ?? match[2] ?? ''
    parts.push(
      <Formula key={key++} tex={tex} display={match[2] !== undefined} />,
    )
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}
