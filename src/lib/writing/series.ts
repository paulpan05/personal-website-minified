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

export interface WritingSection {
	heading: string;
	/** Dated anecdote / evidence bullets for the owner to rewrite. */
	bullets: string[];
}

export interface WritingPiece {
	slug: string;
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
	"Disclosure: this series is written by the owner, with the agent as editor/researcher — outlines, evidence gathering, and platform work. The form is part of the subject.";

export const ECONOMICS_NOTE =
	"Context, once: the systems described are live but non-commercial by design — learning, church, and craft. The real spend is subscriptions, domains, and hosting; a subsidized agent allowance changes commissioning behavior (commission bigger than feels reasonable, let the gates catch the excess).";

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
					"Agent as infrastructure: custom connectors and scoped API access replacing dashboard clicking; a separate OAuth project per surface so consent screens name the surface being signed into (owner decision, Dec 24, 2026). Patterns only — no topology or scopes in print.",
					"Other agents orchestrated from inside the agent: coding CLIs run as subprocesses on the agent's machine, usage billing to the owner's own subscriptions (deep-dive: Orchestrating Other Agents).",
				],
			},
			{
				heading: "Commissioning, not prompting",
				bullets: [
					"Multi-hour autonomous builds with review gates, commissioned in a sentence: “work on all until complete”; “push it to finish line, treat approval as approval until finish” (Etch, Dec 24, 2026).",
					"The commission has edges: brainstorming is not build authorization, and a side question does not pause commissioned work (deep-dive: Commissioning vs Prompting).",
				],
			},
			{
				heading: "The gates",
				bullets: [
					"Merge, deploy, and custom domains only on explicit go-ahead; sequential pull requests.",
					"Verify citations before generating content from them, not after; citation coverage enforced in CI (deep-dive: Verification Gates).",
					"Counts derived from the content they describe — never a hardcoded quota set by the agent.",
					"Real-use audit before “done”: render and operate the thing, including a 100%-surface clipping check with a known-bad test proving the gate can fail.",
					"Honest status: quiet-duration reporting, no optimistic filler.",
					"Absence-claim rule: never assert a tool or capability does not exist from a single lookup (deep-dive: Orchestrating Other Agents).",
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
					"Guardrails adopted Dec 23, 2026, removed Dec 24: 3 misses, 0 catches (deep-dive: The Guardrails Experiment).",
					"A project created under owner direction, irreversibly deleted on an inference from its name and date (deep-dive: Deletion on Inference).",
					"Absence claims that were wrong because the check looked in one place (deep-dive: Orchestrating Other Agents).",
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
		status: "forthcoming",
		oneLiner:
			"Guards adopted Dec 23, 2026, removed Dec 24 as net negative: 3 misses, 0 catches. What replaces enforcement?",
		sections: [],
	},
	{
		slug: "deletion-on-inference",
		title: "Deletion on Inference",
		kind: "deep-dive",
		status: "forthcoming",
		oneLiner:
			"A project deleted irreversibly on an inference from name and date. Lesson: list unverified residuals; never delete on inference.",
		sections: [],
	},
	{
		slug: "verification-gates",
		title: "Verification Gates",
		kind: "deep-dive",
		status: "forthcoming",
		oneLiner:
			"Sampling QA that missed systematic slide clipping, citations checked after generation, and the preview bugs only the owner caught.",
		sections: [],
	},
	{
		slug: "orchestrating-other-agents",
		title: "Orchestrating Other Agents",
		kind: "deep-dive",
		status: "forthcoming",
		oneLiner:
			"Running Claude Code and Codex from inside a personal agent — and the absence-claim failures that produced a standing rule.",
		sections: [],
	},
	{
		slug: "commissioning-vs-prompting",
		title: "Commissioning vs Prompting",
		kind: "deep-dive",
		status: "forthcoming",
		oneLiner:
			"Brainstorm is not build authorization, a side question is not a pause, and “treat approval as approval until finish.”",
		sections: [],
	},
];

export function findWritingPiece(slug: string): WritingPiece | undefined {
	return WRITING_PIECES.find((piece) => piece.slug === slug);
}

/** Only draft pieces render a page in Phase 0; forthcoming 404. */
export function findRenderablePiece(slug: string): WritingPiece | undefined {
	const piece = findWritingPiece(slug);
	return piece?.status === "draft" ? piece : undefined;
}
