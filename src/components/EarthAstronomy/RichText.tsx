import katex from 'katex'
import 'katex/dist/katex.min.css'

/**
 * Plain content text with `$...$` math spans rendered server-side by
 * KaTeX (htmlAndMathml, strict — an unsupported command fails the
 * render rather than silently degrading). Everything outside math
 * spans renders as ordinary React text. Server component only.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) {
          const tex = part.slice(1, -1).replace(/\\\\/g, '\\')
          const html = katex.renderToString(tex, {
            output: 'htmlAndMathml',
            strict: true,
            throwOnError: true,
          })
          return (
            <span
              key={i}
              className="ea-math"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
