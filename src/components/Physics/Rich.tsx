import 'katex/dist/katex.min.css'
import type { PhysicsSourceRef } from '@/lib/physics/types'
import { physicsCitationLabel } from '@/lib/physics/sources'
import { equationHtml, inlineHtml } from '@/lib/physics/math'

/**
 * Server-rendered Physics rich text: prose with inline `$...$`
 * math becomes KaTeX HTML+MathML here, on the server, so client
 * islands receive finished HTML and the browser never ships
 * KaTeX or the content corpus.
 */
export function RichText({
  text,
  className,
  as: Tag = 'p',
}: {
  text: string
  className?: string
  as?: 'p' | 'span' | 'div' | 'li'
}) {
  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: inlineHtml(text) }}
    />
  )
}

/** Inline math HTML for client-island props (cards/quiz/practice). */
export function richHtml(text: string): string {
  return inlineHtml(text)
}

/** Display equation, horizontally scrollable on narrow screens. */
export function Equation({ tex }: { tex: string }) {
  return (
    <div
      className="physics-equation"
      dangerouslySetInnerHTML={{ __html: equationHtml(tex) }}
    />
  )
}

/** Source citations for a unit/item, linked to the sources page. */
export function CitationLine({ refs }: { refs: PhysicsSourceRef[] }) {
  if (refs.length === 0) return null
  return (
    <p className="physics-citations">
      Sources:{' '}
      {refs.map((ref, i) => (
        <span key={`${ref.id}-${i}`}>
          {i > 0 ? '; ' : ''}
          <a href={`/physics/sources#${ref.id}`}>
            {physicsCitationLabel(ref)}
          </a>
        </span>
      ))}
    </p>
  )
}

/** Citation labels as plain text for client-island props. */
export function citationLabels(refs: PhysicsSourceRef[]): string[] {
  return refs.map((ref) => physicsCitationLabel(ref))
}
