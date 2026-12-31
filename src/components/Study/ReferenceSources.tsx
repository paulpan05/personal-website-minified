import { linkReferenceSource } from '@/lib/study/reference-sources'

/** Source lines under a Library / GPU Platforms reference table. */
export default function ReferenceSources({ sources }: { sources: string[] }) {
  return (
    <>
      <h4>Sources</h4>
      <p className="study-unit-meta">
        A linked publisher name opens its documentation home; the page
        or section is named in the text. Lines without a link have no
        URL on record.
      </p>
      <ul>
        {sources.map((source) => {
          const link = linkReferenceSource(source)
          return (
            <li key={source}>
              {link ? (
                <>
                  {link.before}
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.linkText}
                  </a>
                  {link.after}
                </>
              ) : (
                source
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
