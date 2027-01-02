import { loadContentObject } from "../content-store";
import { WRITING_CONTENT_PIN } from "./meta";
import type { WritingPiece, WritingTerm } from "./series";

/**
 * Full Writing prose, loaded server-side from
 * `public/writing-content/series.json` through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: client surfaces (StudyChrome nav) carry piece
 * titles from metadata only. `run_worker_first` in
 * wrangler.jsonc plus the scoped middleware in
 * src/middleware.ts (and the /writing-content/[...path] route)
 * keep the raw corpus from being served publicly; the ASSETS
 * binding fetch still reaches the file. A pinned file that
 * fails to load throws ContentUnavailableError — never render
 * an empty article. Never import this from a client component.
 */
export interface WritingSeriesData {
	pieces: WritingPiece[];
	terms: WritingTerm[];
}

export async function loadWritingSeries(): Promise<WritingSeriesData> {
	return loadContentObject<WritingSeriesData>(
		WRITING_CONTENT_PIN,
		"series.json",
	);
}

export async function loadWritingPiece(
	slug: string,
): Promise<WritingPiece | null> {
	const { pieces } = await loadWritingSeries();
	const piece = pieces.find((p) => p.slug === slug);
	return piece?.status === "published" ? piece : null;
}
