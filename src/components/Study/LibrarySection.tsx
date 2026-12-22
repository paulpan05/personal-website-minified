'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import { useDraft } from '@/lib/study/use-draft'
import { formatLectureTime } from '@/lib/study/lectures'
import {
  LIBRARY_FAMILIES,
  LIBRARY_LANGUAGES,
  LIBRARY_LANGUAGE_LABELS,
  isLibraryLanguage,
  libraryFamily,
  libraryFileUrl,
  libraryLecturesFor,
  type LibraryLanguage,
  type LibraryReferenceTable,
  type LibraryTableRow,
} from '@/lib/study/library'
import { LIBRARY_TABLES } from '@/lib/study/library-tables'
import { DSA_UNITS } from '@/lib/dsa/content'

interface LibraryPrefs {
  languages: LibraryLanguage[]
}

const DEFAULT_PREFS: LibraryPrefs = { languages: [...LIBRARY_LANGUAGES] }

function chosenLanguages(prefs: LibraryPrefs | null | undefined): LibraryLanguage[] {
  const picked = (prefs?.languages ?? []).filter(isLibraryLanguage)
  return picked.length > 0 ? picked : [...LIBRARY_LANGUAGES]
}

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
 * Language picker (multi-select, persisted via drafts) filters every
 * list/detail so only chosen languages surface. Family detail reuses
 * LecturePlayer (progress keyed library/<family>/<language>) and
 * renders the bundled reference table.
 */
export default function LibrarySection() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const prefs = useDraft<LibraryPrefs>({
    kind: 'library-prefs',
    itemId: 'languages',
    initial: DEFAULT_PREFS,
  })
  const languages = chosenLanguages(prefs.value)

  const toggleLanguage = (language: LibraryLanguage) => {
    const next = languages.includes(language)
      ? languages.filter((l) => l !== language)
      : LIBRARY_LANGUAGES.filter(
          (l) => l === language || languages.includes(l),
        )
    if (next.length === 0) return // keep at least one language visible
    prefs.setValue({ languages: next })
  }

  const familyId = searchParams.get('family') ?? ''
  const family = libraryFamily(familyId)
  const languageParam = searchParams.get('language') ?? ''
  const detailLanguage: LibraryLanguage | null =
    family && isLibraryLanguage(languageParam) && languages.includes(languageParam)
      ? languageParam
      : family
        ? (languages.find((l) => libraryLecturesFor(family.id, l)) ??
          languages[0])
        : null

  const picker = (
    <div className="study-lib-picker" role="group" aria-label="Languages to show">
      <span className="study-unit-meta">Languages:</span>
      {LIBRARY_LANGUAGES.map((language) => (
        <button
          key={language}
          type="button"
          aria-pressed={languages.includes(language)}
          className={
            languages.includes(language)
              ? 'study-lecture-tier is-active'
              : 'study-lecture-tier'
          }
          onClick={() => toggleLanguage(language)}
        >
          {LIBRARY_LANGUAGE_LABELS[language]}
        </button>
      ))}
    </div>
  )

  if (family && detailLanguage) {
    const lectures = libraryLecturesFor(family.id, detailLanguage)
    const table = LIBRARY_TABLES[family.id]?.[detailLanguage]
    return (
      <div className="study-study">
        {picker}
        <p>
          <Link href="/study/library">← All library families</Link>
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
              const available = libraryLecturesFor(family.id, language)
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
                      `/study/library?family=${family.id}&language=${language}`,
                    )
                  }
                >
                  {LIBRARY_LANGUAGE_LABELS[language]}
                  {available ? '' : ' · generating'}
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
              />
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
          <h4>Related DSA units</h4>
          <ul>
            {family.relatedUnits.map((unitId) => (
              <li key={unitId}>
                <Link href={`/study/dsa?tab=learn&unit=${unitId}`}>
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
      {picker}
      <div className="study-hub-grid">
        {LIBRARY_FAMILIES.map((fam) => (
          <article className="study-hub-card" key={fam.id}>
            <h2>
              <Link href={`/study/library?family=${fam.id}`}>{fam.title}</Link>
            </h2>
            <p>{fam.blurb}</p>
            <ul className="study-lib-availability">
              {languages.map((language) => {
                const lectures = libraryLecturesFor(fam.id, language)
                return (
                  <li key={language}>
                    <Link
                      href={`/study/library?family=${fam.id}&language=${language}`}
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
                      <span className="study-unit-meta">generating</span>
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
                  <Link href={`/study/dsa?tab=learn&unit=${unitId}`}>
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
