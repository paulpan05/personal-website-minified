import { loadContentObject } from '../content-store'
import { STUDY_CONTENT_PIN } from './content-meta'
import type { StudySection } from './sections'
import type {
  ChecklistItem,
  LeadershipReferenceEntry,
  ExercisePublic,
  Flashcard,
  PracticePrompt,
  PromptRubric,
  QuizQuestion,
  SourceLink,
  StudyUnit,
} from './types'
import type {
  LibraryLanguage,
  LibraryReferenceTable,
} from './library'
import type {
  GpuPlatform,
  GpuPlatformReferenceTable,
} from './gpu/platforms'

/**
 * Full Study + DSA section content, loaded server-side one
 * section at a time from `public/study-content/` through the
 * Workers static-assets binding (see src/lib/content-store.ts),
 * NOT imported: importing the ~5 MB corpus — statically or via
 * dynamic per-section imports — bundles it into the single
 * Worker script and broke the 65,536 KiB upload limit.
 * Authoring source is typed TypeScript under content/study/ +
 * content/dsa/; scripts/generate-study-content.mjs emits the
 * JSON + the pin/hub metadata in content-meta.ts together.
 * `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /study-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still reaches
 * the files. A pinned file that fails to load throws
 * ContentUnavailableError — never render an empty section.
 *
 * Server-only payloads are not in these files: hidden judge
 * tests + reference solutions stay in the exercises-server.ts
 * modules behind /api/judge, and rubric scoring stays in
 * rubric-scoring.ts behind /api/state. Full rubrics (criteria +
 * model answers) are public self-judging curriculum and ship
 * here, as they already did as client props.
 *
 * Never import this from a client component.
 */
export interface StudySectionContent {
  sectionId: StudySection
  units: StudyUnit[]
  cards: Flashcard[]
  quiz: QuizQuestion[]
  practice: PracticePrompt[]
  rubrics: PromptRubric[]
  exercises: ExercisePublic[]
  sources: SourceLink[]
  sourcesByKey: Record<string, SourceLink>
  checklist: ChecklistItem[]
  reference: Record<string, LeadershipReferenceEntry>
}

export interface LibraryContent {
  sectionId: 'library'
  tables: Record<
    string,
    Partial<Record<LibraryLanguage, LibraryReferenceTable>>
  >
  cards: Flashcard[]
  quiz: QuizQuestion[]
}

export interface GpuPlatformsContent {
  sectionId: 'gpu-platforms'
  tables: Record<
    string,
    Partial<Record<GpuPlatform, GpuPlatformReferenceTable>>
  >
  cards: Flashcard[]
  quiz: QuizQuestion[]
}

export function loadStudySection(
  section: StudySection,
): Promise<StudySectionContent> {
  return loadContentObject<StudySectionContent>(
    STUDY_CONTENT_PIN,
    `${section}.json`,
  )
}

export function loadLibraryContent(): Promise<LibraryContent> {
  return loadContentObject<LibraryContent>(STUDY_CONTENT_PIN, 'library.json')
}

export function loadGpuPlatformsContent(): Promise<GpuPlatformsContent> {
  return loadContentObject<GpuPlatformsContent>(
    STUDY_CONTENT_PIN,
    'gpu-platforms.json',
  )
}
