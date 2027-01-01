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

/**
 * Every TeX formula in a string (for the strict gate). Code
 * blocks (fenced / "Model code:") are literal code, not math, so
 * a $ inside code is not a formula. splitRichBlocks is defined
 * below; function declarations hoist.
 */
export function formulasIn(text: string): Array<{
  tex: string
  display: boolean
}> {
  const prose = splitRichBlocks(text)
    .filter((b) => b.kind === 'prose')
    .map((b) => b.text)
    .join('\n')
  return splitMath(prose)
    .filter((s) => s.kind !== 'text')
    .map((s) => ({ tex: s.value, display: s.kind === 'display' }))
}

/**
 * Rich block text for model solutions (and any prose that may
 * carry markdown-ish structure): fenced ```lang code blocks and
 * unfenced "Model code:" blocks render as <pre><code> with
 * indentation preserved, blank lines split paragraphs, simple
 * "- "/"1. " lines become lists, "# " lines become subheadings,
 * and inline `code` / **bold** in prose render as such. Math
 * segments always go through KaTeX; markdown markers inside
 * $...$ (e.g. $V^{**}$) are never treated as markup. Code block
 * contents are escaped verbatim — $ inside code stays literal.
 */

const FENCE_RE = /^```([A-Za-z0-9_+-]*)\s*$/

interface RichBlock {
  kind: 'prose' | 'code'
  language?: string
  text: string
}

/** Split rich text into prose/code blocks (fences + Model code:). */
export function splitRichBlocks(text: string): RichBlock[] {
  const blocks: RichBlock[] = []
  const lines = text.split('\n')
  let prose: string[] = []
  const flushProse = () => {
    const joined = prose.join('\n').trim()
    if (joined) blocks.push({ kind: 'prose', text: joined })
    prose = []
  }
  for (let i = 0; i < lines.length; i++) {
    const fence = FENCE_RE.exec(lines[i].trim())
    if (fence) {
      flushProse()
      const code: string[] = []
      i++
      while (i < lines.length && !FENCE_RE.test(lines[i].trim())) {
        code.push(lines[i])
        i++
      }
      // i is the closing fence (or past the end if unterminated —
      // still render what was given rather than dropping it).
      blocks.push({
        kind: 'code',
        language: fence[1] || undefined,
        text: code.join('\n').replace(/\n+$/, ''),
      })
      continue
    }
    if (/^Model code:\s*$/.test(lines[i].trim())) {
      flushProse()
      const code: string[] = []
      i++
      while (
        i < lines.length &&
        !/^Expected output:/.test(lines[i].trim())
      ) {
        code.push(lines[i])
        i++
      }
      i-- // outer loop advances past the Expected output line
      blocks.push({
        kind: 'code',
        language: 'python',
        text: code.join('\n').replace(/\n+$/, ''),
      })
      continue
    }
    prose.push(lines[i])
  }
  flushProse()
  return blocks
}

/** Inline `code` and **bold** within a non-math text segment. */
function renderInlineMarkdown(text: string): string {
  const parts = text.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g)
  return parts
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`
      }
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return `<strong>${escapeHtml(part.slice(2, -2))}</strong>`
      }
      return escapeHtml(part)
    })
    .join('')
}

function renderRichProse(text: string): string {
  const html: string[] = []
  for (const chunk of text.split(/\n{2,}/)) {
    const lines = chunk.split('\n').filter((l) => l.trim().length > 0)
    if (lines.length === 0) continue
    let list: { ordered: boolean; items: string[] } | null = null
    let paragraph: string[] = []
    const flushList = () => {
      if (!list) return
      const tag = list.ordered ? 'ol' : 'ul'
      html.push(
        `<${tag}>${list.items
          .map((item) => `<li>${renderInlineRich(item)}</li>`)
          .join('')}</${tag}>`,
      )
      list = null
    }
    const flushParagraph = () => {
      if (paragraph.length === 0) return
      html.push(`<p>${renderInlineRich(paragraph.join(' '))}</p>`)
      paragraph = []
    }
    for (const line of lines) {
      const trimmed = line.trim()
      const heading = /^#{1,6}\s+(.*)$/.exec(trimmed)
      const bullet = /^[-*]\s+(.*)$/.exec(trimmed)
      const numbered = /^\d+[.)]\s+(.*)$/.exec(trimmed)
      if (heading) {
        flushList()
        flushParagraph()
        html.push(`<h5>${renderInlineRich(heading[1])}</h5>`)
      } else if (bullet || numbered) {
        flushParagraph()
        const ordered = Boolean(numbered)
        if (!list || list.ordered !== ordered) {
          flushList()
          list = { ordered, items: [] }
        }
        list.items.push((bullet ?? numbered)![1])
      } else {
        flushList()
        paragraph.push(trimmed)
      }
    }
    flushList()
    flushParagraph()
  }
  return html.join('')
}

/** Inline rich text: KaTeX for math, markdown markers in prose. */
function renderInlineRich(text: string): string {
  return splitMath(text)
    .map((segment) => {
      if (segment.kind === 'text') return renderInlineMarkdown(segment.value)
      if (segment.kind === 'inline') return renderTex(segment.value, false)
      return `<span class="math-display">${renderTex(segment.value, true)}</span>`
    })
    .join('')
}

/** Render model-solution style text to block HTML. */
export function renderRichText(text: string): string {
  return splitRichBlocks(text)
    .map((block) => {
      if (block.kind === 'prose') return renderRichProse(block.text)
      const label = block.language
        ? `<span class="math-eyebrow">${escapeHtml(block.language)}</span>`
        : ''
      return `<div class="math-solution-code">${label}<pre><code>${escapeHtml(block.text)}</code></pre></div>`
    })
    .join('')
}

/**
 * Plain-text form for contexts that cannot typeset (metadata,
 * player titles): math delimiters drop and common TeX commands
 * flatten to readable text instead of leaking raw TeX.
 */
export function plainMathText(text: string): string {
  return splitRichBlocks(text)
    .map((block) => {
      if (block.kind === 'code') return block.text
      return splitMath(block.text)
        .map((segment) => {
          if (segment.kind === 'text') {
            return segment.value.replaceAll('`', '').replaceAll('**', '')
          }
          return segment.value
            .replace(/\\mathbb\{([A-Za-z])\}/g, '$1')
            .replace(/\\(?:mathbf|mathrm|text|operatorname)\{([^}]*)\}/g, '$1')
            .replace(/\\ldots|\\dots/g, '…')
            .replace(/\\ge(?![a-zA-Z])/g, '≥')
            .replace(/\\le(?![a-zA-Z])/g, '≤')
            .replace(/\\ne(?![a-zA-Z])/g, '≠')
            .replace(/\\times(?![a-zA-Z])/g, '×')
            .replace(/\\pi(?![a-zA-Z])/g, 'π')
            .replace(/\\infty(?![a-zA-Z])/g, '∞')
            .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
            .replace(/\\bar\s*([A-Za-z])/g, '$1̄')
            .replace(/[{}\\]/g, '')
            .replace(/\s+/g, ' ')
            .trim()
        })
        .join('')
    })
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** First sentence, without splitting inside $...$ math. */
export function firstSentence(text: string): string {
  let inMath = false
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '$') {
      inMath = !inMath
      continue
    }
    if (!inMath && text[i] === '.' && (i + 1 === text.length || text[i + 1] === ' ')) {
      // Skip abbreviations/decimals like "e.g." mid-sentence is
      // rare in entries; a period after a single letter followed
      // by a lowercase word is not a sentence end.
      const next = text.slice(i + 2).trimStart()
      if (/^[a-z]/.test(next)) continue
      return text.slice(0, i + 1)
    }
  }
  return text
}
