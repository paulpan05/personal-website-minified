'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import { formatLectureTime, libraryLecturesFor } from '@/lib/study/lectures'
import { useVideoMetadata } from '@/lib/study/use-video-metadata'
import {
  LIBRARY_FAMILIES,
  LIBRARY_LANGUAGES,
  LIBRARY_LANGUAGE_LABELS,
  isLibraryLanguage,
  libraryFamily,
  libraryFileUrl,
  type LibraryLanguage,
  type LibraryReferenceTable,
  type LibraryTableRow,
} from '@/lib/study/library'
import { LIBRARY_TABLES } from '@/lib/study/library-tables'
import { DSA_UNITS } from '@/lib/dsa/content'
import LibraryAssessment from '@/components/Study/LibraryAssessment'

function unitTitle(unitId: string): string {
  return DSA_UNITS.find((u) => u.id === unitId)?.title ?? unitId
}

function GuaranteeBadge({ guarantee }: { guarantee: string }) {
  return (
    <span className={`study-lib-guarantee is-${guarantee}`}>{guarantee}</span>
  )
}

function TableRows({ title, rows }: { title: string; rows: LibraryTableRow[] }) {
  if (rows.length === 0) return null
  return (
    <>
      <h5>{title}</h5>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th scope="col">Operation</th>
              <th scope="col">Complexity</th>
              <th scope="col">Guarantee</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={`${row.op}-${i}`}>
                <td>
                  <code>{row.op}</code>
                </td>
                <td>{row.complexity}</td>
                <td>
                  <GuaranteeBadge guarantee={row.guarantee} />
                </td>
                <td>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function ReferenceTable({ table }: { table: LibraryReferenceTable }) {
  const { entry } = table
  return (
    <div className="study-lib-reference">
      <h4>Reference — {entry.language}</h4>
      <p>
        <strong>Facility:</strong> <code>{entry.facility}</code>
        {entry.topByDefault ? (
          <>
            {' '}
            · <strong>Top by default:</strong> {entry.topByDefault}
          </>
        ) : null}
      </p>
      <h5>Imports</h5>
      <pre className="study-lib-code">{entry.imports.join('\n')}</pre>
      <p className="study-unit-meta">{entry.versions}</p>
      <TableRows title="Constructions" rows={entry.constructions} />
      <TableRows title="Calls" rows={entry.operations} />
      <TableRows title="Internals" rows={entry.internals} />
      <h5>Order semantics</h5>
      <p>{entry.orderSemantics}</p>
      <h5>Pitfalls</h5>
      <ul>
        {entry.pitfalls.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <h5>Idiom</h5>
      <p>{entry.idiom}</p>
      <h5>Sources</h5>
      <ul>
        {entry.sources.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="study-unit-meta">
        Guarantee labels:{' '}
        {Object.entries(table.guaranteeLegend)
          .map(([k, v]) => `${k} = ${v}`)
          .join('; ')}
        .
      </p>
      {table.snippetVerification && (
        <p className="study-unit-meta">
          Snippet verification: {table.snippetVerification}
        </p>
      )}
    </div>
  )
}

/**
 * Language library: standard-library families × judge languages.
 * All five languages always surface (separate videos per language,
 * no filter). Family detail reuses
 * LecturePlayer (progress keyed library/<family>/<language>) and
 * renders the bundled reference table.
 */
export default function LibrarySection() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const languages = LIBRARY_LANGUAGES
  const videoMetadata = useVideoMetadata()

  const familyId = searchParams.get('family') ?? ''
  const family = libraryFamily(familyId)
  const languageParam = searchParams.get('language') ?? ''
  const detailLanguage: LibraryLanguage | null =
    family && isLibraryLanguage(languageParam)
      ? languageParam
      : family
        ? (languages.find((l) => libraryLecturesFor(videoMetadata, family.id, l)) ??
          languages[0])
        : null

  if (family && detailLanguage) {
    const lectures = libraryLecturesFor(videoMetadata, family.id, detailLanguage)
    const table = LIBRARY_TABLES[family.id]?.[detailLanguage]
    return (
      <div className="study-study">
        <p>
          <Link href="/library">← All library families</Link>
        </p>
        <article className="study-lib-detail">
          <h2>{family.title}</h2>
          <p>{family.blurb}</p>
          <div
            className="study-lib-picker"
            role="group"
            aria-label="Language for this family"
          >
            {languages.map((language) => {
              const available = libraryLecturesFor(videoMetadata, family.id, language)
              return (
                <button
                  key={language}
                  type="button"
                  aria-pressed={language === detailLanguage}
                  className={
                    language === detailLanguage
                      ? 'study-lecture-tier is-active'
                      : 'study-lecture-tier'
                  }
                  onClick={() =>
                    router.push(
                      `/library?family=${family.id}&language=${language}`,
                    )
                  }
                >
                  {LIBRARY_LANGUAGE_LABELS[language]}
                  {available || videoMetadata === null ? '' : ' · generating'}
                </button>
              )
            })}
          </div>
          <div className="study-video-slot">
            <h4>
              {LIBRARY_LANGUAGE_LABELS[detailLanguage]} lectures
            </h4>
            {lectures ? (
              <LecturePlayer
                section="dsa"
                unitId={family.id}
                lectures={lectures}
                fileUrl={(file) =>
                  libraryFileUrl(family.id, detailLanguage, file)
                }
                progressItemId={`library:${family.id}:${detailLanguage}`}
                mediaScope={`library:${family.id}:${detailLanguage}`}
              />
            ) : videoMetadata === null ? (
              <p className="study-video-empty">◐ Loading lecture videos…</p>
            ) : (
              <p className="study-video-empty">
                ◐ {LIBRARY_LANGUAGE_LABELS[detailLanguage]} videos for this
                family are still generating. No placeholder player — check
                back after the next batch uploads.
              </p>
            )}
          </div>
          {table ? (
            <ReferenceTable table={table} />
          ) : (
            <p className="study-video-empty">
              ◐ Reference table for{' '}
              {LIBRARY_LANGUAGE_LABELS[detailLanguage]} arrives with its
              videos.
            </p>
          )}
          <LibraryAssessment familyId={family.id} />
          <h4>Related DSA units</h4>
          <ul>
            {family.relatedUnits.map((unitId) => (
              <li key={unitId}>
                <Link href={`/dsa?tab=learn&unit=${unitId}`}>
                  {unitTitle(unitId)}
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </div>
    )
  }

  return (
    <div className="study-study">
      <div className="study-hub-grid">
        {LIBRARY_FAMILIES.map((fam) => (
          <article className="study-hub-card" key={fam.id}>
            <h2>
              <Link href={`/library?family=${fam.id}`}>{fam.title}</Link>
            </h2>
            <p>{fam.blurb}</p>
            <ul className="study-lib-availability">
              {languages.map((language) => {
                const lectures = libraryLecturesFor(videoMetadata, fam.id, language)
                return (
                  <li key={language}>
                    <Link
                      href={`/library?family=${fam.id}&language=${language}`}
                    >
                      {LIBRARY_LANGUAGE_LABELS[language]}
                    </Link>{' '}
                    {lectures ? (
                      <span className="study-unit-meta">
                        short {formatLectureTime(lectures.short?.durationSec ?? 0)}
                        {' · '}deep{' '}
                        {formatLectureTime(lectures.deep?.durationSec ?? 0)}
                      </span>
                    ) : (
                      <span className="study-unit-meta">
                        {videoMetadata === null ? '…' : 'generating'}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
            <p className="study-unit-meta">
              Related:{' '}
              {fam.relatedUnits.map((unitId, i) => (
                <span key={unitId}>
                  {i > 0 ? ' · ' : ''}
                  <Link href={`/dsa?tab=learn&unit=${unitId}`}>
                    {unitTitle(unitId)}
                  </Link>
                </span>
              ))}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
