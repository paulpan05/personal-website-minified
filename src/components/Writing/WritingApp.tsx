import Link from "next/link";
import {
	AGENT_DISCLOSURE,
	SERIES_DEK,
	SERIES_PUBLISHED_LABEL,
	SERIES_TITLE,
	WRITING_PIECES,
	WRITING_TERMS,
	findWritingPiece,
	writingCrossRefSlugs,
	writingNeighbors,
	writingSectionId,
	type WritingParagraph,
	type WritingPiece,
} from "@/lib/writing/series";
import {
	mainSiteForHost,
	writingArticleHref,
	writingHomeHref,
} from "@/lib/study/hosts";

// Writing surfaces: series index + published anchor/deep-dive
// articles (Dec 30, 2026; AI-drafted at the owner's direction,
// disclosure on every page — see src/lib/writing/series.ts). Links
// are host-derived: `/` + `/<slug>` on writing hosts,
// `/writing` + `/writing/<slug>` on dev/preview hosts.

/**
 * One prose paragraph. Structured cross-reference segments render
 * as links to the target piece: link text is the segment label or
 * that piece's title, and the href is host-derived (writing hosts
 * `/<slug>`, previews `/writing/<slug>`), so both domain pairings
 * stay self-consistent. An unresolvable slug renders as plain
 * text rather than a dead link (tests assert every slug resolves
 * to a published piece).
 */
function Paragraph({
	host,
	paragraph,
}: {
	host: string;
	paragraph: WritingParagraph;
}) {
	if (typeof paragraph === "string") return <p>{paragraph}</p>;
	return (
		<p>
			{paragraph.map((segment, index) => {
				if (typeof segment === "string") {
					return <span key={index}>{segment}</span>;
				}
				const target = findWritingPiece(segment.pieceSlug);
				if (!target || target.status !== "published") {
					return (
						<span key={index}>{segment.label ?? target?.title ?? segment.pieceSlug}</span>
					);
				}
				return (
					<Link
						key={index}
						className="writing-cross-ref"
						href={writingArticleHref(host, target.slug)}
					>
						{segment.label ?? target.title}
					</Link>
				);
			})}
		</p>
	);
}

/** The one identical disclosure, on the index and every piece. */
function Disclosure() {
	return (
		<p className="writing-disclosure" role="note">
			{AGENT_DISCLOSURE}
		</p>
	);
}

function SkipLink() {
	return (
		<a className="writing-skip-link" href="#writing-main">
			Skip to content
		</a>
	);
}

/**
 * Factual term definitions (platform-level, from the site's own
 * copy). Surface terms link to that surface on the serving
 * domain; external terms link to the named site.
 */
function WritingTerms({ host }: { host: string }) {
	const site = mainSiteForHost(host);
	return (
		<dl className="writing-terms">
			{WRITING_TERMS.map((entry) => {
				const href =
					entry.href ??
					(entry.surface === "etch"
						? site.etchHref
						: entry.surface === "study"
							? `${site.studyHref}${entry.surfacePath ?? ""}`
							: undefined);
				return (
					<div key={entry.term} className="writing-term">
						<dt>{href ? <a href={href}>{entry.term}</a> : entry.term}</dt>
						<dd>{entry.definition}</dd>
					</div>
				);
			})}
		</dl>
	);
}

export function WritingIndex({ host }: { host: string }) {
	const anchor = WRITING_PIECES.filter((piece) => piece.kind === "anchor");
	const deepDives = WRITING_PIECES.filter(
		(piece) => piece.kind === "deep-dive",
	);
	const published = WRITING_PIECES.filter(
		(piece) => piece.status === "published",
	);
	return (
		<>
			<SkipLink />
			<main className="writing-page" id="writing-main" tabIndex={-1}>
				<header className="writing-header">
					<p className="writing-eyebrow">Writing · Series</p>
					<h1>{SERIES_TITLE}</h1>
					<p>{SERIES_DEK}</p>
					<p className="writing-meta">
						{published.length} pieces ({anchor.length} anchor +{" "}
						{deepDives.filter((p) => p.status === "published").length}{" "}
						deep-dives) · published {SERIES_PUBLISHED_LABEL}
					</p>
				</header>
				<Disclosure />
				<section aria-labelledby="writing-anchor-heading">
					<h2 id="writing-anchor-heading">Start here</h2>
					<ul className="writing-piece-list">
						{anchor.map((piece) => (
							<li key={piece.slug} className="writing-piece">
								<p className="writing-meta">Anchor</p>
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
								<p className="writing-meta">Deep-dive</p>
								<h3>
									{piece.status === "published" ? (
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
				<section aria-labelledby="writing-terms-heading">
					<h2 id="writing-terms-heading">Terms used in this series</h2>
					<WritingTerms host={host} />
				</section>
			</main>
		</>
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
	const { previous, next } = writingNeighbors(piece);
	const anchor = WRITING_PIECES.find(
		(p) => p.kind === "anchor" && p.status === "published",
	);
	// Related pieces: named cross-references from the data (prose
	// cross-refs + relatedSlugs), deduped, excluding prev/next and
	// the anchor (both get their own nav entries below).
	const relatedSlugs = [
		...new Set([...(piece.relatedSlugs ?? []), ...writingCrossRefSlugs(piece)]),
	].filter(
		(slug) =>
			slug !== piece.slug &&
			slug !== previous?.slug &&
			slug !== next?.slug &&
			slug !== anchor?.slug,
	);
	const related = relatedSlugs
		.map((slug) => findWritingPiece(slug))
		.filter((p): p is WritingPiece => p?.status === "published");
	return (
		<>
			<SkipLink />
			<main className="writing-page" id="writing-main" tabIndex={-1}>
				<p className="writing-back">
					<Link href={homeHref}>← {SERIES_TITLE}</Link>
				</p>
				<header className="writing-header">
					<p className="writing-eyebrow">
						{piece.kind === "anchor" ? "Anchor piece" : "Deep-dive"} ·
						{SERIES_PUBLISHED_LABEL}
					</p>
					<h1>{piece.title}</h1>
					<p>{piece.oneLiner}</p>
				</header>
				<Disclosure />
				<nav className="writing-toc" aria-label="On this page">
					<p className="writing-meta">On this page</p>
					<ul>
						{piece.sections
							.filter((section) => section.heading)
							.map((section) => (
								<li key={section.heading}>
									<a
										href={`#${writingSectionId(section.heading ?? "")}`}
									>
										{section.heading}
									</a>
								</li>
							))}
					</ul>
				</nav>
				{piece.sections.map((section, sectionIndex) => (
					<section
						key={section.heading ?? `opening-${sectionIndex}`}
						className="writing-section"
					>
						{section.heading ? (
							<h2 id={writingSectionId(section.heading)}>
								{section.heading}
							</h2>
						) : null}
						{section.paragraphs.map((paragraph, index) => (
							<Paragraph key={index} host={host} paragraph={paragraph} />
						))}
					</section>
				))}
				<details className="writing-terms-details">
					<summary>Terms used in this series</summary>
					<WritingTerms host={host} />
				</details>
				<nav className="writing-piece-nav" aria-label="More in this series">
					{piece.kind !== "anchor" && anchor ? (
						<p>
							Start here:{" "}
							<Link href={writingArticleHref(host, anchor.slug)}>
								{anchor.title}
							</Link>
						</p>
					) : null}
					{related.length > 0 ? (
						<p>
							Related:{" "}
							{related.map((target, index) => (
								<span key={target.slug}>
									{index > 0 ? " · " : ""}
									<Link href={writingArticleHref(host, target.slug)}>
										{target.title}
									</Link>
								</span>
							))}
						</p>
					) : null}
					<div className="writing-prev-next">
						{previous ? (
							<Link
								className="writing-prev"
								href={writingArticleHref(host, previous.slug)}
							>
								← Previous: {previous.title}
							</Link>
						) : (
							<span />
						)}
						{next ? (
							<Link
								className="writing-next"
								href={writingArticleHref(host, next.slug)}
							>
								Next: {next.title} →
							</Link>
						) : null}
					</div>
					<p className="writing-back">
						<Link href={homeHref}>← All pieces in the series</Link>
					</p>
				</nav>
			</main>
		</>
	);
}

/** Writing 404 body: suggestions instead of the framework default. */
export function WritingNotFound({ host }: { host: string }) {
	const published = WRITING_PIECES.filter(
		(piece) => piece.status === "published",
	);
	return (
		<>
			<SkipLink />
			<main className="writing-page" id="writing-main" tabIndex={-1}>
				<header className="writing-header">
					<p className="writing-eyebrow">Writing · 404</p>
					<h1>Page not found</h1>
					<p>
						That page does not exist in this series. It may have been
						renamed, or the link may be mistyped.
					</p>
				</header>
				<section aria-labelledby="writing-404-heading">
					<h2 id="writing-404-heading">Pieces in this series</h2>
					<ul className="writing-piece-list">
						{published.map((piece) => (
							<li key={piece.slug} className="writing-piece">
								<p className="writing-meta">
									{piece.kind === "anchor" ? "Anchor" : "Deep-dive"}
								</p>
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
				<p className="writing-back">
					<Link href={writingHomeHref(host)}>← {SERIES_TITLE}</Link>
				</p>
			</main>
		</>
	);
}

/**
 * Writing privacy page. Accurate to what the surface does: no
 * account or sign-in, no advertising, no analytics script added
 * by the site itself — but Cloudflare hosting injects a
 * bot-detection script and network-error-logging headers at the
 * edge (verified in live HTML Dec 30, 2026), so the page says so
 * instead of claiming no third-party processing.
 */
export function WritingPrivacy({ host }: { host: string }) {
	return (
		<>
			<SkipLink />
			<main className="writing-page" id="writing-main" tabIndex={-1}>
				<p className="writing-back">
					<Link href={writingHomeHref(host)}>← {SERIES_TITLE}</Link>
				</p>
				<header className="writing-header">
					<p className="writing-eyebrow">Writing · Privacy</p>
					<h1>Privacy</h1>
					<p>Effective December 30, 2026.</p>
				</header>
				<section className="writing-section">
					<h2 id="writing-privacy-overview">Overview</h2>
					<p>
						Writing is a public series of essays. There is no
						account, no sign-in, and nothing to submit: reading a page
						stores nothing about you in any account or database, and the
						site sets no cookies of its own and keeps no browser-local
						data.
					</p>
					<p>
						The site itself adds no advertising and no analytics
						scripts of its own, and does not sell personal data.
						Cloudflare&apos;s edge adds the scripts described below,
						including a web-analytics beacon.
					</p>
				</section>
				<section className="writing-section">
					<h2 id="writing-privacy-hosting">Hosting and security processing</h2>
					<p>
						The site is hosted on Cloudflare. Like most Cloudflare
						sites, responses pass through Cloudflare&apos;s edge, which
						injects a bot-detection script into pages, sends
						network-error-logging headers, and adds a Cloudflare Web
						Analytics beacon script (served from
						static.cloudflareinsights.com) that reports page-view and
						performance data to Cloudflare. That processing can
						involve your IP address and browser signals, handled by
						Cloudflare to deliver, protect, and measure the site; the
						bot-detection script may set cookies in a real browser
						visit. Server logs at the edge likewise record requests
						as part of normal hosting.
					</p>
					<p>
						Links from these pages to other surfaces (Study, Etch) or
						external sites are governed by those sites&apos; own
						privacy policies.
					</p>
				</section>
				<section className="writing-section">
					<h2 id="writing-privacy-questions">Questions</h2>
					<p>
						Privacy questions can be sent to{" "}
						<a href="mailto:personal@panpaul.com">personal@panpaul.com</a>.
					</p>
					<p>
						If this page changes, the updated version will be posted
						here with a new effective date.
					</p>
				</section>
			</main>
		</>
	);
}
