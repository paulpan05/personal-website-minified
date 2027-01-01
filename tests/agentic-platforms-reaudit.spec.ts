import { expect, test } from "@playwright/test";
import {
	CARDS as PLATFORM_CARDS,
	QUIZ as PLATFORM_QUIZ,
	UNITS as PLATFORM_UNITS,
} from "../content/study/agentic-platforms/content";
import { quizCueErrors } from "../src/lib/study/quiz-cue-logic";

// External re-audit 2026-12-31 (PR #174): the github-copilot unit
// called itself "Muse" in its title, notes, all 10 card fronts,
// 7 quiz stems and the practice model answer, duplicating the real
// Muse unit's stems; and the templated q-economics subtype had
// the correct option uniquely longest in 34/34 items while the
// whole-bank cue gate stayed green. These gates close both classes:
// canonical display names per unit id, and cue limits per quiz
// subtype, not only per bank.

const DISPLAY_NAMES: Record<string, string> = {
	"claude-code": "Claude Code",
	codex: "Codex",
	opencode: "OpenCode",
	"gemini-cli-antigravity": "Gemini CLI → Antigravity",
	cline: "Cline",
	"github-copilot": "GitHub Copilot",
	cursor: "Cursor → Grok Build",
	devin: "Devin",
	"chatgpt-deep-research": "ChatGPT Deep Research",
	"gemini-deep-research": "Gemini Deep Research",
	"perplexity-research": "Perplexity Research and Computer",
	"claude-cowork": "Claude Cowork",
	"microsoft-copilot-cowork": "Microsoft Copilot Cowork and Studio",
	"gemini-tasks": "Gemini Tasks (formerly Spark)",
	"data-agents": "Data agents",
	comet: "Comet",
	"gemini-in-chrome": "Gemini in Chrome",
	"chatgpt-cloud-browser": "ChatGPT cloud browser",
	"claude-in-chrome": "Claude in Chrome",
	muse: "Muse",
	openclaw: "OpenClaw",
	manus: "Manus",
	"openai-dots": "OpenAI dots",
	"salesforce-agentforce": "Salesforce Agentforce",
	"fin-intercom": "Fin (Intercom)",
	n8n: "n8n",
	"zapier-ai": "Zapier AI",
	sierra: "Sierra",
	langgraph: "LangGraph",
	"openai-agents-sdk": "OpenAI Agents SDK",
	"claude-agent-sdk": "Claude Agent SDK",
	crewai: "CrewAI",
	"microsoft-agent-framework": "Microsoft Agent Framework",
	"google-adk": "Google ADK",
};

interface NamedUnit {
	id: string;
	title: string;
}
interface NamedCard {
	id: string;
	unitId: string;
	front: string;
}
interface NamedQuiz {
	id: string;
	unitId: string;
	question: string;
}

function platformNameErrors(
	units: readonly NamedUnit[],
	cards: readonly NamedCard[],
	quiz: readonly NamedQuiz[],
): string[] {
	const errors: string[] = [];
	const names = Object.entries(DISPLAY_NAMES);
	for (const unit of units) {
		const name = DISPLAY_NAMES[unit.id];
		if (!name) {
			errors.push(`${unit.id}: no canonical display name registered`);
			continue;
		}
		if (!unit.title.startsWith(`${name}:`)) {
			errors.push(
				`${unit.id}: title "${unit.title}" does not head with its own display name "${name}"`,
			);
		}
		for (const [otherId, otherName] of names) {
			if (otherId !== unit.id && unit.title.startsWith(`${otherName}:`)) {
				errors.push(
					`${unit.id}: title is headed by another unit's display name "${otherName}" (${otherId})`,
				);
			}
		}
	}
	for (const card of cards) {
		const name = DISPLAY_NAMES[card.unitId];
		if (name && !card.front.includes(name)) {
			errors.push(
				`${card.id}: card front does not name its own platform "${name}": "${card.front}"`,
			);
		}
	}
	for (const q of quiz) {
		const name = DISPLAY_NAMES[q.unitId];
		if (name && !q.question.includes(name)) {
			errors.push(
				`${q.id}: quiz stem does not name its own platform "${name}": "${q.question}"`,
			);
		}
	}
	// A name swap duplicates the victim unit's templated stems.
	const fronts = new Map<string, string>();
	for (const card of cards) {
		const prev = fronts.get(card.front);
		if (prev && prev !== card.unitId) {
			errors.push(
				`card front duplicated across units ${prev} and ${card.unitId}: "${card.front}"`,
			);
		}
		fronts.set(card.front, card.unitId);
	}
	const stems = new Map<string, string>();
	for (const q of quiz) {
		const prev = stems.get(q.question);
		if (prev && prev !== q.unitId) {
			errors.push(
				`quiz stem duplicated across units ${prev} and ${q.unitId}: "${q.question}"`,
			);
		}
		stems.set(q.question, q.unitId);
	}
	return errors;
}

test("agentic platforms units carry their own display name (re-audit M1)", () => {
	expect(Object.keys(DISPLAY_NAMES).sort()).toEqual(
		PLATFORM_UNITS.map((u) => u.id).sort(),
	);
	expect(
		platformNameErrors(PLATFORM_UNITS, PLATFORM_CARDS, PLATFORM_QUIZ),
	).toEqual([]);
});

test("platform name gate catches the pre-fix Muse swap (mutation fixture)", () => {
	// Pre-fix AP6 shape: github-copilot titled/stemmed as Muse,
	// duplicating the muse unit's card front and quiz stem.
	const units = [
		{
			id: "github-copilot",
			title: "Muse: IDE agent, CLI, cloud agent and custom agents",
		},
		{ id: "muse", title: "Muse: Meta personal agent — self-reference disclosed" },
	];
	const cards = [
		{
			id: "github-copilot-c-identity",
			unitId: "github-copilot",
			front: "What is Muse, and what is it not?",
		},
		{ id: "muse-c-identity", unitId: "muse", front: "What is Muse, and what is it not?" },
	];
	const quiz = [
		{
			id: "github-copilot-q-config",
			unitId: "github-copilot",
			question: "Which configuration/context system does Muse use?",
		},
		{
			id: "muse-q-config",
			unitId: "muse",
			question: "Which configuration/context system does Muse use?",
		},
	];
	const errors = platformNameErrors(units, cards, quiz);
	expect(errors.length).toBeGreaterThanOrEqual(5);
	expect(errors.join("\n")).toMatch(/headed by another unit's display name "Muse"/);
	expect(errors.join("\n")).toMatch(/card front duplicated across units/);
	expect(errors.join("\n")).toMatch(/quiz stem duplicated across units/);
	// The correctly named shape passes.
	const fixed = platformNameErrors(
		[
			{
				id: "github-copilot",
				title: "GitHub Copilot: IDE agent, CLI, cloud agent and custom agents",
			},
			units[1],
		],
		[
			{
				id: "github-copilot-c-identity",
				unitId: "github-copilot",
				front: "What is GitHub Copilot, and what is it not?",
			},
			cards[1],
		],
		[
			{
				id: "github-copilot-q-config",
				unitId: "github-copilot",
				question: "Which configuration/context system does GitHub Copilot use?",
			},
			quiz[1],
		],
	);
	expect(fixed).toEqual([]);
});

test("agentic platforms quiz subtypes carry no length cue (re-audit S1)", () => {
	// Whole-bank limits can hide a templated subtype whose correct
	// option is always longest (q-economics was 34/34). Apply the
	// same cue limits per subtype.
	const bySubtype = new Map<string, typeof PLATFORM_QUIZ>();
	for (const q of PLATFORM_QUIZ) {
		const subtype = q.id.slice(q.unitId.length + 1);
		bySubtype.set(subtype, [...(bySubtype.get(subtype) ?? []), q]);
	}
	expect([...bySubtype.keys()].sort()).toEqual([
		"q-auto",
		"q-config",
		"q-deleg",
		"q-economics",
		"q-failure",
		"q-mig",
		"q-perms",
		"q-tools",
	]);
	const errors = [...bySubtype.entries()].flatMap(([subtype, items]) =>
		quizCueErrors(`agentic-platforms/${subtype}`, items),
	);
	expect(errors).toEqual([]);
});

test("subtype cue gate catches an always-longest subtype (mutation fixture)", () => {
	const items = Array.from({ length: 34 }, (_, i) => ({
		id: `unit-${i}-q-economics`,
		unitId: `unit-${i}`,
		question: "You need the current quota or price. What is required?",
		options: [
			"Read current plan terms in product; this section states no quota",
			"Use the limit printed in an old team runbook",
			"Use the quota quoted in a comparison blog from last year",
			"Assume the free tier limits apply to every paid workspace",
		],
		correct: 0,
		explanation: "Prices fast-stale.",
	}));
	const errors = quizCueErrors("agentic-platforms/q-economics", items as never);
	expect(errors.join("\n")).toMatch(/uniquely longest in 34\/34/);
});
