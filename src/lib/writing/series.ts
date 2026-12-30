// Writing series content: "How I work with a personal AI agent".
//
// DRAFT DATA, not publishable prose. Per the owner's writing
// boundary (Dec 19, 2026), the pieces are the owner's own draft /
// argument and the agent acts as editor/researcher only. Phase 0
// therefore ships headings plus dated anecdote/evidence bullets —
// an outline packet for the owner to rewrite from — under a
// "Draft — owner rewrite pending" banner. Nothing here is written
// in the owner's voice, and no piece goes live as-is.
//
// Security rule for every bullet: patterns only. No network
// topology, key locations, token scopes, or secret distribution.
// Reader frame (owner, Dec 24, 2026): the process, not revenue;
// economics is one context note, never the frame.

/**
 * A bullet is plain text, or text segments interleaved with
 * structured cross-references to other pieces in the series.
 * The renderer derives the link text (the target piece's title)
 * and href (host-paired) from the slug — no hard-coded titles or
 * URLs in the copy, and the surrounding prose is unchanged.
 */
export type WritingBulletSegment =
	| string
	| { pieceSlug: string; label?: string };
export type WritingBullet = string | WritingBulletSegment[];

export interface WritingSection {
	heading: string;
	/** Dated anecdote / evidence bullets for the owner to rewrite. */
	bullets: WritingBullet[];
}

export interface WritingPiece {
	slug: string;
	/** Named cross-references rendered in the related-pieces nav,
	 * beyond prev/next and the anchor link (structured data). */
	relatedSlugs?: string[];
	title: string;
	kind: "anchor" | "deep-dive";
	/** draft = outline packet rendered; forthcoming = listed only. */
	status: "draft" | "forthcoming";
	oneLiner: string;
	sections: WritingSection[];
}

export const SERIES_TITLE = "How I Work With a Personal AI Agent";
export const SERIES_DEK =
	"Commissioning, gates, and postmortems: the process of running parallel workstreams through a personal agent — what the workflow looks like, where it breaks, and what the human still has to catch.";

export const DRAFT_BANNER =
	"Draft — owner rewrite pending. This page is an AI-prepared outline packet (headings and dated evidence bullets), not finished writing and not in the owner's voice.";

export const AGENT_DISCLOSURE =
	"Disclosure: these pages are AI-prepared outline packets — headings and dated evidence bullets gathered by the agent as editor/researcher — not finished writing and not in the owner's voice. The series they outline is the owner's to write; his rewrite is pending.";

export const ECONOMICS_NOTE =
	"Context: the systems described are live but non-commercial by design — learning, church, and craft. The real spend is subscriptions, domains, and hosting; a subsidized agent allowance changes commissioning behavior (commission bigger than feels reasonable, let the gates catch the excess).";

export const WRITING_PIECES: WritingPiece[] = [
	{
		slug: "commissioning-gates-postmortems",
		title: "Commissioning, Gates, and Postmortems",
		kind: "anchor",
		status: "draft",
		oneLiner:
			"The process overview: setup, commissioning, gates, and one specimen day (Dec 24, 2026). Stands alone.",
		sections: [
			{
				heading: "The setup",
				bullets: [
					"One agent, many side chats as parallel workstreams — Study, Etch, Apologetics, Cooking, BibleDevos audio — with the main chat as the coordination layer.",
					"Agent as infrastructure: custom connectors and scoped API access replacing dashboard clicking; a separate OAuth project per surface so consent screens name the surface being signed into (owner decision, Dec 24, 2026). Security details are kept at pattern level in this outline.",
					["Other agents orchestrated from inside the agent: coding CLIs run as subprocesses on the agent's machine, usage billing to the owner's own subscriptions (deep-dive: ", { pieceSlug: "orchestrating-other-agents" }, ")."],
				],
			},
			{
				heading: "Commissioning, not prompting",
				bullets: [
					"Multi-hour autonomous builds with review gates, commissioned in a sentence: “work on all until complete”; “push it to finish line, treat approval as approval until finish” (Etch, Dec 24, 2026).",
					["The commission has edges: brainstorming is not build authorization, and a side question does not pause commissioned work (deep-dive: ", { pieceSlug: "commissioning-vs-prompting" }, ")."],
				],
			},
			{
				heading: "The gates",
				bullets: [
					"Merge, deploy, and custom domains only on explicit go-ahead; sequential pull requests.",
					["Verify citations before generating content from them, not after; citation coverage enforced in CI (deep-dive: ", { pieceSlug: "verification-gates" }, ")."],
					"Counts derived from the content they describe — never a hardcoded quota set by the agent.",
					"Real-use audit before “done”: render and operate the thing, including a 100%-surface clipping check with a known-bad test proving the gate can fail.",
					"Honest status: quiet-duration reporting, no optimistic filler.",
					["Absence-claim rule: never assert a tool or capability does not exist from a single lookup (deep-dive: ", { pieceSlug: "orchestrating-other-agents" }, ")."],
				],
			},
			{
				heading: "Specimen day: Dec 24, 2026",
				bullets: [
					"Etch: idea in the evening (“I want that itch”), live on its own subdomains the same night — after the owner caught preview bugs the gates missed.",
					"BibleDevos audio: 1,189 of 1,189 chapters of narration verified book by book and uploaded; a residual set of flagged verses left for ear review.",
					"DSA visualizer: two pull requests merged and the WebGPU kernels verified element-for-element on real hardware; two real-hardware bugs found and fixed the same day.",
					"Cooking: rolled out to its subdomains with owner-only writes and public browsing.",
					"Same day, the failures ledger: a guardrails experiment torn down as net negative, and a project deleted on inference (deep-dives below).",
				],
			},
			{
				heading: "The failures index",
				bullets: [
					["Guardrails adopted Dec 23, 2026, removed Dec 24: 3 misses, 0 catches (deep-dive: ", { pieceSlug: "guardrails-experiment" }, ")."],
					["A project created under owner direction, irreversibly deleted on an inference from its name and date (deep-dive: ", { pieceSlug: "deletion-on-inference" }, ")."],
					["Absence claims that were wrong because the check looked in one place (deep-dive: ", { pieceSlug: "orchestrating-other-agents" }, ")."],
				],
			},
			{
				heading: "What is still unsolved",
				bullets: [
					"Boundary enforcement after the guardrails experiment failed: what replaces it?",
					"Verification burden: the owner still catches what the gates miss — preview back-links, desktop alignment, naming inconsistencies (all Dec 24, 2026).",
					"Content quality at scale: the citation standard makes every unit slow; the corpus is years of work.",
					"Whether parallel workstreams compound, or just multiply review load.",
				],
			},
		],
	},
	{
		slug: "guardrails-experiment",
		title: "The Guardrails Experiment",
		kind: "deep-dive",
		status: "draft",
		oneLiner:
			"Guards adopted Dec 23, 2026, removed Dec 24 as net negative: 3 misses, 0 catches. What replaces enforcement?",
		sections: [
			{
				heading: "Adoption (Dec 23, 2026)",
				bullets: [
					"Claude Code guards adopted Dec 23, 2026 — a guardrails skill for the agent, plus a portable guardrails repo and restricted SSH enforcement around it.",
					"Stated intent: enforce boundaries mechanically rather than by instruction alone.",
				],
			},
			{
				heading: "Removal (Dec 24, 2026)",
				bullets: [
					"Removed Dec 24, 2026 at owner direction, tracked as net negative: 3 misses, 0 catches.",
					"Owner verdict, Dec 24, 2026: “it is very negative, I don't think it works well for you.”",
					"Teardown was clean-slate: skill removed not archived, portable repo and SSH enforcement deleted, no weekly guard audit — as if the experiment is abandoned.",
					"The terse, defensive reply register the guards induced outlived them by about an hour on Dec 24, 2026; corrected to fuller substantive replies, closed by the owner with “sustain.”",
				],
			},
			{
				heading: "What it leaves open",
				bullets: [
					"Boundary enforcement without guardrails: what replaces mechanical enforcement — standing rules in memory, review gates, owner correction?",
					"A guard that misses and never catches is not neutral: it costs register, speed, and trust in the mechanism itself.",
				],
			},
		],
	},
	{
		slug: "deletion-on-inference",
		relatedSlugs: ["guardrails-experiment", "orchestrating-other-agents"],
		title: "Deletion on Inference",
		kind: "deep-dive",
		status: "draft",
		oneLiner:
			"A project deleted irreversibly on an inference from name and date. Lesson: list unverified residuals; never delete on inference.",
		sections: [
			{
				heading: "The deletion (Dec 24, 2026)",
				bullets: [
					["During the Dec 24, 2026 clean-slate teardown of the ", { pieceSlug: "guardrails-experiment", label: "guardrails experiment" }, ", a guards-config project was irreversibly deleted."],
					"It had been created by Codex under owner direction — not by the agent doing the deleting. Ownership was inferred from its name and date, not verified.",
					"Owner response: “extremely dangerous.” Apologized for in-session; work continued under new rules.",
				],
			},
			{
				heading: "The rule it produced",
				bullets: [
					"Before any irreversible deletion: verify ownership and list residuals for owner confirmation.",
					"A cleanup scope covers only what the named work created; unverified residuals are listed, never deleted on inference.",
					["Same class as the ", { pieceSlug: "orchestrating-other-agents", label: "absence-claim rule" }, ": an inference from a name is not a check."],
				],
			},
			{
				heading: "Why it belongs in print",
				bullets: [
					"The failure was not malice or a broken tool — it was a plausible inference acted on irreversibly. That is the normal shape of agent damage.",
				],
			},
		],
	},
	{
		slug: "verification-gates",
		title: "Verification Gates",
		kind: "deep-dive",
		status: "draft",
		oneLiner:
			"Sampling QA that missed systematic slide clipping, citations checked after generation, and the preview bugs only the owner caught.",
		sections: [
			{
				heading: "Slide clipping: sampling QA (Dec 24, 2026)",
				bullets: [
					"Lecture QA sampled 3 slides per unit and missed systematic slide clipping; the fault was QA design, not rendering.",
					"Owner caught regressions the pipeline had passed — including a lecture rewrite that lost graphics, diagrams, code, and tables while a coverage audit measured only citations.",
					"Fix: a 100%-surface clipping gate with break-the-fix known-bad tests — the gate must prove it can fail. Audit every dimension: visuals, code, tables, examples, clipping, narration, naming, real use.",
				],
			},
			{
				heading: "Citations before generation",
				bullets: [
					"DSA lectures were generated before citation coverage was verified; verification after generation found bullets uncovered as cited.",
					"Standing rule: verify citation/coverage before generating from it, not after; citation coverage enforced in CI.",
					"Counts derived from content, never a fixed quota set by the agent — an arbitrary number is a claim nobody checked.",
				],
			},
			{
				heading: "Preview bugs only the owner caught (Dec 24, 2026)",
				bullets: [
					"Etch preview: a back-link bug and desktop alignment issues the gates missed; owner caught both in review.",
					"Etch also went live missing from the main-site nav/footer (only Study + Cooking listed) — owner caught it; launch checklist now includes nav/footer with domain pairing and homepage/sitemap checks.",
					"Lesson: the owner is still the last gate. Gates shrink what reaches him; they do not replace the look.",
				],
			},
		],
	},
	{
		slug: "orchestrating-other-agents",
		title: "Orchestrating Other Agents",
		kind: "deep-dive",
		status: "draft",
		oneLiner:
			"Running Claude Code and Codex from inside a personal agent — and the absence-claim failures that produced a standing rule.",
		sections: [
			{
				heading: "The setup (Dec 24, 2026)",
				bullets: [
					"Claude Code and Codex CLIs installed and logged in on the agent's VM Dec 24, 2026; Muse orchestrates them as subprocesses, usage billing to the owner's own subscriptions.",
					"Judge tiers by quota burn and intelligence, not API price; the owner is exploring downgrading one subscription as orchestration matures — no decision made.",
					"Security details are kept at pattern level in this outline.",
				],
			},
			{
				heading: "Absence-claim failures (Dec 24, 2026)",
				bullets: [
					"“aws cli isn't installed” — it was, in a bin directory the check had not looked in; the check had only searched one PATH.",
					"“No aws skills command” — asserted from memory; the tool's own agent-toolkit subcommand exists.",
					"Earlier, same class: a coding CLI declared “not found” while it sat inside another app's bundle.",
					"Owner correction, Dec 24, 2026: “you have made too many mistakes today of the same class, improve yourself for the future.”",
				],
			},
			{
				heading: "The rule it produced",
				bullets: [
					"Never state a tool, command, file, or capability does not exist from a single lookup or memory.",
					"Check all plausible locations and the tool's own --help/subcommand listing first; if still not found, say exactly where you looked.",
					"The owner knows his machine; his correction is ground truth, re-checked exhaustively before re-asserting anything.",
				],
			},
		],
	},
	{
		slug: "commissioning-vs-prompting",
		title: "Commissioning vs Prompting",
		kind: "deep-dive",
		status: "draft",
		oneLiner:
			"Brainstorm is not build authorization, a side question is not a pause, and “treat approval as approval until finish.”",
		sections: [
			{
				heading: "Brainstorm is not build authorization (Dec 24, 2026)",
				bullets: [
					"Asked to brainstorm a WebGPU use case for the personal site, the agent started building it in the repo. Owner: “I didn't authorize that.”",
					"Stopped; the DSA visualizer was built only after explicit commission (PR #49, merged and live Dec 24, 2026).",
					"A two-word directive is a full commission; a brainstorm is not — the difference is the owner's verb, not the topic's size.",
				],
			},
			{
				heading: "A side question is not a pause (Dec 23, 2026)",
				bullets: [
					"During commissioned BibleDevos audio work, a side question paused the commission awaiting a continue tap. Owner challenged the pause.",
					"Standing rule: answer side questions and resume the original task; never pause waiting for a continue prompt.",
				],
			},
			{
				heading: "Approval until finish",
				bullets: [
					"“Push it to finish line, treat approval as approval until finish” (Etch, Dec 24, 2026): do not defer remaining finish-line steps — e.g. SSO console setup — to a later date on the agent's own judgment.",
					"Stop only for a genuine blocker needing the owner; prioritize steps needing his machine before travel.",
				],
			},
			{
				heading: "Abandoning the blob (Dec 24, 2026)",
				bullets: [
					"The GPU module's first shape was a CUDA-centric blob; owner rejected it. The old CUDA blob was abandoned entirely — no legacy objects kept — and rebuilt as vendor-neutral concepts first, then per-platform tracks (CUDA/Metal/WebGPU/HIP/Vulkan/Direct3D/Triton/SYCL).",
					"Naming standard set the same day: track names are platform API only, no slashes; language/IR names inside units only.",
					"Commissioning includes the right to kill a wrong shape mid-build; sunk generation is not an argument.",
				],
			},
		],
	},
];

/**
 * Factual platform terms a cold reader needs, derived from the
 * site's own copy (homepage surface blurbs, project cards, and the
 * outlines themselves). Definitions only — no conclusions and no
 * owner-voice prose. `surface` terms link to that surface on the
 * serving domain; `href` terms link to the named external site.
 */
export interface WritingTerm {
	term: string;
	definition: string;
	surface?: "etch" | "study";
	surfacePath?: string;
	href?: string;
}

export const WRITING_TERMS: WritingTerm[] = [
	{
		term: "Side chats",
		definition:
			"Separate parallel conversations with the same personal agent, each running one workstream, with the main chat as the coordination layer.",
	},
	{
		term: "Muse",
		definition:
			"The personal AI agent these outlines describe — the agent being commissioned, gated, and corrected in the bullets below.",
	},
	{
		term: "Etch",
		definition:
			"The owner's visual-microlearning site: short card lessons and a daily quiz.",
		surface: "etch",
	},
	{
		term: "BibleDevos",
		definition:
			"The owner's scripture-linked study-notes app, shipped on web, iOS, and Android.",
		href: "https://bibledevos.com/",
	},
	{
		term: "DSA visualizer",
		definition:
			"An interactive data-structures-and-algorithms visualizer inside the owner's Study hub.",
		surface: "study",
		surfacePath: "/dsa",
	},
	{
		term: "Guards / guardrails",
		definition:
			"Mechanical enforcement around the agent — a guardrails skill, a portable guardrails repo, and restricted SSH enforcement — adopted Dec 23, 2026 and removed Dec 24.",
	},
	{
		term: "CUDA-centric blob",
		definition:
			"The GPU study module's first shape, organized around CUDA; abandoned and rebuilt as vendor-neutral concepts first, then per-platform tracks.",
	},
];

/** URL fragment id for a section heading, derived from its text. */
export function writingSectionId(heading: string): string {
	return heading
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/** Previous/next draft pieces in series order (anchor first). */
export function writingNeighbors(piece: WritingPiece): {
	previous?: WritingPiece;
	next?: WritingPiece;
} {
	const drafts = WRITING_PIECES.filter((p) => p.status === "draft");
	const index = drafts.findIndex((p) => p.slug === piece.slug);
	if (index === -1) return {};
	return { previous: drafts[index - 1], next: drafts[index + 1] };
}

export function findWritingPiece(slug: string): WritingPiece | undefined {
	return WRITING_PIECES.find((piece) => piece.slug === slug);
}

/** Slugs a piece cross-references in its bullets, in order. */
export function writingCrossRefSlugs(piece: WritingPiece): string[] {
	const slugs: string[] = [];
	for (const section of piece.sections) {
		for (const bullet of section.bullets) {
			if (typeof bullet === "string") continue;
			for (const segment of bullet) {
				if (typeof segment !== "string") slugs.push(segment.pieceSlug);
			}
		}
	}
	return slugs;
}

/** Only draft pieces render a page; forthcoming pieces 404. */
export function findRenderablePiece(slug: string): WritingPiece | undefined {
	const piece = findWritingPiece(slug);
	return piece?.status === "draft" ? piece : undefined;
}
