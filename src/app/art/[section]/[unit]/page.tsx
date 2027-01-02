import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ArtUnitPage } from '@/components/Art/ArtUnit'
import {
  ART_UNIT_INDEX,
  artSectionHref,
  artUnitHref,
  artUnitMeta,
  loadArtUnit,
} from '@/lib/art/content'
import { artImagesForUnit } from '@/lib/art/image-data'
import { artLectureFor } from '@/lib/art/lecture'
import { artSectionByNumber, artSectionBySlug } from '@/lib/art/sections'
import { loadArtSourceById } from '@/lib/art/sources'
import { assertArtHost } from '@/lib/study/host-guard'
import { artHomeHref } from '@/lib/study/hosts'
import { artMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; unit: string }>
}): Promise<Metadata> {
  const { section: sectionSlug, unit: unitId } = await params
  const meta = artUnitMeta(unitId)
  return artMetadata({
    title: meta ? `${meta.title} · Art` : 'Art',
    description: meta?.outcome ?? 'Visual art as a college survey.',
    path: `/art/${sectionSlug}/${unitId}`,
  })
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string; unit: string }>
}) {
  await assertArtHost()
  const { section: sectionSlug, unit: unitId } = await params
  const section = artSectionBySlug(sectionSlug)
  const meta = artUnitMeta(unitId)
  if (!section || !meta || meta.section !== section.number) notFound()
  const unit = await loadArtUnit(unitId)
  if (!unit) notFound()

  const citedIds = new Set<string>()
  const collect = (items: { sourceRefs?: { source: string }[] }[]) => {
    for (const item of items) {
      for (const ref of item.sourceRefs ?? []) citedIds.add(ref.source)
    }
  }
  collect(unit.study.flatMap((s) => s.bullets))
  collect(unit.cards)
  collect(unit.quiz)

  const sourceById = await loadArtSourceById()
  const sourceLabels: Record<string, string> = {}
  const references: { id: string; label: string; url?: string }[] = []
  for (const id of [...citedIds].sort()) {
    const source = sourceById.get(id)
    if (!source) continue
    sourceLabels[id] = `${source.author} (${source.year}), ${source.title}`
    references.push({
      id,
      label: `${source.author} (${source.year}). ${source.title}. ${source.publisher}. ${source.edition}.`,
      url: source.url,
    })
  }

  const prerequisites = unit.prerequisites.map((prereq) => {
    if (prereq.startsWith('section-')) {
      const n = Number(prereq.slice('section-'.length))
      const target = artSectionByNumber(n)
      return {
        label: target ? `Section ${n}: ${target.title}` : prereq,
        href: target ? artSectionHref(n) : null,
      }
    }
    const target = artUnitMeta(prereq)
    return {
      label: target?.title ?? prereq,
      href: target ? artUnitHref(target) : null,
    }
  })

  const index = ART_UNIT_INDEX.findIndex((u) => u.id === unitId)
  const prev = index > 0 ? ART_UNIT_INDEX[index - 1] : null
  const next =
    index >= 0 && index < ART_UNIT_INDEX.length - 1
      ? ART_UNIT_INDEX[index + 1]
      : null

  return (
    <ArtUnitPage
      unit={unit}
      sectionTitle={section.title}
      sectionHref={artSectionHref(section.number)}
      homeHref={artHomeHref((await headers()).get('host') ?? '')}
      sourceLabels={sourceLabels}
      references={references}
      images={await artImagesForUnit(unitId)}
      lecture={artLectureFor(unitId) ?? null}
      prerequisites={prerequisites}
      prev={prev}
      next={next}
      prevHref={prev ? artUnitHref(prev) : null}
      nextHref={next ? artUnitHref(next) : null}
    />
  )
}
