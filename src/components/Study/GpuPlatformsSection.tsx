'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { recordVisit } from '@/lib/study/last-visit'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import {
  formatLectureTime,
  gpuPlatformLecturesFor,
} from '@/lib/study/lectures'
import { useVideoMetadataState } from '@/lib/study/use-video-metadata'
import {
  GPU_PLATFORMS,
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_DESCRIPTORS,
  GPU_PLATFORM_LABELS,
  gpuPlatformFamily,
  gpuPlatformFileUrl,
  gpuPlatformUnitId,
  isGpuPlatform,
  type GpuPlatform,
  type GpuPlatformReferenceTable,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'
import type { GpuPlatformsContent } from '@/lib/study/types'
import LibraryAssessment from '@/components/Study/LibraryAssessment'
import ReferenceSources from '@/components/Study/ReferenceSources'


function GuaranteeBadge({ guarantee }: { guarantee: string }) {
  return (
    <span className={`study-lib-guarantee is-${guarantee}`}>{guarantee}</span>
  )
}

function TableRows({ title, rows }: { title: string; rows: GpuPlatformTableRow[] }) {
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
              <th scope="col">Cost</th>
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

function ReferenceTable({ table }: { table: GpuPlatformReferenceTable }) {
  const { entry } = table
  return (
    <div className="study-lib-reference">
      <h3>
        Reference — {entry.platform}
        {table.support !== 'supported' ? ` (${table.support})` : ''}
      </h3>
      <p>
        <strong>Facility:</strong> <code>{entry.facility}</code>
      </p>
      <h4>Imports / includes</h4>
      <pre className="study-lib-code">{entry.imports.join('\n')}</pre>
      <p className="study-unit-meta">{entry.versions}</p>
      <TableRows title="Constructions / setup" rows={entry.constructions} />
      <TableRows title="Calls / dispatch" rows={entry.operations} />
      <TableRows title="Internals / execution model" rows={entry.internals} />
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
 * GPU Platforms: topic families × platform tracks (CUDA, Metal,
 * WebGPU, HIP, Vulkan, Direct3D, Triton, and
 * SYCL), the Language Library
 * shape. All tracks always surface — separate videos/tables per platform, no
 * toggle or filter hiding tracks. Family detail reuses
 * LecturePlayer (progress keyed gpu-platforms/<family>/<platform>)
 * and renders the bundled reference table plus per-family×platform
 * cards/quiz.
 */
export default function GpuPlatformsSection({
  content,
  unitTitles,
}: {
  content: GpuPlatformsContent
  /** GPU unit titles for related-unit links (hub metadata). */
  unitTitles: Record<string, string>
}) {
  const {
    tables: GPU_PLATFORM_TABLES,
    cards: GPU_PLATFORM_CARDS,
    quiz: GPU_PLATFORM_QUIZ,
  } = content
  const unitTitle = (unitId: string): string => unitTitles[unitId] ?? unitId
  const router = useRouter()
  const searchParams = useSearchParams()
  const platforms = GPU_PLATFORMS
  const { metadata: videoMetadata, error: metadataError, retry: retryMetadata } =
    useVideoMetadataState()

  const familyId = searchParams.get('family') ?? ''
  const family = gpuPlatformFamily(familyId)
  const platformParam = searchParams.get('platform') ?? ''
  const detailPlatform: GpuPlatform | null =
    family && isGpuPlatform(platformParam)
      ? platformParam
      : family
        ? (platforms.find((p) =>
            gpuPlatformLecturesFor(videoMetadata, family.id, p),
          ) ?? platforms[0])
        : null

  const visitPlatform = isGpuPlatform(platformParam) ? platformParam : undefined
  useEffect(() => {
    recordVisit({
      section: 'gpu-platforms',
      family: family?.id,
      platform: visitPlatform,
      title: family
        ? visitPlatform
          ? `${family.title} · ${GPU_PLATFORM_LABELS[visitPlatform]}`
          : family.title
        : undefined,
    })
  }, [family, visitPlatform])

  if (family && detailPlatform) {
    const lectures = gpuPlatformLecturesFor(
      videoMetadata,
      family.id,
      detailPlatform,
    )
    const table = GPU_PLATFORM_TABLES[family.id]?.[detailPlatform]
    return (
      <div className="study-study">
        <p>
          <Link href="/gpu/platforms">← All GPU platform families</Link>
          {' · '}
          <Link href="/gpu">Vendor-neutral GPU concepts</Link>
        </p>
        <article className="study-lib-detail">
          <h2>{family.title}</h2>
          <p>{family.blurb}</p>
          <p className="study-unit-meta">
            {GPU_PLATFORM_LABELS[detailPlatform]} —{' '}
            {GPU_PLATFORM_DESCRIPTORS[detailPlatform]}
          </p>
          <div
            className="study-lib-picker"
            role="group"
            aria-label="Platform track for this family"
          >
            {platforms.map((platform) => {
              const available = gpuPlatformLecturesFor(
                videoMetadata,
                family.id,
                platform,
              )
              const support =
                GPU_PLATFORM_TABLES[family.id]?.[platform]?.support
              return (
                <button
                  key={platform}
                  type="button"
                  aria-pressed={platform === detailPlatform}
                  className={
                    platform === detailPlatform
                      ? 'study-lecture-tier is-active'
                      : 'study-lecture-tier'
                  }
                  onClick={() =>
                    router.push(
                      `/gpu/platforms?family=${family.id}&platform=${platform}`,
                    )
                  }
                >
                  {GPU_PLATFORM_LABELS[platform]}
                  {support && support !== 'supported' ? ` · ${support}` : ''}
                  {available || videoMetadata === null ? '' : ' · generating'}
                </button>
              )
            })}
          </div>
          <div className="study-video-slot">
            <h3>{GPU_PLATFORM_LABELS[detailPlatform]} lectures</h3>
            {lectures ? (
              <LecturePlayer
                section="gpu"
                unitId={family.id}
                title={`${family.title}, ${GPU_PLATFORM_LABELS[detailPlatform]}`}
                lectures={lectures}
                fileUrl={(file) =>
                  gpuPlatformFileUrl(family.id, detailPlatform, file)
                }
                progressItemId={`gpu-platforms:${family.id}:${detailPlatform}`}
                mediaScope={`gpu-platform:${family.id}:${detailPlatform}`}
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
                ◐ {GPU_PLATFORM_LABELS[detailPlatform]} videos for this
                family are still generating. No placeholder player — check
                back after the next batch uploads.
              </p>
            )}
          </div>
          {table ? (
            <ReferenceTable table={table} />
          ) : (
            <p className="study-video-empty">
              ◐ Reference table for {GPU_PLATFORM_LABELS[detailPlatform]}{' '}
              arrives with its videos.
            </p>
          )}
          <p className="study-unit-meta">
            Practice scope: flashcards and quiz below cover only the{' '}
            {GPU_PLATFORM_LABELS[detailPlatform]} track for this
            family — other platforms have their own decks on their
            track pages.
          </p>
          <LibraryAssessment
            key={gpuPlatformUnitId(family.id, detailPlatform)}
            practiceScope={detailPlatform}
            familyId={gpuPlatformUnitId(family.id, detailPlatform)}
            section="gpu-platforms"
            allCards={GPU_PLATFORM_CARDS}
            allQuiz={GPU_PLATFORM_QUIZ}
            scopeLabel="GPU platform"
          />
          <h3>Related concept units</h3>
          <ul>
            {family.relatedUnits.map((unitId) => (
              <li key={unitId}>
                <Link href={`/gpu?tab=learn&unit=${unitId}`}>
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
      <p>
        Separate tracks per platform — CUDA, Metal, WebGPU,
        HIP, Vulkan, Direct3D (Windows-only), Triton, and
        SYCL are never combined. Track names are the platform
        API only; kernel language, IR, runtime, and ML library
        are named inside each unit. Every track is always shown.
        Concepts first in{' '}
        <Link href="/gpu">vendor-neutral GPU concepts</Link>; this
        section is the per-platform API surface from official
        documentation and specifications, with guarantee labels on
        the reference-table rows (prose summaries are sourced but
        not badged claim by claim).{' '}
        {GPU_PLATFORM_FAMILIES.length} families × {platforms.length}{' '}
        platforms, {GPU_PLATFORM_CARDS.length} cards,{' '}
        {GPU_PLATFORM_QUIZ.length} quiz questions (counts derived from
        the reference tables).
      </p>
      <p className="study-callout">
        Start here:{' '}
        <Link href={`/gpu/platforms?family=${GPU_PLATFORM_FAMILIES[0].id}`}>
          {GPU_PLATFORM_FAMILIES[0].title}
        </Link>{' '}
        — or pick any family below.
        {metadataError ? (
          <>
            {' '}
            Lecture list failed to load.{' '}
            <button type="button" onClick={retryMetadata}>Retry</button>
          </>
        ) : null}
      </p>
      <div className="study-hub-grid">
        {GPU_PLATFORM_FAMILIES.map((fam) => (
          <article className="study-hub-card" key={fam.id}>
            <h2>
              <Link href={`/gpu/platforms?family=${fam.id}`}>{fam.title}</Link>
            </h2>
            <p>{fam.blurb}</p>
            <ul className="study-lib-availability">
              {platforms.map((platform) => {
                const lectures = gpuPlatformLecturesFor(
                  videoMetadata,
                  fam.id,
                  platform,
                )
                const support =
                  GPU_PLATFORM_TABLES[fam.id]?.[platform]?.support
                return (
                  <li key={platform}>
                    <Link
                      href={`/gpu/platforms?family=${fam.id}&platform=${platform}`}
                    >
                      {GPU_PLATFORM_LABELS[platform]}
                    </Link>{' '}
                    <span className="study-unit-meta">
                      {support && support !== 'supported'
                        ? `${support} · `
                        : ''}
                      {lectures ? (
                        <>
                          Short{' '}
                          {formatLectureTime(lectures.short?.durationSec ?? 0)}
                          {' · '}Deep-dive{' '}
                          {formatLectureTime(lectures.deep?.durationSec ?? 0)}
                        </>
                      ) : videoMetadata === null ? (
                        '…'
                      ) : (
                        'generating'
                      )}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="study-unit-meta">
              Concepts:{' '}
              {fam.relatedUnits.map((unitId, i) => (
                <span key={unitId}>
                  {i > 0 ? ' · ' : ''}
                  <Link href={`/gpu?tab=learn&unit=${unitId}`}>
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
