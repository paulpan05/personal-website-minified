import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BIG_IDEAS_TRACKS } from "../src/lib/big-ideas/tracks";
import type {
  VisualLesson,
  VisualTrack,
} from "../src/lib/big-ideas/types";

/**
 * Full Etch corpus for tests: track files ship as static assets
 * (public/etch-content/), loaded server-side via the ASSETS
 * binding in the app — never imported. Read them directly here,
 * in registry (metadata) order.
 */
export const BIG_IDEAS_FULL_TRACKS: VisualTrack[] = BIG_IDEAS_TRACKS.map(
  (track) =>
    JSON.parse(
      readFileSync(
        join(process.cwd(), "public/etch-content", `${track.id}.json`),
        "utf8",
      ),
    ) as VisualTrack,
);

export const BIG_IDEAS_FULL_LESSONS: VisualLesson[] =
  BIG_IDEAS_FULL_TRACKS.flatMap((track) => track.lessons);

export const COMPOUNDING_LESSON: VisualLesson = BIG_IDEAS_FULL_LESSONS.find(
  (l) => l.id === "compounding",
)!;

export function findFullTrack(trackId: string): VisualTrack | undefined {
  return BIG_IDEAS_FULL_TRACKS.find((t) => t.id === trackId);
}

export function findFullLesson(
  trackId: string,
  lessonId: string,
): VisualLesson | undefined {
  return findFullTrack(trackId)?.lessons.find((l) => l.id === lessonId);
}
