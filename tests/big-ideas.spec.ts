import { expect, test } from "@playwright/test";
import {
	BIG_IDEAS_LESSONS,
	COMPOUNDING_LESSON,
	annuityValue,
	dailyQuizItems,
	doublingYears,
	futureValue,
} from "../src/lib/big-ideas/content";
import { validateDiagram, validateLesson } from "../src/lib/big-ideas/validate";
import { citationReport } from "../src/lib/study/citations";
import { citationGroups } from "../src/lib/study/citation-groups";

// Etch Phase 0 content integrity (node-only): lesson shape, word
// cap, coverage mapping, citation discipline, and independent
// re-derivation of every headline figure the diagrams display.

test("lessons validate: shape, word cap, coverage, diagram budgets", () => {
	for (const lesson of BIG_IDEAS_LESSONS) {
		expect(validateLesson(lesson), lesson.id).toEqual([]);
		expect(lesson.cards.length).toBeGreaterThanOrEqual(8);
		expect(lesson.cards.length).toBeLessThanOrEqual(15);
	}
});

test("every card and quiz item carries a vetted citation or labeled synthesis", () => {
	const report = citationReport(
		citationGroups().filter((g) => g.name.startsWith("big-ideas")),
	);
	expect(report.errors).toEqual([]);
	expect(report.total).toBe(
		BIG_IDEAS_LESSONS.reduce((n, l) => n + l.cards.length + l.quiz.length, 0),
	);
});

test("diagram figures re-derive from stated assumptions", () => {
	// $1,000 at a hypothetical 5%/yr (CFPB worked example spine).
	expect(futureValue(1000, 0.05, 1)).toBeCloseTo(1050, 2);
	expect(futureValue(1000, 0.05, 2)).toBeCloseTo(1102.5, 2);
	expect(futureValue(1000, 0.05, 10)).toBeCloseTo(1628.89, 2);
	expect(futureValue(1000, 0.05, 30)).toBeCloseTo(4321.94, 2);
	expect(futureValue(1000, 0.05, 40)).toBeCloseTo(7039.99, 2);
	// Rate lever endpoints and ratio claimed on the card (~3.1x).
	expect(futureValue(1000, 0.03, 30)).toBeCloseTo(2427.26, 2);
	expect(futureValue(1000, 0.07, 30)).toBeCloseTo(7612.26, 2);
	expect(futureValue(1000, 0.07, 30) / futureValue(1000, 0.03, 30)).toBeCloseTo(3.14, 2);
	// Rule of 72 vs exact doubling.
	expect(doublingYears(0.06)).toBeCloseTo(11.9, 1);
	expect(doublingYears(0.09)).toBeCloseTo(8.04, 2);
	// Contributions: $2,400/yr, 30 years, 5%.
	expect(annuityValue(2400, 0.05, 30)).toBeCloseTo(159453.23, 2);
	// Early vs late saver.
	const early = annuityValue(2400, 0.05, 10) * 1.05 ** 20;
	const late = annuityValue(2400, 0.05, 20);
	expect(early).toBeCloseTo(80094.94, 2);
	expect(late).toBeCloseTo(79358.29, 2);
	expect(early).toBeGreaterThan(late);
	// Frequency deltas claimed on the card (~$18 monthly).
	expect(1000 * (1 + 0.05 / 12) ** 120 - futureValue(1000, 0.05, 10)).toBeCloseTo(18.11, 2);
	expect(1000 * (1 + 0.05 / 365) ** 3650 - futureValue(1000, 0.05, 10)).toBeCloseTo(19.77, 2);
	// Inflation: purchasing power after 30 years at 5% nominal / 2% inflation.
	expect(1000 * (1.05 / 1.02) ** 30).toBeCloseTo(2386.02, 2);
	// Debt: $1,000 at 24% APR compounded daily for 3 years.
	expect(1000 * (1 + 0.24 / 365) ** 1095).toBeCloseTo(2053.95, 2);
});

test("daily quiz draws only from completed lessons, deterministically", () => {
	expect(dailyQuizItems(BIG_IDEAS_LESSONS, new Set(), "2026-12-25")).toEqual([]);
	const done = new Set([COMPOUNDING_LESSON.id]);
	const a = dailyQuizItems(BIG_IDEAS_LESSONS, done, "2026-12-25");
	const b = dailyQuizItems(BIG_IDEAS_LESSONS, done, "2026-12-25");
	expect(a.map((x) => x.item.id)).toEqual(b.map((x) => x.item.id));
	expect(a.length).toBeGreaterThanOrEqual(3);
	expect(a.length).toBeLessThanOrEqual(5);
	expect(new Set(a.map((x) => x.item.id)).size).toBe(a.length);
});

test("diagram validator fails on known-bad mutations (break-the-fix)", () => {
	const card = COMPOUNDING_LESSON.cards.find((c) => c.id === "time-exponent")!;
	expect(validateDiagram(card.visual, "ok")).toEqual([]);
	// Mutation 1: over-long bar label must be caught.
	const longLabel = structuredClone(card.visual);
	if (longLabel.kind === "bars") longLabel.bars[0].label = "An extremely long label that clips";
	expect(validateDiagram(longLabel, "mutant").length).toBeGreaterThan(0);
	// Mutation 2: negative bar value must be caught.
	const negative = structuredClone(card.visual);
	if (negative.kind === "bars") negative.bars[0].value = -5;
	expect(validateDiagram(negative, "mutant").length).toBeGreaterThan(0);
	// Mutation 3: timeline span label wider than its span.
	const timeline = COMPOUNDING_LESSON.cards.find((c) => c.id === "starting-earlier")!;
	const wideSpan = structuredClone(timeline.visual);
	if (wideSpan.kind === "timeline") {
		wideSpan.rows[0].spans[0].label = "A span label far too wide for ten years";
	}
	expect(validateDiagram(wideSpan, "mutant").length).toBeGreaterThan(0);
});
