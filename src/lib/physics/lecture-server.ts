import { physicsUnitSummary } from './registry'
import {
  PHYSICS_LECTURE_FILES,
  physicsLectureDir,
  type PhysicsLectureFile,
} from './lecture'

/**
 * Server-side lecture key whitelist: the section/unit must be a
 * real registry unit and the file one of the seven lecture files,
 * so no path outside `physics/<section>/<unit>/` is addressable.
 * Traversal attempts never match a registry id or file name.
 */

const CONTENT_TYPES: Record<PhysicsLectureFile, string> = {
  'short.mp4': 'video/mp4',
  'deep.mp4': 'video/mp4',
  'short.vtt': 'text/vtt; charset=utf-8',
  'deep.vtt': 'text/vtt; charset=utf-8',
  'short-transcript.md': 'text/markdown; charset=utf-8',
  'deep-transcript.md': 'text/markdown; charset=utf-8',
  'metadata.json': 'application/json; charset=utf-8',
}

export interface PhysicsLectureKey {
  sectionId: string
  unitId: string
  file: PhysicsLectureFile
  /** R2 object key. */
  key: string
  contentType: string
}

export function parsePhysicsLectureKey(
  sectionId: string,
  unitId: string,
  file: string,
): PhysicsLectureKey | null {
  if (!(PHYSICS_LECTURE_FILES as readonly string[]).includes(file)) {
    return null
  }
  if (!physicsUnitSummary(sectionId, unitId)) return null
  const f = file as PhysicsLectureFile
  return {
    sectionId,
    unitId,
    file: f,
    key: `${physicsLectureDir(sectionId, unitId)}/${f}`,
    contentType: CONTENT_TYPES[f],
  }
}
