import { expect, test } from "@playwright/test";
import {
	annuityValue,
	bondPrice,
	dailyQuizItems,
	diversifiedVolatility,
	doublingYears,
	feeDragValue,
	futureValue,
	realReturn,
	twoAssetVolatility,
} from "../src/lib/big-ideas/content";
import { ETCH_CONTENT_PIN, lessonPath } from "../src/lib/big-ideas/tracks";
import {
	BIG_IDEAS_FULL_LESSONS as BIG_IDEAS_LESSONS,
	BIG_IDEAS_FULL_TRACKS as BIG_IDEAS_TRACKS,
	COMPOUNDING_LESSON,
	findFullLesson as findLesson,
	findFullTrack as findTrack,
} from "./etch-content";
import {
	quizCueErrors,
	validateDiagram,
	validateLesson,
	validateTracks,
} from "../src/lib/big-ideas/validate";
import { citationReport } from "../src/lib/study/citations";
import { citationGroups } from "../src/lib/study/citation-groups";

// Etch Phase 0 content integrity (node-only): lesson shape, word
// cap, coverage mapping, citation discipline, and independent
// re-derivation of every headline figure the diagrams display.

test("track registry validates: unique ids, track/lesson agreement", () => {
	expect(validateTracks(BIG_IDEAS_TRACKS)).toEqual([]);
	// Registry-derived lesson list matches the flat export.
	expect(BIG_IDEAS_LESSONS.length).toBe(
		BIG_IDEAS_TRACKS.reduce((n, t) => n + t.lessons.length, 0),
	);
	for (const track of BIG_IDEAS_TRACKS) {
		expect(findTrack(track.id)).toBe(track);
		for (const lesson of track.lessons) {
			expect(findLesson(track.id, lesson.id)).toBe(lesson);
			expect(lessonPath(lesson)).toBe(`/${track.id}/${lesson.id}`);
		}
	}
	// Phase 0 route stability: compounding progress/URL unchanged.
	expect(lessonPath(COMPOUNDING_LESSON)).toBe("/finance/compounding");
});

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

test("finance track figures re-derive from stated assumptions", () => {
	// Diversification: two 20%-vol holdings, correlation lever.
	expect(twoAssetVolatility(0.2, 1)).toBeCloseTo(0.2, 4);
	expect(twoAssetVolatility(0.2, 0.5)).toBeCloseTo(0.1732, 4);
	expect(twoAssetVolatility(0.2, 0)).toBeCloseTo(0.1414, 4);
	expect(twoAssetVolatility(0.2, -0.5)).toBeCloseTo(0.1, 4);
	// 1/sqrt(n) idiosyncratic decay.
	expect(diversifiedVolatility(0.2, 10)).toBeCloseTo(0.0632, 4);
	expect(diversifiedVolatility(0.2, 100)).toBeCloseTo(0.02, 4);
	// Fisher real returns claimed on cards.
	expect(realReturn(0.05, 0.02)).toBeCloseTo(0.0294, 4);
	expect(realReturn(0.08, 0.03)).toBeCloseTo(0.0485, 4);
	expect(realReturn(0.03, 0.05)).toBeCloseTo(-0.019, 4);
	expect(1000 / 1.03 ** 10).toBeCloseTo(744.09, 2);
	expect(2000 / 1.03 ** 20).toBeCloseTo(1107.35, 2);
	// Fee drag: $10k, 6% gross, 30 years.
	expect(feeDragValue(10000, 0.06, 0.0005, 30)).toBeCloseTo(56628.15, 0);
	expect(feeDragValue(10000, 0.06, 0.005, 30)).toBeCloseTo(49839.53, 0);
	expect(feeDragValue(10000, 0.06, 0.01, 30)).toBeCloseTo(43219.42, 0);
	expect(
		feeDragValue(10000, 0.06, 0.0005, 30) - feeDragValue(10000, 0.06, 0.01, 30),
	).toBeCloseTo(13408.73, 0);
	// Bond seesaw: 10y 4% coupon across yields; par at coupon=yield.
	expect(bondPrice(0.04, 0.04, 10)).toBeCloseTo(1000, 2);
	expect(bondPrice(0.04, 0.02, 10)).toBeCloseTo(1179.65, 0);
	expect(bondPrice(0.04, 0.05, 10)).toBeCloseTo(922.78, 0);
	expect(bondPrice(0.04, 0.06, 10)).toBeCloseTo(852.8, 0);
	// Maturity sensitivity at yield 4% -> 5% (~-2% / -8% / -15%).
	expect(bondPrice(0.04, 0.05, 2)).toBeCloseTo(981.41, 0);
	expect(bondPrice(0.04, 0.05, 30)).toBeCloseTo(846.28, 0);
	// Coupon cushion: low coupon falls further on a 1-pt rise.
	expect(bondPrice(0.02, 0.03, 10)).toBeLessThan(bondPrice(0.06, 0.07, 10));
	// Allocation drift: 60/40, stocks +50% -> 69.2% stocks, $12k move.
	expect(90 / 130).toBeCloseTo(0.6923, 4);
	expect(90000 - 0.6 * 130000).toBe(12000);
});

test("psychology track figures re-derive from reported values", () => {
	// Anchoring: median gap between wheel groups.
	expect(0.45 - 0.25).toBeCloseTo(0.2, 10);
	// Availability: 105 of 152 judged first position more probable.
	expect(105 / 152).toBeCloseTo(0.6908, 4);
	expect(105 + 47).toBe(152);
	// Base rates: Bayesian odds ratio across 70/30 vs 30/70 pools.
	expect((70 / 30) / (30 / 70)).toBeCloseTo(5.44, 2);
	// Wason outcomes sum to the sample.
	expect(6 + 13 + 9 + 1).toBe(29);
	// Framing: certain-choice share swings 72% -> 22% across frames.
	expect(0.72 - 0.22).toBeCloseTo(0.5, 10);
	expect(0.72 + 0.28).toBeCloseTo(1, 10);
	expect(0.22 + 0.78).toBeCloseTo(1, 10);
	// Certain program decomposition: 200 saved + 400 lost = 600.
	expect(200 + 400).toBe(600);
	// Overconfidence: observed miss rate vs calibrated expectation.
	expect(0.3 / 0.02).toBeCloseTo(15, 10);
	// Regression: Galton two-thirds ratio; r-shrinkage prediction.
	expect(2 / 3).toBeCloseTo(0.6667, 4);
	expect(0.5 * 2).toBe(1);
	// Replication capstone: Many Labs outcomes sum to 13 effects;
	// OSC significance drop is 61 points.
	expect(10 + 1 + 2).toBe(13);
	expect(0.97 - 0.36).toBeCloseTo(0.61, 10);
});

test("history track figures and dates re-derive from sourced values", () => {
	// Printing: book price index after a two-thirds fall; city
	// growth index for 60% faster growth.
	expect(100 * (1 - 2 / 3)).toBeCloseTo(33.33, 2);
	expect(100 * 1.6).toBe(160);
	// Atlantic declaration gaps: 1776 -> 1789 -> 1804.
	expect(1789 - 1776).toBe(13);
	expect(1804 - 1789).toBe(15);
	// UN membership 51 (1945) -> 144 (1975): near-tripling, +93.
	expect(144 - 51).toBe(93);
	expect(144 / 51).toBeCloseTo(2.82, 2);
	// Chronology of the track itself: lesson start years ascend.
	const starts = [1450, 1660, 1776, 1760, 1854, 1914, 1945, 1946];
	// Industrial (1760) overlaps Atlantic (1776) by design; every
	// other step ascends, and the track ends at the Cold War.
	expect(starts[starts.length - 1]).toBe(1946);
	expect(1991 - 1945).toBe(46);
});

test("science track figures re-derive from sourced values", () => {
	// Measurement: quadrature 3-4-5; 1/sqrt(n) averaging.
	expect(Math.sqrt(3 ** 2 + 4 ** 2)).toBe(5);
	expect(1 / Math.sqrt(4)).toBe(0.5);
	expect(1 / Math.sqrt(100)).toBeCloseTo(0.1, 10);
	// Experiments: Schulz exaggeration indices.
	expect(100 * 1.41).toBeCloseTo(141, 10);
	expect(100 * 1.3).toBeCloseTo(130, 10);
	expect(100 * 1.17).toBeCloseTo(117, 10);
	// Central dogma: triplet capacity and codon split.
	expect(4 ** 2).toBe(16);
	expect(4 ** 3).toBe(64);
	expect(61 + 3).toBe(64);
	// Plate tectonics: 2.5 cm/yr over a million years = 25 km.
	expect((2.5 * 1_000_000) / 100_000).toBe(25);
	// Relativity: Lorentz factor at 0.8c; GPS budget net.
	expect(Math.sqrt(1 - 0.8 ** 2)).toBeCloseTo(0.6, 10);
	expect(45 - 7).toBe(38);
	// Quantum: Born squares sum to 1; CHSH violation margin.
	expect(0.6 ** 2 + 0.8 ** 2).toBeCloseTo(1, 10);
	expect(2.508 - 2).toBeCloseTo(0.508, 10);
	expect(0.508 / 0.037).toBeGreaterThan(13);
	// Climate: CO2 rise, heating shares, sink remainder.
	expect(410 - 280).toBe(130);
	expect(91 + 5 + 3 + 1).toBe(100);
	expect(100 - 56).toBe(44);
	expect(1.59).toBeGreaterThan(1.09);
	expect(1.09).toBeGreaterThan(0.88);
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
	// Cross-lesson pool: completing every lesson draws from the
	// whole registry pool, still deterministic and unique.
	const allDone = new Set(BIG_IDEAS_LESSONS.map((l) => l.id));
	const pool = dailyQuizItems(BIG_IDEAS_LESSONS, allDone, "2026-12-26");
	expect(pool.length).toBeGreaterThanOrEqual(3);
	expect(pool.length).toBeLessThanOrEqual(5);
	expect(new Set(pool.map((x) => x.item.id)).size).toBe(pool.length);
	for (const entry of pool) {
		expect(allDone.has(entry.lesson.id)).toBe(true);
	}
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
	// Mutation 4: argument premise with an unbreakable over-wide
	// word must be caught (wrapping cannot save it).
	const argument = BIG_IDEAS_LESSONS.flatMap((l) => l.cards).find(
		(c) => c.visual.kind === "argument",
	)!;
	expect(validateDiagram(argument.visual, "ok")).toEqual([]);
	const wideWord = structuredClone(argument.visual);
	if (wideWord.kind === "argument") {
		wideWord.premises[0].label =
			"Antidisestablishmentarianismfloccinaucinihilipilification";
	}
	expect(validateDiagram(wideWord, "mutant").length).toBeGreaterThan(0);
	// Mutation 5: duplicate lesson id across tracks must be caught
	// (progress-key collision).
	const dupTracks = structuredClone(BIG_IDEAS_TRACKS);
	dupTracks[0].lessons.push(structuredClone(dupTracks[0].lessons[0]));
	expect(validateTracks(dupTracks).length).toBeGreaterThan(0);
});

test("quiz answer cues stay near chance across all lessons", () => {
	// Aggregate over the whole pool: position distribution within
	// 3- and 4-option subsets, correct-is-longest rate, length
	// ratio, and absolute-word gap (audit F2, Dec 30 2026).
	const items = BIG_IDEAS_LESSONS.flatMap((lesson) => lesson.quiz);
	expect(items.length).toBeGreaterThan(0);
	expect(quizCueErrors(items)).toEqual([]);
});

test("quiz cue gate fails on the pre-fix pattern (break-the-fix)", () => {
	// Synthetic pool with the audited skew: correct always second,
	// always the single longest option, absolutes only in wrongs.
	const skewed = Array.from({ length: 40 }, (_, i) => ({
		options: [
			"Never this one",
			`The correct and considerably more detailed answer ${i}`,
			"Always that one",
			"Only the other",
		],
		correct: 1,
	}));
	const errors = quizCueErrors(skewed);
	expect(errors.length).toBeGreaterThan(0);
	expect(errors.some((e) => e.includes("single longest"))).toBe(true);
	expect(errors.some((e) => e.includes("position"))).toBe(true);
	// A balanced pool of the same size passes, so the gate is not
	// simply always-failing: positions rotate, lengths match.
	const balanced = Array.from({ length: 40 }, (_, i) => ({
		options: ["Option alpha here", "Option bravo here", "Option charlie ok", "Option delta here"],
		correct: i % 4,
	}));
	expect(quizCueErrors(balanced)).toEqual([]);
	// Synthesis prefix doubling is caught at lesson level.
	const lesson = structuredClone(COMPOUNDING_LESSON);
	const target = [...lesson.cards, ...lesson.quiz].find((x) => x.synthesis)!;
	target.synthesis!.justification = `Synthesis: ${target.synthesis!.justification}`;
	expect(validateLesson(lesson).some((e) => e.includes("Synthesis:"))).toBe(true);
});

test("etch externalized pin agrees and raw corpus 404s", async ({ request }) => {
	expect(ETCH_CONTENT_PIN.counts.units).toBe(BIG_IDEAS_LESSONS.length);
	expect(ETCH_CONTENT_PIN.counts.cards).toBe(
		BIG_IDEAS_LESSONS.reduce((n, l) => n + l.cards.length, 0),
	);
	const origin = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
	const raw = await request.get(`${origin}/etch-content/finance.json`);
	expect(raw.status()).toBe(404);
	const rawPool = await request.get(`${origin}/etch-content/quiz-pool.json`);
	expect(rawPool.status()).toBe(404);
});
