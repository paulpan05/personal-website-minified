import type { Metadata } from "next";
import { isWritingHost, writingArticleHref, writingHomeHref } from "@/lib/study/hosts";
import {
	SERIES_DEK,
	SERIES_TITLE,
	type WritingPieceMeta,
} from "./series";

// Per-page Writing metadata. Canonical is self per host — the same
// convention as the other subdomain surfaces in layout.tsx (each
// host canonicalises to itself; neither mirror is declared
// primary) — but per article path, never the series home. URLs
// are host-derived: absolute on writing hosts, the preview route
// on dev/preview hosts. noindex is retained after publication (Dec 30, 2026) until the
// owner makes the indexing decision.
function writingPageMetadata(
	host: string,
	path: string,
	title: string,
	description: string,
): Metadata {
	// Writing hosts and previews both canonicalise to themselves;
	// a relative path would resolve against the layout's
	// metadataBase (the apex) and declare the wrong URL.
	const bare = host.split(":")[0];
	const scheme =
		bare === "localhost" || bare === "127.0.0.1" ? "http" : "https";
	const url = `${scheme}://${host}${path}`;
	return {
		title,
		description,
		robots: { index: false, follow: false },
		alternates: { canonical: url },
		openGraph: { title, description, type: "website", url },
		twitter: { card: "summary", title, description },
	};
}

export function writingIndexMetadata(host: string): Metadata {
	return writingPageMetadata(
		host,
		writingHomeHref(host),
		`Writing · ${SERIES_TITLE}`,
		SERIES_DEK,
	);
}

export function writingArticleMetadata(
	host: string,
	piece: WritingPieceMeta | undefined,
): Metadata {
	if (!piece) return writingNotFoundMetadata(host);
	return writingPageMetadata(
		host,
		writingArticleHref(host, piece.slug),
		`${piece.title} · Writing`,
		piece.oneLiner,
	);
}

export function writingPrivacyMetadata(host: string): Metadata {
	return writingPageMetadata(
		host,
		isWritingHost(host) ? "/privacy" : "/writing/privacy",
		"Privacy · Writing",
		"How the Writing surface handles data: no account, no sign-in, no advertising.",
	);
}

/** 404 metadata: correct title, single noindex, no canonical. */
export function writingNotFoundMetadata(host: string): Metadata {
	void host;
	return {
		title: "Page not found · Writing",
		description: "That Writing page does not exist.",
		// No robots here: Next injects its own noindex on 404s,
		// and setting one too produced duplicate robots tags.
		alternates: { canonical: null },
		openGraph: {
			title: "Page not found · Writing",
			description: "That Writing page does not exist.",
			type: "website",
		},
		twitter: { card: "summary", title: "Page not found · Writing" },
	};
}
