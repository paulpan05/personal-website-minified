import type { Metadata } from 'next'
import { SITE_OG_IMAGE } from '@/lib/site'
import { LIBRARY_LANGUAGE_LABELS, isLibraryLanguage, libraryFamily } from '@/lib/study/library'
import {
  GPU_PLATFORM_LABELS,
  gpuPlatformFamily,
  isGpuPlatform,
} from '@/lib/study/gpu/platforms'

/**
 * Titles and social metadata for study pages (server-side). Names
 * come from content data and label maps — never from title-casing
 * a slug ("Cuda", "Webgpu"); an unknown value adds nothing.
 */

type Param = string | string[] | undefined

const TAB_LABELS: Record<string, string> = {
  today: 'Today',
  learn: 'Learn',
  cards: 'Flashcards',
  quiz: 'Quiz',
  practice: 'Practice',
  reference: 'Reference',
  visualize: 'Visualize',
}

/**
 * Unique document title for a section page from its query state
 * (F-66): tabs, units, families, languages, and platforms were all
 * indistinguishable in browser history/tabs. Canonical stays the
 * bare route; only the title varies.
 */
export function sectionPageTitle(
  sectionLabel: string,
  params: {
    tab?: Param
    unit?: Param
    scope?: Param
    family?: Param
    language?: Param
    platform?: Param
  },
  units: ReadonlyArray<{ id: string; title: string }> = [],
): string {
  const one = (value: Param) => (Array.isArray(value) ? value[0] : value) ?? ''
  const tab = one(params.tab)
  const unitId = tab === 'quiz' ? one(params.scope) : one(params.unit)
  const familyId = one(params.family)
  const platform = one(params.platform)
  const language = one(params.language)
  const family = isGpuPlatform(platform)
    ? gpuPlatformFamily(familyId)
    : (libraryFamily(familyId) ?? gpuPlatformFamily(familyId))
  const parts = [
    units.find((u) => u.id === unitId)?.title,
    family?.title,
    isGpuPlatform(platform) ? GPU_PLATFORM_LABELS[platform] : undefined,
    isLibraryLanguage(language) ? LIBRARY_LANGUAGE_LABELS[language] : undefined,
    TAB_LABELS[tab],
  ].filter((part): part is string => Boolean(part))
  return [...parts, sectionLabel, 'Study Hub'].join(' — ')
}

/**
 * Per-page title/description/Open Graph. `path` stays relative so
 * canonical and og:url resolve against the layout's host-derived
 * metadataBase (both study domains).
 */
export function studyMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    manifest: '/manifest.webmanifest',
    robots: { index: false, follow: false },
    alternates: { canonical: path },
    ...socialMetadata({ title, description, path }),
  }
}

export function socialMetadata({
  title,
  description,
  path,
  manifest,
}: {
  title: string
  description: string
  path: string
  manifest?: string
}): Pick<Metadata, 'openGraph' | 'twitter' | 'manifest'> {
  return {
    ...(manifest ? { manifest } : {}),
    openGraph: {
      title,
      description,
      url: path,
      type: 'website',
      images: [SITE_OG_IMAGE],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: [SITE_OG_IMAGE.url],
    },
  }
}

/** PWA manifest for a shared auth/privacy surface. */
export function surfaceManifest(surface: string): string {
  return surface === 'history' ? '/manifest-history.json' : '/manifest.webmanifest'
}

/**
 * Art page metadata: public but noindex, manifest-art, canonical
 * relative to the serving art host (layout metadataBase).
 */
export function artMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    manifest: '/manifest-art.json',
    robots: { index: false, follow: false },
    alternates: { canonical: path },
    ...socialMetadata({ title, description, path, manifest: '/manifest-art.json' }),
  }
}
