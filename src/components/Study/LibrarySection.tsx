'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { recordVisit } from '@/lib/study/last-visit'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import { formatLectureTime, libraryLecturesFor } from '@/lib/study/lectures'
import { useVideoMetadataState } from '@/lib/study/use-video-metadata'
import {
  LIBRARY_FAMILIES,
  LIBRARY_LANGUAGES,
  LIBRARY_LANGUAGE_LABELS,
  isLibraryLanguage,
  libraryFamily,
  libraryFileUrl,
  snippetVerificationLabel,
  type LibraryLanguage,
  type LibraryReferenceTable,
  type LibraryTableRow,
} from '@/lib/study/library'
import type { LibraryContent } from '@/lib/study/types'
import LibraryAssessment from '@/components/Study/LibraryAssessment'
import ReferenceSources from '@/components/Study/ReferenceSources'


function GuaranteeBadge({ guarantee }: { guarantee: string }) {
  return (
    <span className={`study-lib-guarantee is-${guarantee}`}>{guarantee}</span>
  )
}

function TableRows({ title, rows }: { title: string; rows: LibraryTableRow[] }) {
  if (rows.length === 0) return null
  return (
    <>
      <h4>{title}</h4>
      <p className="study-table-hint">Table: scroll sideways to see all columns.</p>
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
  const verification = snippetVerificationLabel(table)
  return (
    <div className="study-lib-reference">
      <h3>Reference — {entry.language}</h3>
      {verification && (
        <p
          className={
            verification.unverified
              ? 'study-lib-verification is-unverified'
              : 'study-unit-meta'
          }
          role={verification.unverified ? 'note' : undefined}
        >
          {verification.text}
        </p>
      )}
      <p>
        <strong>Facility:</strong> <code>{entry.facility}</code>
        {entry.topByDefault ? (
          <>
            {' '}
            · <strong>Top by default:</strong> {entry.topByDefault}
          </>
        ) : null}
      </p>
      <h4>Imports</h4>
      <pre className="study-lib-code">{entry.imports.join('\n')}</pre>
      <p className="study-unit-meta">{entry.versions}</p>
      <TableRows title="Constructions" rows={entry.constructions} />
      <TableRows title="Calls" rows={entry.operations} />
      <TableRows title="Internals" rows={entry.internals} />
      <h4>Order semantics</h4>
      <p>{entry.orderSemantics}</p>
      <h4>Pitfalls</h4>
      <ul>
        {entry.pitfalls.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <h4>Idiom</h4>
      <p>{entry.idiom}</p>
      <ReferenceSources sources={entry.sources} />
      <p className="study-unit-meta">
        Guarantee labels:{' '}
        {Object.entries(table.guaranteeLegend)
          .map(([k, v]) => `${k} = ${v}`)
          .join('; ')}
        .
      </p>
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
export default function LibrarySection({
  content,
  unitTitles,
}: {
  content: LibraryContent
  /** DSA unit titles for related-unit links (hub metadata). */
  unitTitles: Record<string, string>
}) {
  const { tables: LIBRARY_TABLES, cards, quiz } = content
  const unitTitle = (unitId: string): string => unitTitles[unitId] ?? unitId
  const router = useRouter()
  const searchParams = useSearchParams()
  const languages = LIBRARY_LANGUAGES
  const { metadata: videoMetadata, error: metadataError, retry: retryMetadata } =
    useVideoMetadataState()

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

  const visitLanguage = isLibraryLanguage(languageParam) ? languageParam : undefined
  useEffect(() => {
    recordVisit({
      section: 'library',
      family: family?.id,
      language: visitLanguage,
      title: family
        ? visitLanguage
          ? `${family.title} · ${LIBRARY_LANGUAGE_LABELS[visitLanguage]}`
          : family.title
        : undefined,
    })
  }, [family, visitLanguage])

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
            <h3>
              {LIBRARY_LANGUAGE_LABELS[detailLanguage]} lectures
            </h3>
            {lectures ? (
              <LecturePlayer
                section="dsa"
                unitId={family.id}
                title={`${family.title}, ${LIBRARY_LANGUAGE_LABELS[detailLanguage]}`}
                lectures={lectures}
                fileUrl={(file) =>
                  libraryFileUrl(family.id, detailLanguage, file)
                }
                progressItemId={`library:${family.id}:${detailLanguage}`}
                mediaScope={`library:${family.id}:${detailLanguage}`}
              />
            ) : metadataError ? (
              <p className="study-video-empty" role="alert">
                Lecture list failed to load — videos may exist; this is
                a loading error, not a missing upload.{' '}
                <button type="button" onClick={retryMetadata}>Retry</button>
              </p>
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
          <p className="study-unit-meta">
            Practice scope: flashcards and quiz below are cross-language
            for this family — they cover all judge languages together,
            not only {LIBRARY_LANGUAGE_LABELS[detailLanguage]}. That is
            deliberate: the deck tests guarantee differences between
            languages.
          </p>
          <LibraryAssessment
            key={`${family.id}:${detailLanguage}`}
            familyId={family.id}
            practiceScope={detailLanguage}
            allCards={cards}
            allQuiz={quiz}
          />
          <h3>Related DSA units</h3>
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
      <p className="study-callout">
        Start here:{' '}
        <Link href={`/library?family=${LIBRARY_FAMILIES[0].id}`}>
          {LIBRARY_FAMILIES[0].title}
        </Link>{' '}
        — or pick any family below. Each family has lectures per
        language, a reference table, flashcards, and a quiz.
        {metadataError ? (
          <>
            {' '}
            Lecture list failed to load.{' '}
            <button type="button" onClick={retryMetadata}>Retry</button>
          </>
        ) : null}
      </p>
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
                        Short {formatLectureTime(lectures.short?.durationSec ?? 0)}
                        {' · '}Deep-dive{' '}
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
