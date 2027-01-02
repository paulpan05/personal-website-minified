import {
  LITERATURE_MODULE_META,
  literatureModuleMetaByCode,
  literaturePromptFor,
  literatureRubricFor,
  sectionOfModule,
} from '@/lib/literature/content'
import { literatureLectureFor } from '@/lib/literature/lecture'
import { LITERATURE_SECTIONS } from '@/lib/literature/sections'
import type {
  LitModule,
  LitModuleMeta,
  LitModuleSummary,
  LiteratureHomeData,
  LiteratureModuleNav,
  LiteratureSectionData,
} from '@/lib/literature/types'

/**
 * Server-side view models for Literature client components,
 * derived from module metadata (meta.ts) so hub/section/nav
 * never load the externalized corpus; only the module page
 * loads its section's full modules. Pages pass these as props
 * so LiteratureApp never imports content data.
 */

export function litModuleSummary(
  m: LitModuleMeta | LitModule,
): LitModuleSummary {
  return {
    code: m.code,
    slug: m.slug,
    title: m.title,
    question: m.question,
    hours: m.hours,
    accelerated: m.accelerated,
    sectionSlug:
      'sectionSlug' in m ? m.sectionSlug : (sectionOfModule(m)?.slug ?? ''),
  }
}

function modulesForSectionMeta(sectionSlug: string): LitModuleMeta[] {
  const def = LITERATURE_SECTIONS.find((s) => s.slug === sectionSlug)
  if (!def) return []
  return def.codes
    .map((code) => literatureModuleMetaByCode(code))
    .filter((m): m is LitModuleMeta => Boolean(m))
}

export function literatureHomeData(): LiteratureHomeData {
  const accelerated = LITERATURE_MODULE_META.filter((m) => m.accelerated)
  return {
    total: LITERATURE_MODULE_META.length,
    normalHours: LITERATURE_MODULE_META.reduce((a, m) => a + m.hours, 0),
    acceleratedCount: accelerated.length,
    acceleratedHours: accelerated.reduce((a, m) => a + m.hours, 0),
    sections: LITERATURE_SECTIONS.map((def) => ({
      slug: def.slug,
      title: def.title,
      modules: modulesForSectionMeta(def.slug).map(litModuleSummary),
    })),
  }
}

export function literatureSectionData(
  slug: string,
): LiteratureSectionData | null {
  const def = LITERATURE_SECTIONS.find((s) => s.slug === slug)
  if (!def) return null
  return {
    slug: def.slug,
    title: def.title,
    modules: modulesForSectionMeta(slug).map(litModuleSummary),
  }
}

export function literatureModuleNav(m: LitModule): LiteratureModuleNav {
  const def = sectionOfModule(m)
  const idx = LITERATURE_MODULE_META.findIndex((x) => x.code === m.code)
  const prev = idx > 0 ? LITERATURE_MODULE_META[idx - 1] : null
  const next =
    idx >= 0 && idx + 1 < LITERATURE_MODULE_META.length
      ? LITERATURE_MODULE_META[idx + 1]
      : null
  return {
    section: def ? { slug: def.slug, title: def.title } : null,
    prev: prev ? litModuleSummary(prev) : null,
    next: next ? litModuleSummary(next) : null,
    prereqs: m.prereqs.map((code) => {
      const p = literatureModuleMetaByCode(code)
      return {
        code,
        href: p ? `/literature/${p.sectionSlug}/${p.slug}` : null,
      }
    }),
  }
}

export function literatureModulePractice(m: LitModule) {
  return {
    prompt: literaturePromptFor(m),
    rubric: literatureRubricFor(m),
    lecture: literatureLectureFor(m.slug) ?? null,
  }
}
