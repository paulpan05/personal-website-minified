import { WRITING_PIECE_META } from "./meta";

// Writing series content: "How I work with a personal AI agent".
//
// Published December 30, 2026. The owner directed the agent to
// write and publish the series in his voice ("write for me and
// publish for me in my voice", Dec 30, 2026) and approved
// publication. Facts are grounded in the owner's record; unsettled items
// (the deleted project's contents/recoverability, the 24 DSA
// bullets) are hedged in the prose, not asserted.
//
// Security rule for every paragraph: patterns only. No network
// topology, key locations, token scopes, or secret distribution.
// Reader frame (owner, Dec 24, 2026): the process, not revenue;
// economics is one context note, never the frame.

/**
 * A paragraph is plain text, or text segments interleaved with
 * structured cross-references to other pieces in the series.
 * The renderer derives the href (host-paired) from the slug and
 * uses the segment label or the target piece's title as link
 * text — no hard-coded URLs in the copy.
 */
export type WritingSegment =
	| string
	| { pieceSlug: string; label?: string };
export type WritingParagraph = string | WritingSegment[];

export interface WritingSection {
	/** Absent for the opening paragraphs before the first heading. */
	heading?: string;
	paragraphs: WritingParagraph[];
}

export interface WritingPiece {
	slug: string;
	/** Named cross-references rendered in the related-pieces nav,
	 * beyond prev/next and the anchor link (structured data). */
	relatedSlugs?: string[];
	title: string;
	kind: "anchor" | "deep-dive";
	/** published = full prose rendered; forthcoming = listed only. */
	status: "published" | "forthcoming";
	oneLiner: string;
	sections: WritingSection[];
}

export const SERIES_TITLE = "How I Work With a Personal AI Agent";
export const SERIES_DEK =
	"Commissioning, gates, and postmortems: the process of running parallel workstreams through a personal agent — what the workflow looks like, where it breaks, and what the human still has to catch.";

export const SERIES_PUBLISHED_LABEL = "December 30, 2026";



/** Piece metadata (titles/status/one-liners) — the only Writing
 * data client surfaces may import. Full prose ships as a static
 * asset (public/writing-content/series.json), loaded
 * server-side via unit-data.ts, never imported. */
export type WritingPieceMeta = Omit<WritingPiece, "sections">;

/**
 * Factual platform terms a cold reader needs. Definitions only.
 * `surface` terms link to that surface on the serving domain;
 * `href` terms link to the named external site.
 */
export interface WritingTerm {
	term: string;
	definition: string;
	surface?: "etch" | "study";
	surfacePath?: string;
	href?: string;
}


export { WRITING_CONTENT_PIN } from "./meta";

/** Piece metadata in series order, derived from series.json by
 * scripts/generate-writing-meta.mjs. */
export const WRITING_PIECES: WritingPieceMeta[] = WRITING_PIECE_META;

/** URL fragment id for a section heading, derived from its text. */
export function writingSectionId(heading: string): string {
	return heading
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/** Previous/next published pieces in series order (anchor first). */
export function writingNeighbors(piece: { slug: string }): {
	previous?: WritingPieceMeta;
	next?: WritingPieceMeta;
} {
	const published = WRITING_PIECES.filter((p) => p.status === "published");
	const index = published.findIndex((p) => p.slug === piece.slug);
	if (index === -1) return {};
	return { previous: published[index - 1], next: published[index + 1] };
}

export function findWritingPiece(
	slug: string,
): WritingPieceMeta | undefined {
	return WRITING_PIECES.find((piece) => piece.slug === slug);
}

/** Slugs a piece cross-references in its prose, in order. */
export function writingCrossRefSlugs(piece: WritingPiece): string[] {
	const slugs: string[] = [];
	for (const section of piece.sections) {
		for (const paragraph of section.paragraphs) {
			if (typeof paragraph === "string") continue;
			for (const segment of paragraph) {
				if (typeof segment !== "string") slugs.push(segment.pieceSlug);
			}
		}
	}
	return slugs;
}

/** Only published pieces render a page; forthcoming pieces 404. */
export function findRenderablePiece(
	slug: string,
): WritingPieceMeta | undefined {
	const piece = findWritingPiece(slug);
	return piece?.status === "published" ? piece : undefined;
}

