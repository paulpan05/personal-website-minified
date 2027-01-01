import {
  LITERATURE_MODULES,
  LITERATURE_PROMPTS,
  LITERATURE_RUBRICS,
  literatureModuleByCode,
  modulesForSection,
  sectionOfModule,
} from '@/lib/literature/content'
import { literatureLectureFor } from '@/lib/literature/lecture'
import { LITERATURE_SECTIONS } from '@/lib/literature/sections'
import type {
  LitModule,
  LitModuleSummary,
  LiteratureHomeData,
  LiteratureModuleNav,
  LiteratureSectionData,
} from '@/lib/literature/types'

/**
 * Server-side view models for Literature client components. Pages
 * build these and pass them as props so LiteratureApp never
 * imports the full content modules (Worker bundle duplication —
 * see LitModuleSummary in types.ts).
 */

export function litModuleSummary(m: LitModule): LitModuleSummary {
  return {
    code: m.code,
    slug: m.slug,
    title: m.title,
    question: m.question,
    hours: m.hours,
    accelerated: m.accelerated,
    sectionSlug: sectionOfModule(m)?.slug ?? '',
  }
}

export function literatureHomeData(): LiteratureHomeData {
  const accelerated = LITERATURE_MODULES.filter((m) => m.accelerated)
  return {
    total: LITERATURE_MODULES.length,
    normalHours: LITERATURE_MODULES.reduce((a, m) => a + m.hours, 0),
    acceleratedCount: accelerated.length,
    acceleratedHours: accelerated.reduce((a, m) => a + m.hours, 0),
    sections: LITERATURE_SECTIONS.map((def) => ({
      slug: def.slug,
      title: def.title,
      modules: modulesForSection(def.slug).map(litModuleSummary),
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
    modules: modulesForSection(slug).map(litModuleSummary),
  }
}

export function literatureModuleNav(m: LitModule): LiteratureModuleNav {
  const def = sectionOfModule(m)
  const idx = LITERATURE_MODULES.findIndex((x) => x.code === m.code)
  const prev = idx > 0 ? LITERATURE_MODULES[idx - 1] : null
  const next =
    idx >= 0 && idx + 1 < LITERATURE_MODULES.length
      ? LITERATURE_MODULES[idx + 1]
      : null
  return {
    section: def ? { slug: def.slug, title: def.title } : null,
    prev: prev ? litModuleSummary(prev) : null,
    next: next ? litModuleSummary(next) : null,
    prereqs: m.prereqs.map((code) => {
      const p = literatureModuleByCode(code)
      return {
        code,
        href: p
          ? `/literature/${sectionOfModule(p)?.slug}/${p.slug}`
          : null,
      }
    }),
  }
}

export function literatureModulePractice(m: LitModule) {
  return {
    prompt: LITERATURE_PROMPTS.find((p) => p.id === m.practice.id) ?? null,
    rubric:
      LITERATURE_RUBRICS.find((r) => r.promptId === m.practice.id) ?? null,
    lecture: literatureLectureFor(m.slug) ?? null,
  }
}
