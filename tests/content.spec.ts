import { expect, test } from "@playwright/test";
import { CARDS, PRACTICE, QUIZ, UNITS } from "../src/lib/study/system-design/content";
import { SYSTEM_DESIGN_RUBRICS } from "../src/lib/study/system-design/rubrics";
import {
	DSA_EXERCISES,
	DSA_FLASHCARDS,
	DSA_QUIZ,
	DSA_UNITS,
} from "../src/lib/dsa/content";
import { DSA_EXERCISES_SERVER } from "../src/lib/dsa/exercises-server";
import { RUBRIC_SECTIONS } from "../src/lib/study/types";
import { LIBRARY_CARDS, LIBRARY_QUIZ } from "../src/lib/study/library-assessment";
import { LIBRARY_FAMILIES } from "../src/lib/study/library";
import {
	citationReport,
	formatCitationReport,
	validateCitationItem,
	validateRegistry,
} from "../src/lib/study/citations";
import { citationGroups } from "../src/lib/study/citation-groups";

// Content integrity: vetted-source rule + judging completeness.
// These run in Node (no browser) as part of `npm test`.

function unique(ids: string[], label: string) {
	expect(new Set(ids).size, `${label} ids unique`).toBe(ids.length);
}

test("system design content integrity", () => {
	unique(UNITS.map((u) => u.id), "sd units");
	unique(CARDS.map((c) => c.id), "sd cards");
	unique(QUIZ.map((q) => q.id), "sd quiz");
	for (const unit of UNITS) {
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) expect(s.url).toMatch(/^https?:\/\//);
	}
	const unitIds = new Set(UNITS.map((u) => u.id));
	for (const card of CARDS) expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
});

test("every practice prompt has a complete rubric", () => {
	expect(SYSTEM_DESIGN_RUBRICS.length).toBe(PRACTICE.length);
	for (const prompt of PRACTICE) {
		const rubric = SYSTEM_DESIGN_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		if (!rubric) continue;
		const sum = rubric.criteria.reduce((acc, c) => acc + c.points, 0);
		expect(sum, `${prompt.id} points`).toBe(rubric.totalPoints);
		unique(rubric.criteria.map((c) => c.id), `${prompt.id} criteria`);
		for (const section of RUBRIC_SECTIONS) {
			expect(
				rubric.criteria.some((c) => c.section === section),
				`${prompt.id} criterion in ${section}`,
			).toBe(true);
			expect(
				(rubric.modelAnswer[section] ?? "").length,
				`${prompt.id} model answer ${section}`,
			).toBeGreaterThan(0);
		}
		expect(rubric.sources.length, `${prompt.id} sources`).toBeGreaterThan(0);
	}
});

test("dsa content integrity", () => {
	expect(DSA_UNITS.length).toBeGreaterThanOrEqual(18);
	unique(DSA_UNITS.map((u) => u.id), "dsa units");
	unique(DSA_FLASHCARDS.map((c) => c.id), "dsa cards");
	unique(DSA_QUIZ.map((q) => q.id), "dsa quiz");
	unique(DSA_EXERCISES.map((e) => e.id), "dsa exercises");
	const unitIds = new Set(DSA_UNITS.map((u) => u.id));
	for (const unit of DSA_UNITS) {
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) expect(s.url).toMatch(/^https?:\/\//);
		expect(unit.reading.length, `${unit.id} reading`).toBeGreaterThan(0);
	}
	for (const card of DSA_FLASHCARDS) expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of DSA_QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
	}
	// Plans: accelerated is a proper subset; normal weeks cover the span.
	const accelerated = DSA_UNITS.filter((u) => u.accelerated);
	expect(accelerated.length).toBeGreaterThan(0);
	expect(accelerated.length).toBeLessThan(DSA_UNITS.length);
});

test("every dsa exercise has hidden tests and reference solutions", () => {
	expect(DSA_EXERCISES_SERVER.length).toBe(DSA_EXERCISES.length);
	for (const exercise of DSA_EXERCISES) {
		const server = DSA_EXERCISES_SERVER.find((e) => e.id === exercise.id);
		expect(server, exercise.id).toBeTruthy();
		if (!server) continue;
		expect(server.tests.length, `${exercise.id} tests`).toBeGreaterThanOrEqual(5);
		for (const t of server.tests) {
			expect(typeof t.stdin).toBe("string");
			expect(typeof t.expectedStdout).toBe("string"); // may legitimately be empty
		}
		expect(server.referencePython.length, `${exercise.id} py ref`).toBeGreaterThan(0);
		expect(server.referenceCpp.length, `${exercise.id} cpp ref`).toBeGreaterThan(0);
		expect(exercise.sources.length, `${exercise.id} sources`).toBeGreaterThan(0);
		expect(exercise.sampleInput.length).toBeGreaterThan(0);
		expect(exercise.sampleOutput.length).toBeGreaterThan(0);
	}
});

test("library assessment integrity", () => {
	unique(LIBRARY_CARDS.map((c) => c.id), "library cards");
	unique(LIBRARY_QUIZ.map((q) => q.id), "library quiz");
	const familyIds = new Set(LIBRARY_FAMILIES.map((f) => f.id));
	for (const card of LIBRARY_CARDS) expect(familyIds.has(card.unitId), card.id).toBe(true);
	for (const q of LIBRARY_QUIZ) {
		expect(familyIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	for (const fam of LIBRARY_FAMILIES) {
		expect(LIBRARY_CARDS.some((c) => c.unitId === fam.id), fam.id).toBe(true);
		expect(LIBRARY_QUIZ.some((q) => q.unitId === fam.id), fam.id).toBe(true);
	}
});

test("citation check: every bullet/card/quiz/exercise/prompt is cited or labeled synthesis", () => {
	const report = citationReport(citationGroups());
	// Coverage report in test output: cited vs synthesis per group.
	console.log(formatCitationReport(report));
	expect(report.errors, report.errors.join("\n")).toEqual([]);
	expect(report.cited + report.synthesis).toBe(report.total);
	expect(report.total).toBeGreaterThan(0);
});

test("citation validator rejects missing/unresolved/locator-less/disallowed citations", () => {
	expect(validateCitationItem({ label: "x" }).join(" ")).toMatch(/missing citation/);
	expect(
		validateCitationItem({
			label: "x",
			sourceRefs: [{ sourceId: "no-such-source", locator: "Ch. 1" }],
		}).join(" "),
	).toMatch(/unresolved sourceId/);
	expect(
		validateCitationItem({
			label: "x",
			sourceRefs: [{ sourceId: "ddia-2e", locator: "" }],
		}).join(" "),
	).toMatch(/missing a chapter\/section locator/);
	expect(
		validateCitationItem({
			label: "x",
			sourceRefs: [{ sourceId: "ddia-2e", locator: "Ch. 1" }],
			synthesis: { justification: "both at once is not allowed here" },
		}).join(" "),
	).toMatch(/exactly one/);
	expect(
		validateCitationItem({ label: "x", synthesis: { justification: "short" } }).join(" "),
	).toMatch(/needs a justification/);
	expect(
		validateRegistry([
			{
				id: "some-blog",
				title: "A blog post",
				shortLabel: "Blog",
				url: "https://example.com/post",
				// @ts-expect-error disallowed kind must fail at runtime too
				kind: "blog",
			},
		]).join(" "),
	).toMatch(/disallowed kind "blog"/);
	expect(
		validateCitationItem({
			label: "x",
			sourceRefs: [{ sourceId: "ddia-2e", locator: "Ch. 1" }],
		}),
	).toEqual([]);
});
