import { expect, test } from "@playwright/test";

// F2 (all-sites audit 2026-12-31): Study had no needs-review
// absence gate, unlike Etch. Owner approved all needs-review
// disclosures Dec 31, 2026; they are gone everywhere. This gate
// targets review-pending phrasing only: AI-drafted honesty
// disclosure (e.g. Agentic sections, owner-approved) is retained
// by design, and content about unreviewed work is not a
// disclosure.
const REVIEW_PENDING =
	/not human-reviewed|not yet (owner-)?reviewed|not owner-reviewed|awaiting (owner )?review|needs review|review pending|pending review|review-pending/i;

test("review-pending gate pattern catches known-bad phrasing (mutation fixtures)", () => {
	for (const bad of [
		"AI-drafted, not yet owner-reviewed.",
		"not yet reviewed",
		"awaiting owner review",
		"needs review before publication",
		"review pending",
		"pending review",
		"not human-reviewed",
		"review-pending: true",
	]) {
		expect(bad).toMatch(REVIEW_PENDING);
	}
	// Retained honesty disclosure and ordinary content must pass.
	for (const good of [
		"AI-drafted from cited sources and owner-approved December 31, 2026.",
		"unreviewed work queues or gets waved through",
		"custom connectors are not reviewed by Meta",
	]) {
		expect(good).not.toMatch(REVIEW_PENDING);
	}
});

test("no review-pending disclosure in Study content, UI, routes, or docs", async () => {
	const { readdirSync, readFileSync, statSync } = await import("node:fs");
	const { join } = await import("node:path");
	const roots = [
		"src/lib/study",
		"src/lib/dsa",
		"src/components/Study",
		"src/app/agentic-engineering",
		"src/app/agentic-platforms",
		"src/app/ai-engineering",
		"src/app/dsa",
		"src/app/gpu",
		"src/app/knowledge",
		"src/app/library",
		"src/app/quiz",
		"src/app/system-design",
		"docs/study.md",
	];
	const files: string[] = [];
	const walk = (p: string) => {
		if (statSync(p).isDirectory()) {
			for (const e of readdirSync(p)) walk(join(p, e));
		} else if (/\.(ts|tsx|md)$/.test(p)) files.push(p);
	};
	for (const r of roots) walk(r);
	expect(files.length).toBeGreaterThan(100);
	for (const f of files) {
		expect(readFileSync(f, "utf8"), f).not.toMatch(REVIEW_PENDING);
	}
});
