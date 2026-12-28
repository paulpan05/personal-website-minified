import Link from "next/link";
import {
	AGENT_DISCLOSURE,
	DRAFT_BANNER,
	ECONOMICS_NOTE,
	SERIES_DEK,
	SERIES_TITLE,
	WRITING_PIECES,
	findWritingPiece,
	type WritingBullet,
	type WritingPiece,
} from "@/lib/writing/series";
import { writingArticleHref, writingHomeHref } from "@/lib/study/hosts";

// Writing surfaces: series index + draft anchor/deep-dive articles.
// Draft-marked outline packets only (owner rewrite pending) — see
// src/lib/writing/series.ts for the writing-boundary rules. Links
// are host-derived: `/` + `/<slug>` on writing hosts,
// `/writing` + `/writing/<slug>` on dev/preview hosts.

/**
 * One evidence bullet. Structured cross-reference segments render
 * as links to the target piece: link text is that piece's title
 * and the href is host-derived (writing hosts `/<slug>`, previews
 * `/writing/<slug>`), so both domain pairings stay self-consistent.
 * An unresolvable slug renders its slug as plain text rather than
 * a dead link (tests assert every slug resolves to a draft piece).
 */
function Bullet({ host, bullet }: { host: string; bullet: WritingBullet }) {
	if (typeof bullet === "string") return <>{bullet}</>;
	return (
		<>
			{bullet.map((segment, index) => {
				if (typeof segment === "string") {
					return <span key={index}>{segment}</span>;
				}
				const target = findWritingPiece(segment.pieceSlug);
				if (!target || target.status !== "draft") {
					return <span key={index}>{target?.title ?? segment.pieceSlug}</span>;
				}
				return (
					<Link
						key={index}
						className="writing-cross-ref"
						href={writingArticleHref(host, target.slug)}
					>
						{target.title}
					</Link>
				);
			})}
		</>
	);
}

function DraftBanner() {
	return (
		<p className="writing-banner" role="note">
			{DRAFT_BANNER}
		</p>
	);
}

export function WritingIndex({ host }: { host: string }) {
	const anchor = WRITING_PIECES.filter((piece) => piece.kind === "anchor");
	const deepDives = WRITING_PIECES.filter(
		(piece) => piece.kind === "deep-dive",
	);
	return (
		<main className="writing-page">
			<header className="writing-header">
				<p className="writing-eyebrow">Writing · Series</p>
				<h1>{SERIES_TITLE}</h1>
				<p>{SERIES_DEK}</p>
				<p className="writing-meta">
					{WRITING_PIECES.length} pieces planned ·{" "}
					{WRITING_PIECES.filter((p) => p.status === "draft").length} in
					draft · {deepDives.filter((p) => p.status === "draft").length}{" "}
					deep-dive outlines
				</p>
			</header>
			<DraftBanner />
			<section aria-labelledby="writing-anchor-heading">
				<h2 id="writing-anchor-heading">Start here</h2>
				<ul className="writing-piece-list">
					{anchor.map((piece) => (
						<li key={piece.slug} className="writing-piece">
							<p className="writing-meta">Anchor · Draft outline</p>
							<h3>
								<Link href={writingArticleHref(host, piece.slug)}>
									{piece.title}
								</Link>
							</h3>
							<p>{piece.oneLiner}</p>
						</li>
					))}
				</ul>
			</section>
			<section aria-labelledby="writing-deep-dives-heading">
				<h2 id="writing-deep-dives-heading">Deep-dives</h2>
				<ul className="writing-piece-list">
					{deepDives.map((piece) => (
						<li key={piece.slug} className="writing-piece">
							<p className="writing-meta">Deep-dive · Draft outline</p>
							<h3>
								{piece.status === "draft" ? (
									<Link href={writingArticleHref(host, piece.slug)}>
										{piece.title}
									</Link>
								) : (
									piece.title
								)}
							</h3>
							<p>{piece.oneLiner}</p>
						</li>
					))}
				</ul>
			</section>
			<p className="writing-note">{ECONOMICS_NOTE}</p>
			<p className="writing-note">{AGENT_DISCLOSURE}</p>
		</main>
	);
}

export function WritingArticle({
	host,
	piece,
}: {
	host: string;
	piece: WritingPiece;
}) {
	const homeHref = writingHomeHref(host);
	return (
		<main className="writing-page">
			<p className="writing-back">
				<Link href={homeHref}>← {SERIES_TITLE}</Link>
			</p>
			<header className="writing-header">
				<p className="writing-eyebrow">
					{piece.kind === "anchor" ? "Anchor piece" : "Deep-dive"} · Draft
					outline
				</p>
				<h1>{piece.title}</h1>
				<p>{piece.oneLiner}</p>
			</header>
			<DraftBanner />
			{piece.sections.map((section) => (
				<section key={section.heading} className="writing-section">
					<h2>{section.heading}</h2>
					<ul>
						{section.bullets.map((bullet, index) => (
							<li key={index}>
								<Bullet host={host} bullet={bullet} />
							</li>
						))}
					</ul>
				</section>
			))}
			<p className="writing-note">{ECONOMICS_NOTE}</p>
			<p className="writing-note">{AGENT_DISCLOSURE}</p>
			<p className="writing-back">
				<Link href={homeHref}>← All pieces in the series</Link>
			</p>
		</main>
	);
}
