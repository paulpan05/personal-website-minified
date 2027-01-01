import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { LEADERSHIP_REFERENCE } from "../content/study/leadership/reference";
import { dedupeSources } from "../src/lib/study/source-list";
import { CARDS, PRACTICE, QUIZ, UNITS } from "../content/study/system-design/content";
import { SYSTEM_DESIGN_RUBRICS } from "../content/study/system-design/rubrics";
import {
	DSA_EXERCISES,
	DSA_FLASHCARDS,
	DSA_QUIZ,
	DSA_UNITS,
} from "../content/dsa/content";
import { DSA_EXERCISES_SERVER } from "../src/lib/dsa/exercises-server";
import { RUBRIC_SECTIONS, promptJudgedSections } from "../src/lib/study/types";
import { validateRubric } from "../src/lib/study/rubric-logic";
import { LIBRARY_CARDS, LIBRARY_QUIZ } from "../content/study/library-assessment";
import { LIBRARY_FAMILIES } from "../src/lib/study/library";
import {
	citationReport,
	formatCitationReport,
	validateCitationItem,
	validateRegistry,
} from "../src/lib/study/citations";
import { citationGroups } from "../src/lib/study/citation-groups";
import { loadAllHistoryUnits } from "../src/lib/history/unit-data";
import {
	CARDS as LEADERSHIP_CARDS,
	PRACTICE as LEADERSHIP_PRACTICE,
	QUIZ as LEADERSHIP_QUIZ,
	UNITS as LEADERSHIP_UNITS,
} from "../content/study/leadership/content";
import { LEADERSHIP_RUBRICS } from "../content/study/leadership/rubrics";
import {
	CARDS as GPU_CARDS,
	GPU_EXERCISES,
	PRACTICE as GPU_PRACTICE,
	QUIZ as GPU_QUIZ,
	UNITS as GPU_UNITS,
} from "../content/study/gpu/content";
import { GPU_EXERCISES_SERVER } from "../src/lib/study/gpu/exercises-server";
import { GPU_RUBRICS } from "../content/study/gpu/rubrics";
import { nextGpuPractice } from "../src/lib/study/gpu/next-practice";
import {
	AI_EXERCISES,
	CARDS as AI_CARDS,
	PRACTICE as AI_PRACTICE,
	QUIZ as AI_QUIZ,
	UNITS as AI_UNITS,
} from "../content/study/ai-engineering/content";
import { AI_EXERCISES_SERVER } from "../src/lib/study/ai-engineering/exercises-server";
import { AI_RUBRICS } from "../content/study/ai-engineering/rubrics";
import { nextAiPractice } from "../src/lib/study/ai-engineering/next-practice";
import {
	CARDS as MOBILE_CARDS,
	MOBILE_EXERCISES,
	PRACTICE as MOBILE_PRACTICE,
	QUIZ as MOBILE_QUIZ,
	UNITS as MOBILE_UNITS,
} from "../content/study/mobile/content";
import { MOBILE_EXERCISES_SERVER } from "../src/lib/study/mobile/exercises-server";
import { MOBILE_RUBRICS } from "../content/study/mobile/rubrics";
import { nextMobilePractice } from "../src/lib/study/mobile/next-practice";
import {
	CARDS as RELIABILITY_CARDS,
	PRACTICE as RELIABILITY_PRACTICE,
	QUIZ as RELIABILITY_QUIZ,
	UNITS as RELIABILITY_UNITS,
} from "../content/study/reliability/content";
import { RELIABILITY_RUBRICS } from "../content/study/reliability/rubrics";
import {
	AGENTIC_RUBRICS,
	CARDS as AGENTIC_CARDS,
	PRACTICE as AGENTIC_PRACTICE,
	QUIZ as AGENTIC_QUIZ,
	UNITS as AGENTIC_UNITS,
} from "../content/study/agentic-engineering/content";
import {
	PLATFORM_RUBRICS,
	CARDS as PLATFORM_CARDS,
	PRACTICE as PLATFORM_PRACTICE,
	QUIZ as PLATFORM_QUIZ,
	UNITS as PLATFORM_UNITS,
} from "../content/study/agentic-platforms/content";
import {
	CARDS as DISTRIBUTED_CARDS,
	DISTRIBUTED_EXERCISES,
	PRACTICE as DISTRIBUTED_PRACTICE,
	QUIZ as DISTRIBUTED_QUIZ,
	UNITS as DISTRIBUTED_UNITS,
} from "../content/study/distributed-deep/content";
import { DISTRIBUTED_EXERCISES_SERVER } from "../src/lib/study/distributed-deep/exercises-server";
import { DISTRIBUTED_RUBRICS } from "../content/study/distributed-deep/rubrics";
import { nextDistributedPractice } from "../src/lib/study/distributed-deep/next-practice";
import {
	GPU_PLATFORMS,
	GPU_PLATFORM_FAMILIES,
	gpuPlatformFamily,
	gpuPlatformUnitId,
	isGpuPlatform,
} from "../src/lib/study/gpu/platforms";
import { GPU_PLATFORM_TABLES } from "../content/study/gpu/platform-tables";
import {
	GPU_PLATFORM_CARDS,
	GPU_PLATFORM_QUIZ,
} from "../content/study/gpu/platform-assessment";
import {
	quizCueErrors,
	quizLetterReferenceErrors,
} from "../src/lib/study/quiz-cue-logic";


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
		// Generic completeness: criteria/model answers key the
		// prompt's judged answer sections, points sum to the total.
		expect(validateRubric(prompt, rubric), prompt.id).toEqual([]);
		// SD prompts keep the default seven judged sections.
		expect(promptJudgedSections(prompt).map((s) => s.id)).toEqual([
			...RUBRIC_SECTIONS,
		]);
		if (prompt.unitId) {
			expect(
				UNITS.some((u) => u.id === prompt.unitId),
				`${prompt.id} unitId`,
			).toBe(true);
		}
	}
});

test("leadership pilot content integrity", () => {
	unique(LEADERSHIP_UNITS.map((u) => u.id), "leadership units");
	unique(LEADERSHIP_CARDS.map((c) => c.id), "leadership cards");
	unique(LEADERSHIP_QUIZ.map((q) => q.id), "leadership quiz");
	unique(LEADERSHIP_PRACTICE.map((p) => p.id), "leadership prompts");
	const unitIds = new Set(LEADERSHIP_UNITS.map((u) => u.id));
	for (const unit of LEADERSHIP_UNITS) {
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) {
			expect(s.url).toMatch(/^https?:\/\//);
			expect(s.kind.length, `${unit.id} source kind`).toBeGreaterThan(0);
		}
		expect(unit.reading.length, `${unit.id} reading`).toBeGreaterThan(0);
		expect(unit.hours, `${unit.id} hours`).toBeGreaterThan(0);
	}
	// Pilot unit L2 is in both plans (roadmap A+N).
	const designDocs = LEADERSHIP_UNITS.find((u) => u.id === "design-docs");
	expect(designDocs?.accelerated).toBe(true);
	for (const card of LEADERSHIP_CARDS)
		expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of LEADERSHIP_QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	// Every prompt is unit-linked, defines its own answer sections,
	// and has a complete rubric summing to its total.
	expect(LEADERSHIP_RUBRICS.length).toBe(LEADERSHIP_PRACTICE.length);
	for (const prompt of LEADERSHIP_PRACTICE) {
		expect(prompt.unitId && unitIds.has(prompt.unitId), prompt.id).toBe(true);
		expect(prompt.answerSections?.length, prompt.id).toBeGreaterThan(0);
		const rubric = LEADERSHIP_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		if (!rubric) continue;
		expect(validateRubric(prompt, rubric), prompt.id).toEqual([]);
		expect(rubric.totalPoints, prompt.id).toBe(100);
	}
	// Reference tab covers every unit, with no orphan entries.
	expect(Object.keys(LEADERSHIP_REFERENCE).sort()).toEqual(
		LEADERSHIP_UNITS.map((u) => u.id).sort(),
	);
	for (const unit of LEADERSHIP_UNITS) {
		const entry = LEADERSHIP_REFERENCE[unit.id];
		expect(entry.framework.length, unit.id).toBeGreaterThan(0);
		expect(entry.checks.length, unit.id).toBeGreaterThanOrEqual(3);
		unique(entry.checks, `${unit.id} reference checks`);
	}
	// Aggregated Reference sources dedupe (books cited by several
	// units previously rendered duplicate React keys/rows).
	const aggregated = LEADERSHIP_UNITS.flatMap((u) => u.sources);
	const deduped = dedupeSources(aggregated);
	expect(deduped.length).toBeLessThan(aggregated.length);
	unique(
		deduped.map((s) => `${s.url}-${s.title}`),
		"leadership reference source keys",
	);
});

test("source lists dedupe without duplicate keys in every section", () => {
	const sections: Array<[string, Array<{ sources: Array<{ title: string; url: string; kind: string }> }>]> = [
		["system-design", UNITS],
		["dsa", DSA_UNITS],
		["leadership", LEADERSHIP_UNITS],
		["gpu", GPU_UNITS],
		["ai-engineering", AI_UNITS],
		["mobile", MOBILE_UNITS],
		["reliability", RELIABILITY_UNITS],
		["distributed-deep", DISTRIBUTED_UNITS],
		["agentic-engineering", AGENTIC_UNITS],
		["agentic-platforms", PLATFORM_UNITS],
	];
	for (const [name, units] of sections) {
		const deduped = dedupeSources(units.flatMap((u) => u.sources));
		unique(
			deduped.map((s) => `${s.url}-${s.title}`),
			`${name} aggregated source keys`,
		);
		// Per-unit lists render directly; they must already be clean.
		for (const unit of units) {
			unique(
				unit.sources.map((s) => `${s.url}-${s.title}`),
				`${name} unit source keys`,
			);
		}
	}
});

test("gpu occupancy spec, sample, and hidden tests agree on limiter names", () => {
	const exercise = GPU_EXERCISES.find(
		(e) => e.id === "gpu-ex-occupancy-calculator",
	);
	expect(exercise).toBeTruthy();
	if (!exercise) return;
	const limiters = ["registers", "scratchpad", "threads", "workgroups"];
	for (const name of limiters) {
		expect(exercise.statement).toContain(name);
		expect(exercise.outputFormat).toContain(name);
	}
	const publicText = [
		exercise.statement,
		exercise.inputFormat,
		exercise.outputFormat,
		...exercise.constraints,
		...exercise.hints,
	].join("\n");
	expect(publicText).not.toContain("Percompute");
	expect(publicText).not.toContain("sharedPerSM");
	expect(exercise.sampleOutput.trim().split(/\s+/).at(-1)).toBe("scratchpad");
	const server = GPU_EXERCISES_SERVER.find((e) => e.id === exercise.id);
	expect(server).toBeTruthy();
	if (!server) return;
	for (const t of server.tests) {
		expect(limiters, t.stdin).toContain(
			t.expectedStdout.trim().split(/\s+/).at(-1),
		);
	}
	expect(server.referencePython).toContain('"scratchpad"');
	expect(server.referencePython).toContain('"workgroups"');
	expect(server.referenceCpp).toContain('"scratchpad"');
	expect(server.referenceCpp).toContain('"workgroups"');
});

test("lecture copy carries no stale batch or hardcoded tier claims", () => {
	const files = [
		"docs/study.md",
		"src/components/Study/ReliabilitySection.tsx",
		"src/components/Study/LeadershipSection.tsx",
		"content/study/reliability/content.ts",
		"src/lib/study/sections.ts",
	];
	for (const file of files) {
		const text = readFileSync(file, "utf8");
		expect(text, file).not.toMatch(/separate batch/i);
		expect(text, file).not.toMatch(/lectures arrive/i);
		expect(text, file).not.toMatch(/short lectures only/i);
		expect(text, file).not.toMatch(/each unit has one lecture/i);
		expect(text, file).not.toMatch(/a lecture accompanies every unit/i);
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

test("citation check: every bullet/card/quiz/exercise/prompt is cited or labeled synthesis", async () => {
	const report = citationReport(citationGroups(await loadAllHistoryUnits()));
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

test("gpu content integrity: units, plans, assessment, mixed practice", () => {
	unique(GPU_UNITS.map((u) => u.id), "gpu units");
	unique(GPU_CARDS.map((c) => c.id), "gpu cards");
	unique(GPU_QUIZ.map((q) => q.id), "gpu quiz");
	unique(GPU_EXERCISES.map((e) => e.id), "gpu exercises");
	unique(GPU_PRACTICE.map((p) => p.id), "gpu prompts");
	// Practice ids share one route namespace: no exercise/prompt collision.
	unique(
		[...GPU_EXERCISES.map((e) => e.id), ...GPU_PRACTICE.map((p) => p.id)],
		"gpu practice ids",
	);
	// Roadmap Module 2: 11 units, hours sum to the roadmap total,
	// Accelerated = GPU-1,2,3,5,8,10 (A+N), groupings as mapped.
	expect(GPU_UNITS.length).toBe(11);
	expect(GPU_UNITS.reduce((sum, u) => sum + u.hours, 0)).toBe(54);
	expect(GPU_UNITS.filter((u) => u.accelerated).map((u) => u.id)).toEqual([
		"gpu-architecture-roofline",
		"gpu-execution-model",
		"coalescing-divergence-banks",
		"tiling-onchip-matmul",
		"flashattention-case-study",
		"collectives-cost-models",
	]);
	expect([...new Set(GPU_UNITS.map((u) => u.module))]).toEqual([
		"Architecture",
		"Programming model",
		"Optimization",
		"Systems",
	]);
	const unitIds = new Set(GPU_UNITS.map((u) => u.id));
	for (const unit of GPU_UNITS) {
		expect(unit.id).toMatch(/^[a-z0-9][a-z0-9-]{0,63}$/);
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) {
			expect(s.url).toMatch(/^https?:\/\//);
			expect(s.kind.length, `${unit.id} source kind`).toBeGreaterThan(0);
		}
		expect(unit.reading.length, `${unit.id} reading`).toBeGreaterThan(0);
		expect(unit.hours, `${unit.id} hours`).toBeGreaterThan(0);
		expect(unit.normalWeek, `${unit.id} week`).toBeGreaterThan(0);
		// Every unit is assessed: cards and quiz cover each unit.
		expect(GPU_CARDS.some((c) => c.unitId === unit.id), `${unit.id} cards`).toBe(true);
		expect(GPU_QUIZ.some((q) => q.unitId === unit.id), `${unit.id} quiz`).toBe(true);
		// Every unit has practice of exactly one kind (roadmap mapping).
		const hasExercise = GPU_EXERCISES.some((e) => e.unitId === unit.id);
		const hasPrompt = GPU_PRACTICE.some((p) => p.unitId === unit.id);
		expect(hasExercise !== hasPrompt, `${unit.id} practice kind`).toBe(true);
	}
	for (const card of GPU_CARDS) expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of GPU_QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	// Judged surrogates: hidden tests + both references per exercise.
	expect(GPU_EXERCISES_SERVER.length).toBe(GPU_EXERCISES.length);
	for (const exercise of GPU_EXERCISES) {
		expect(unitIds.has(exercise.unitId), exercise.id).toBe(true);
		const server = GPU_EXERCISES_SERVER.find((e) => e.id === exercise.id);
		expect(server, exercise.id).toBeTruthy();
		if (!server) continue;
		expect(server.tests.length, `${exercise.id} tests`).toBeGreaterThanOrEqual(5);
		expect(server.referencePython.length, `${exercise.id} py ref`).toBeGreaterThan(0);
		expect(server.referenceCpp.length, `${exercise.id} cpp ref`).toBeGreaterThan(0);
		expect(exercise.sampleInput.length).toBeGreaterThan(0);
		expect(exercise.sampleOutput.length).toBeGreaterThan(0);
		// Sample is itself a hidden test with the stated output.
		const sample = server.tests.find((t) => t.stdin === exercise.sampleInput);
		expect(sample?.expectedStdout, `${exercise.id} sample`).toBe(exercise.sampleOutput);
	}
	// Rubric prompts: unit-linked, own answer sections, complete
	// rubrics summing to 100.
	expect(GPU_RUBRICS.length).toBe(GPU_PRACTICE.length);
	for (const prompt of GPU_PRACTICE) {
		expect(prompt.unitId && unitIds.has(prompt.unitId), prompt.id).toBe(true);
		expect(prompt.answerSections?.length, prompt.id).toBeGreaterThan(0);
		const rubric = GPU_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		if (!rubric) continue;
		expect(validateRubric(prompt, rubric), prompt.id).toEqual([]);
		expect(rubric.totalPoints, prompt.id).toBe(100);
	}
});

test("gpu today next-practice interleaves kinds by unit order", () => {
	const none = { submissions: [], rubricAttempts: [] };
	expect(nextGpuPractice(none, { units: GPU_UNITS, exercises: GPU_EXERCISES, practice: GPU_PRACTICE })?.href).toBe(
		"/gpu/practice/gpu-ex-roofline-verdict",
	);
	// Accept exercises through GPU-6: next is the GPU-7 rubric prompt,
	// proving rubric items surface in unit order, not after all code.
	const throughPatterns = GPU_EXERCISES.filter(
		(e) =>
			GPU_UNITS.findIndex((u) => u.id === e.unitId) <=
			GPU_UNITS.findIndex((u) => u.id === "parallel-patterns"),
	).map((e) => ({ verdict: "accepted", exercise_id: e.id }));
	expect(
		nextGpuPractice({ submissions: throughPatterns, rubricAttempts: [] }, { units: GPU_UNITS, exercises: GPU_EXERCISES, practice: GPU_PRACTICE })?.href,
	).toBe("/gpu/practice/gpu-matrix-unit-design");
	// Everything done: revisit the first item.
	const all = {
		submissions: GPU_EXERCISES.map((e) => ({
			verdict: "accepted",
			exercise_id: e.id,
		})),
		rubricAttempts: GPU_PRACTICE.map((p) => ({ prompt_id: p.id })),
	};
	expect(nextGpuPractice(all, { units: GPU_UNITS, exercises: GPU_EXERCISES, practice: GPU_PRACTICE })?.label).toMatch(/^Revisit exercise:/);
});

test("gpu platforms integrity: families x separate tracks, coverage-derived assessment", () => {
	// Concepts are vendor-neutral: no vendor/API naming in unit ids/titles.
	for (const unit of GPU_UNITS) {
		expect(unit.id, unit.id).not.toMatch(/cuda|nccl|tensor-core|shared-memory/);
		expect(unit.title, unit.title).not.toMatch(/CUDA|NCCL|Tensor Core/);
	}
	const familyIds = GPU_PLATFORM_FAMILIES.map((f) => f.id);
	unique(familyIds, "gpu platform families");
	const conceptIds = new Set(GPU_UNITS.map((u) => u.id));
	let tableCount = 0;
	let rowCount = 0;
	let partialCount = 0;
	for (const family of GPU_PLATFORM_FAMILIES) {
		expect(gpuPlatformFamily(family.id)).toBe(family);
		for (const unitId of family.relatedUnits) {
			expect(conceptIds.has(unitId), `${family.id} -> ${unitId}`).toBe(true);
		}
		for (const platform of GPU_PLATFORMS) {
			const table = GPU_PLATFORM_TABLES[family.id]?.[platform];
			expect(table, `${family.id}/${platform} table`).toBeTruthy();
			if (!table) continue;
			tableCount += 1;
			if (table.support !== "supported") partialCount += 1;
			expect(table.family).toBe(family.id);
			expect(table.platform).toBe(platform);
			expect(["supported", "partial", "not-supported"]).toContain(table.support);
			expect(table.entry.facility.length).toBeGreaterThan(0);
			expect(table.entry.imports.length, `${family.id}/${platform} imports`).toBeGreaterThan(0);
			expect(table.entry.versions.length).toBeGreaterThan(0);
			expect(table.entry.constructions.length).toBeGreaterThan(0);
			expect(table.entry.operations.length).toBeGreaterThan(0);
			expect(table.entry.internals.length).toBeGreaterThan(0);
			expect(table.entry.orderSemantics.length).toBeGreaterThan(0);
			expect(table.entry.pitfalls.length).toBeGreaterThan(0);
			expect(table.entry.idiom.length).toBeGreaterThan(0);
			expect(table.entry.sources.length).toBeGreaterThan(0);
			const rows = [
				...table.entry.constructions,
				...table.entry.operations,
				...table.entry.internals,
			];
			rowCount += rows.length;
			for (const row of rows) {
				expect(row.op.length).toBeGreaterThan(0);
				expect(row.note.length).toBeGreaterThan(0);
				expect(
					["documented", "implementation-note", "not-guaranteed"],
					`${family.id}/${platform} ${row.op}`,
				).toContain(row.guarantee);
			}
			// Every family x platform is assessed.
			const unitId = gpuPlatformUnitId(family.id, platform);
			expect(GPU_PLATFORM_CARDS.some((c) => c.unitId === unitId), unitId).toBe(true);
			expect(GPU_PLATFORM_QUIZ.some((q) => q.unitId === unitId), unitId).toBe(true);
		}
	}
	expect(tableCount).toBe(GPU_PLATFORM_FAMILIES.length * GPU_PLATFORMS.length);
	// Coverage-derived: one card per table row; quiz = guarantee +
	// pitfall per table, plus support-status where not fully supported.
	expect(GPU_PLATFORM_CARDS.length).toBe(rowCount);
	expect(GPU_PLATFORM_QUIZ.length).toBe(tableCount * 2 + partialCount);
	unique(GPU_PLATFORM_CARDS.map((c) => c.id), "gpu platform cards");
	unique(GPU_PLATFORM_QUIZ.map((q) => q.id), "gpu platform quiz");
	for (const q of GPU_PLATFORM_QUIZ) {
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(new Set(q.options).size, q.id).toBe(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	expect(isGpuPlatform("cuda")).toBe(true);
	expect(isGpuPlatform("webgpu")).toBe(true);
	expect(isGpuPlatform("vulkan")).toBe(true);
	expect(isGpuPlatform("directx")).toBe(true);
	expect(isGpuPlatform("triton")).toBe(true);
	expect(isGpuPlatform("opencl-sycl")).toBe(true);
	// Combined track id only: bare layer names are not tracks.
	expect(isGpuPlatform("sycl")).toBe(false);
	expect(isGpuPlatform("opencl")).toBe(false);
	expect(isGpuPlatform("opengl")).toBe(false);
});

test("ai engineering content integrity: units, plans, assessment, mixed practice", () => {
	unique(AI_UNITS.map((u) => u.id), "ai units");
	unique(AI_CARDS.map((c) => c.id), "ai cards");
	unique(AI_QUIZ.map((q) => q.id), "ai quiz");
	unique(AI_EXERCISES.map((e) => e.id), "ai exercises");
	unique(AI_PRACTICE.map((p) => p.id), "ai prompts");
	unique(
		[...AI_EXERCISES.map((e) => e.id), ...AI_PRACTICE.map((p) => p.id)],
		"ai practice ids",
	);
	// Roadmap Module 3 AI-1..11 (58h) + owner-added AI-12 TPU/XLA
	// (5h, Normal-only capstone in its own grouping).
	expect(AI_UNITS.length).toBe(12);
	expect(AI_UNITS.reduce((sum, u) => sum + u.hours, 0)).toBe(63);
	expect(AI_UNITS.filter((u) => u.accelerated).map((u) => u.id)).toEqual([
		"transformer-arithmetic-scaling",
		"serving-kv-continuous-batching",
		"embeddings-ann-retrieval",
		"rag-systems",
		"evals-reliability",
	]);
	expect([...new Set(AI_UNITS.map((u) => u.module))]).toEqual([
		"Training",
		"Serving",
		"Retrieval",
		"Quality",
		"Accelerators & compilers",
	]);
	const unitIds = new Set(AI_UNITS.map((u) => u.id));
	for (const unit of AI_UNITS) {
		expect(unit.id).toMatch(/^[a-z0-9][a-z0-9-]{0,63}$/);
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) {
			expect(s.url).toMatch(/^https?:\/\//);
			expect(s.kind.length, `${unit.id} source kind`).toBeGreaterThan(0);
		}
		expect(unit.reading.length, `${unit.id} reading`).toBeGreaterThan(0);
		expect(unit.hours, `${unit.id} hours`).toBeGreaterThan(0);
		expect(unit.normalWeek, `${unit.id} week`).toBeGreaterThan(0);
		expect(AI_CARDS.some((c) => c.unitId === unit.id), `${unit.id} cards`).toBe(true);
		expect(AI_QUIZ.some((q) => q.unitId === unit.id), `${unit.id} quiz`).toBe(true);
		// Every unit has practice of exactly one kind (roadmap mapping
		// plus judged TPU/XLA arithmetic surrogate for AI-12).
		const hasExercise = AI_EXERCISES.some((e) => e.unitId === unit.id);
		const hasPrompt = AI_PRACTICE.some((p) => p.unitId === unit.id);
		expect(hasExercise !== hasPrompt, `${unit.id} practice kind`).toBe(true);
	}
	for (const card of AI_CARDS) expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of AI_QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(new Set(q.options).size, q.id).toBe(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	expect(AI_EXERCISES_SERVER.length).toBe(AI_EXERCISES.length);
	for (const exercise of AI_EXERCISES) {
		expect(unitIds.has(exercise.unitId), exercise.id).toBe(true);
		const server = AI_EXERCISES_SERVER.find((e) => e.id === exercise.id);
		expect(server, exercise.id).toBeTruthy();
		if (!server) continue;
		expect(server.tests.length, `${exercise.id} tests`).toBeGreaterThanOrEqual(5);
		expect(server.referencePython.length, `${exercise.id} py ref`).toBeGreaterThan(0);
		expect(server.referenceCpp.length, `${exercise.id} cpp ref`).toBeGreaterThan(0);
		expect(exercise.sampleInput.length).toBeGreaterThan(0);
		expect(exercise.sampleOutput.length).toBeGreaterThan(0);
		const sample = server.tests.find((t) => t.stdin === exercise.sampleInput);
		expect(sample?.expectedStdout, `${exercise.id} sample`).toBe(exercise.sampleOutput);
	}
	expect(AI_RUBRICS.length).toBe(AI_PRACTICE.length);
	for (const prompt of AI_PRACTICE) {
		expect(prompt.unitId && unitIds.has(prompt.unitId), prompt.id).toBe(true);
		expect(prompt.answerSections?.length, prompt.id).toBeGreaterThan(0);
		const rubric = AI_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		if (!rubric) continue;
		expect(validateRubric(prompt, rubric), prompt.id).toEqual([]);
		expect(rubric.totalPoints, prompt.id).toBe(100);
	}
});

test("ai engineering today next-practice interleaves kinds by unit order", () => {
	const none = { submissions: [], rubricAttempts: [] };
	expect(nextAiPractice(none, { units: AI_UNITS, exercises: AI_EXERCISES, practice: AI_PRACTICE })?.href).toBe(
		"/ai-engineering/practice/ai-ex-transformer-arithmetic",
	);
	// Accept AI-1 exercise: next is the AI-2 rubric prompt, proving
	// rubric items surface in unit order, not after all code.
	const first = [{ verdict: "accepted", exercise_id: "ai-ex-transformer-arithmetic" }];
	expect(
		nextAiPractice({ submissions: first, rubricAttempts: [] }, { units: AI_UNITS, exercises: AI_EXERCISES, practice: AI_PRACTICE })?.href,
	).toBe("/ai-engineering/practice/ai-parallelism-placement");
	const all = {
		submissions: AI_EXERCISES.map((e) => ({
			verdict: "accepted",
			exercise_id: e.id,
		})),
		rubricAttempts: AI_PRACTICE.map((p) => ({ prompt_id: p.id })),
	};
	expect(nextAiPractice(all, { units: AI_UNITS, exercises: AI_EXERCISES, practice: AI_PRACTICE })?.label).toMatch(/^Revisit exercise:/);
});

test("mobile content integrity: units, plans, assessment, mixed practice", () => {
	unique(MOBILE_UNITS.map((u) => u.id), "mobile units");
	unique(MOBILE_CARDS.map((c) => c.id), "mobile cards");
	unique(MOBILE_QUIZ.map((q) => q.id), "mobile quiz");
	unique(MOBILE_EXERCISES.map((e) => e.id), "mobile exercises");
	unique(MOBILE_PRACTICE.map((p) => p.id), "mobile prompts");
	unique(
		[...MOBILE_EXERCISES.map((e) => e.id), ...MOBILE_PRACTICE.map((p) => p.id)],
		"mobile practice ids",
	);
	// Roadmap Module 5 M1-M11 (~55h); Accelerated = M1-M6 (M5 persistence
	// is M6's stated prerequisite, F-47).
	expect(MOBILE_UNITS.length).toBe(11);
	expect(MOBILE_UNITS.reduce((sum, u) => sum + u.hours, 0)).toBe(55);
	expect(MOBILE_UNITS.filter((u) => u.accelerated).map((u) => u.id)).toEqual([
		"mobile-platforms-lifecycle",
		"mobile-ui-architecture",
		"state-navigation-architecture",
		"networking-caching-api-clients",
		"persistence-local-data",
		"offline-first-sync",
	]);
	expect([...new Set(MOBILE_UNITS.map((u) => u.module))]).toEqual([
		"Foundations",
		"UI & state",
		"Data",
		"Quality & release",
	]);
	const unitIds = new Set(MOBILE_UNITS.map((u) => u.id));
	for (const unit of MOBILE_UNITS) {
		expect(unit.id).toMatch(/^[a-z0-9][a-z0-9-]{0,63}$/);
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) {
			expect(s.url).toMatch(/^https?:\/\//);
			expect(s.kind.length, `${unit.id} source kind`).toBeGreaterThan(0);
		}
		expect(unit.reading.length, `${unit.id} reading`).toBeGreaterThan(0);
		expect(unit.hours, `${unit.id} hours`).toBeGreaterThan(0);
		expect(unit.normalWeek, `${unit.id} week`).toBeGreaterThan(0);
		expect(MOBILE_CARDS.some((c) => c.unitId === unit.id), `${unit.id} cards`).toBe(true);
		expect(MOBILE_QUIZ.some((q) => q.unitId === unit.id), `${unit.id} quiz`).toBe(true);
		// Every unit has practice: judged surrogates for M1-M9 code
		// parts, rubric prompts for M1, M2, M5, M7-M11 (M1/M2/M5/M7/
		// M8/M9 have both kinds; M10/M11 rubric only).
		const hasExercise = MOBILE_EXERCISES.some((e) => e.unitId === unit.id);
		const hasPrompt = MOBILE_PRACTICE.some((p) => p.unitId === unit.id);
		expect(hasExercise || hasPrompt, `${unit.id} practice`).toBe(true);
	}
	// Practice mapping by unit (roadmap Module 5).
	const exerciseUnits = [...new Set(MOBILE_EXERCISES.map((e) => e.unitId))];
	expect(exerciseUnits).toEqual([
		"mobile-platforms-lifecycle",
		"mobile-ui-architecture",
		"state-navigation-architecture",
		"networking-caching-api-clients",
		"persistence-local-data",
		"offline-first-sync",
		"concurrency-background-work",
		"performance-memory-battery",
		"testing-quality",
	]);
	expect(MOBILE_PRACTICE.map((p) => p.unitId)).toEqual([
		"mobile-platforms-lifecycle",
		"mobile-ui-architecture",
		"persistence-local-data",
		"concurrency-background-work",
		"performance-memory-battery",
		"testing-quality",
		"release-engineering-stores",
		"cross-platform-vs-native",
	]);
	for (const card of MOBILE_CARDS) expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of MOBILE_QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(new Set(q.options).size, q.id).toBe(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	expect(MOBILE_EXERCISES_SERVER.length).toBe(MOBILE_EXERCISES.length);
	for (const exercise of MOBILE_EXERCISES) {
		expect(unitIds.has(exercise.unitId), exercise.id).toBe(true);
		const server = MOBILE_EXERCISES_SERVER.find((e) => e.id === exercise.id);
		expect(server, exercise.id).toBeTruthy();
		if (!server) continue;
		expect(server.tests.length, `${exercise.id} tests`).toBeGreaterThanOrEqual(4);
		expect(server.referencePython.length, `${exercise.id} py ref`).toBeGreaterThan(0);
		expect(server.referenceCpp.length, `${exercise.id} cpp ref`).toBeGreaterThan(0);
		expect(exercise.sampleInput.length).toBeGreaterThan(0);
		expect(exercise.sampleOutput.length).toBeGreaterThan(0);
		const sample = server.tests.find((t) => t.stdin === exercise.sampleInput);
		expect(sample?.expectedStdout, `${exercise.id} sample`).toBe(exercise.sampleOutput);
	}
	expect(MOBILE_RUBRICS.length).toBe(MOBILE_PRACTICE.length);
	for (const prompt of MOBILE_PRACTICE) {
		expect(prompt.unitId && unitIds.has(prompt.unitId), prompt.id).toBe(true);
		expect(prompt.answerSections?.length, prompt.id).toBeGreaterThan(0);
		const rubric = MOBILE_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		if (!rubric) continue;
		expect(validateRubric(prompt, rubric), prompt.id).toEqual([]);
		expect(rubric.totalPoints, prompt.id).toBe(100);
	}
});

test("mobile today next-practice interleaves kinds by unit order", () => {
	const none = { submissions: [], rubricAttempts: [] };
	expect(nextMobilePractice(none, { units: MOBILE_UNITS, exercises: MOBILE_EXERCISES, practice: MOBILE_PRACTICE })?.href).toBe(
		"/mobile/practice/mobile-ex-state-restoration",
	);
	// Accept the M1 exercise: next is the M1 rubric prompt, proving
	// rubric items interleave by unit, not after all code.
	const first = [{ verdict: "accepted", exercise_id: "mobile-ex-state-restoration" }];
	expect(
		nextMobilePractice({ submissions: first, rubricAttempts: [] }, { units: MOBILE_UNITS, exercises: MOBILE_EXERCISES, practice: MOBILE_PRACTICE })?.href,
	).toBe("/mobile/practice/mobile-lifecycle-trace");
	const all = {
		submissions: MOBILE_EXERCISES.map((e) => ({
			verdict: "accepted",
			exercise_id: e.id,
		})),
		rubricAttempts: MOBILE_PRACTICE.map((p) => ({ prompt_id: p.id })),
	};
	expect(nextMobilePractice(all, { units: MOBILE_UNITS, exercises: MOBILE_EXERCISES, practice: MOBILE_PRACTICE })?.label).toMatch(/^Revisit exercise:/);
});

test("reliability content integrity: units, plans, rubric-only practice", () => {
	unique(RELIABILITY_UNITS.map((u) => u.id), "reliability units");
	unique(RELIABILITY_CARDS.map((c) => c.id), "reliability cards");
	unique(RELIABILITY_QUIZ.map((q) => q.id), "reliability quiz");
	unique(RELIABILITY_PRACTICE.map((p) => p.id), "reliability prompts");
	// Roadmap Module 4 R1-R10 (~48h); Accelerated = R1, R2, R5, R6.
	expect(RELIABILITY_UNITS.map((u) => u.id)).toEqual([
		"slo-error-budgets",
		"observability-alerting",
		"capacity-planning",
		"load-testing-overload",
		"stability-patterns-release-safety",
		"incident-response-postmortems",
		"oncall-health-toil",
		"chaos-failure-testing",
		"cost-engineering-finops",
		"reliability-tradeoffs-capstone",
	]);
	expect(RELIABILITY_UNITS.reduce((sum, u) => sum + u.hours, 0)).toBe(48);
	expect(RELIABILITY_UNITS.filter((u) => u.accelerated).map((u) => u.id)).toEqual([
		"slo-error-budgets",
		"observability-alerting",
		"stability-patterns-release-safety",
		"incident-response-postmortems",
	]);
	expect([...new Set(RELIABILITY_UNITS.map((u) => u.module))]).toEqual([
		"SLOs",
		"Capacity",
		"Operations",
		"Cost",
	]);
	const unitIds = new Set(RELIABILITY_UNITS.map((u) => u.id));
	for (const unit of RELIABILITY_UNITS) {
		expect(unit.id).toMatch(/^[a-z0-9][a-z0-9-]{0,63}$/);
		expect(unit.sources.length, `${unit.id} sources`).toBeGreaterThan(0);
		for (const s of unit.sources) {
			expect(s.url).toMatch(/^https?:\/\//);
			expect(s.kind.length, `${unit.id} source kind`).toBeGreaterThan(0);
		}
		expect(unit.reading.length, `${unit.id} reading`).toBeGreaterThan(0);
		expect(unit.hours, `${unit.id} hours`).toBeGreaterThan(0);
		expect(unit.normalWeek, `${unit.id} week`).toBeGreaterThan(0);
		expect(RELIABILITY_CARDS.some((c) => c.unitId === unit.id), `${unit.id} cards`).toBe(true);
		expect(RELIABILITY_QUIZ.some((q) => q.unitId === unit.id), `${unit.id} quiz`).toBe(true);
		// Rubric-only practice: every unit has at least one prompt.
		expect(RELIABILITY_PRACTICE.some((p) => p.unitId === unit.id), `${unit.id} practice`).toBe(true);
	}
	// Vendor-adjacent / ecosystem sources are labeled in-unit kinds.
	const labeledKinds = RELIABILITY_UNITS.flatMap((u) => u.sources.map((s) => s.kind)).join(" | ");
	expect(labeledKinds).toContain("vendor-adjacent, labeled, paired");
	expect(labeledKinds).toContain("ecosystem source, labeled, paired");
	expect(labeledKinds).toContain("survey research, limits labeled");
	for (const card of RELIABILITY_CARDS) expect(unitIds.has(card.unitId), card.id).toBe(true);
	for (const q of RELIABILITY_QUIZ) {
		expect(unitIds.has(q.unitId), q.id).toBe(true);
		expect(q.correct).toBeGreaterThanOrEqual(0);
		expect(q.correct).toBeLessThan(q.options.length);
		expect(new Set(q.options).size, q.id).toBe(q.options.length);
		expect(q.explanation.length).toBeGreaterThan(0);
	}
	expect(RELIABILITY_RUBRICS.length).toBe(RELIABILITY_PRACTICE.length);
	for (const prompt of RELIABILITY_PRACTICE) {
		expect(prompt.unitId && unitIds.has(prompt.unitId), prompt.id).toBe(true);
		expect(prompt.answerSections?.length, prompt.id).toBeGreaterThan(0);
		const rubric = RELIABILITY_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		if (!rubric) continue;
		expect(validateRubric(prompt, rubric), prompt.id).toEqual([]);
		expect(rubric.totalPoints, prompt.id).toBe(100);
		expect(
			rubric.criteria.reduce((sum, criterion) => sum + criterion.points, 0),
			prompt.id,
		).toBe(100);
	}
});

test("distributed-deep content integrity: units, plans, mixed practice, caveats", () => {
	unique(DISTRIBUTED_UNITS.map((u) => u.id), "distributed units");
	unique(DISTRIBUTED_CARDS.map((c) => c.id), "distributed cards");
	unique(DISTRIBUTED_QUIZ.map((q) => q.id), "distributed quiz");
	unique(DISTRIBUTED_EXERCISES.map((e) => e.id), "distributed exercises");
	unique(DISTRIBUTED_PRACTICE.map((p) => p.id), "distributed prompts");
	expect(DISTRIBUTED_UNITS).toHaveLength(10);
	expect(
		DISTRIBUTED_UNITS.reduce((sum, u) => sum + u.hours, 0),
		"roadmap Module 6 total hours",
	).toBe(81);
	// Accelerated = D1, D2, D4, D5, D6 (roadmap Module 6; D4 causality
	// is D5's stated prerequisite, F-47).
	expect(
		DISTRIBUTED_UNITS.filter((u) => u.accelerated).map((u) => u.id),
	).toEqual([
		"models-impossibility-results",
		"paxos-viewstamped-replication-epaxos",
		"time-causality-consistent-snapshots",
		"consistency-models-formally",
		"crdts-coordination-free-computation",
	]);
	expect([...new Set(DISTRIBUTED_UNITS.map((u) => u.module))]).toEqual([
		"Foundations",
		"Coordination",
		"Data systems",
		"Verification",
	]);
	for (const unit of DISTRIBUTED_UNITS) {
		expect(
			DISTRIBUTED_CARDS.filter((c) => c.unitId === unit.id).length,
			`${unit.id} cards`,
		).toBeGreaterThan(0);
		expect(
			DISTRIBUTED_QUIZ.filter((q) => q.unitId === unit.id).length,
			`${unit.id} quiz`,
		).toBeGreaterThan(0);
		expect(
			DISTRIBUTED_PRACTICE.filter((p) => p.unitId === unit.id).length,
			`${unit.id} prompts`,
		).toBe(1);
	}
	// Judged simulations/checkers cover the D2-D10 code parts; D1 is
	// rubric-only. TLA+ (D10) is unjudged local lab.
	expect(DISTRIBUTED_EXERCISES.map((e) => e.unitId)).toEqual(
		DISTRIBUTED_UNITS.slice(1).map((u) => u.id),
	);
	for (const exercise of DISTRIBUTED_EXERCISES) {
		const server = DISTRIBUTED_EXERCISES_SERVER.find(
			(e) => e.id === exercise.id,
		);
		expect(server, exercise.id).toBeDefined();
		expect(server!.tests.length, exercise.id).toBeGreaterThanOrEqual(4);
		expect(server!.tests[0].stdin, exercise.id).toBe(exercise.sampleInput);
		expect(server!.tests[0].expectedStdout, exercise.id).toBe(
			exercise.sampleOutput,
		);
		expect(server!.referencePython.length, exercise.id).toBeGreaterThan(0);
		expect(server!.referenceCpp.length, exercise.id).toBeGreaterThan(0);
	}
	expect(DISTRIBUTED_RUBRICS).toHaveLength(DISTRIBUTED_PRACTICE.length);
	for (const prompt of DISTRIBUTED_PRACTICE) {
		const rubric = DISTRIBUTED_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeDefined();
		expect(validateRubric(prompt, rubric!), prompt.id).toEqual([]);
		expect(
			rubric!.criteria.reduce((sum, criterion) => sum + criterion.points, 0),
			prompt.id,
		).toBe(100);
	}
	// Caveats: EPaxos 2025 correctness, VR technical report labeled,
	// Kreps 2011 predates modern Kafka, no LevelDB/RocksDB paper cited.
	const allSources = DISTRIBUTED_UNITS.flatMap((u) => u.sources);
	expect(
		allSources.some((s) => s.title.includes("Ryabinin") && s.title.includes("2025")) &&
			allSources.some((s) => s.kind.includes("correctness caveat")),
	).toBe(true);
	expect(
		allSources.some((s) => s.kind.includes("technical report (labeled)")),
	).toBe(true);
	expect(
		allSources.some((s) => s.kind.includes("predates modern Kafka")),
	).toBe(true);
	expect(
		allSources.some((s) => /leveldb|rocksdb/i.test(s.title)),
		"no LevelDB/RocksDB paper cited",
	).toBe(false);
	// Today queue interleaves by unit: D1 rubric first, then the D2
	// exercise once D1's prompt is attempted.
	expect(
		nextDistributedPractice({ submissions: [], rubricAttempts: [] }, { units: DISTRIBUTED_UNITS, exercises: DISTRIBUTED_EXERCISES, practice: DISTRIBUTED_PRACTICE })?.href,
	).toBe("/distributed-deep/practice/distributed-classify-claims");
	expect(
		nextDistributedPractice(
			{
				submissions: [],
				rubricAttempts: [{ prompt_id: "distributed-classify-claims" }],
			},
			{ units: DISTRIBUTED_UNITS, exercises: DISTRIBUTED_EXERCISES, practice: DISTRIBUTED_PRACTICE },
		)?.href,
	).toBe("/distributed-deep/practice/distributed-ex-paxos-simulation");
});

test("agentic engineering content integrity: 18 units, plans, evidence labels, absence gates", () => {
	unique(AGENTIC_UNITS.map((u) => u.id), "agentic units");
	unique(AGENTIC_CARDS.map((c) => c.id), "agentic cards");
	unique(AGENTIC_QUIZ.map((q) => q.id), "agentic quiz");
	unique(AGENTIC_PRACTICE.map((p) => p.id), "agentic prompts");
	expect(AGENTIC_UNITS).toHaveLength(18);
	const normalHours = AGENTIC_UNITS.reduce((s, u) => s + u.hours, 0);
	const accelHours = AGENTIC_UNITS.filter((u) => u.accelerated).reduce((s, u) => s + u.hours, 0);
	expect(normalHours).toBeGreaterThanOrEqual(60);
	expect(normalHours).toBeLessThanOrEqual(75);
	expect(accelHours).toBeGreaterThanOrEqual(32);
	expect(accelHours).toBeLessThanOrEqual(40);
	const unitIds = new Set(AGENTIC_UNITS.map((u) => u.id));
	for (const item of [...AGENTIC_CARDS, ...AGENTIC_QUIZ]) expect(unitIds.has(item.unitId), item.id).toBe(true);
	for (const prompt of AGENTIC_PRACTICE) {
		expect(unitIds.has(prompt.unitId ?? ""), prompt.id).toBe(true);
		const rubric = AGENTIC_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		expect(rubric!.criteria.reduce((s, c) => s + c.points, 0)).toBe(100);
		const sections = new Set((prompt.answerSections ?? []).map((s) => s.id));
		for (const c of rubric!.criteria) expect(sections.has(c.section), `${prompt.id}/${c.id}`).toBe(true);
		for (const s of sections) expect(rubric!.modelAnswer[s], `${prompt.id}/${s}`).toBeTruthy();
	}
	// Evidence labels present; ministry no-evidence stated; absence
	// gates: no owner case-study claims, no named-model price claims.
	const allText = JSON.stringify([AGENTIC_UNITS, AGENTIC_CARDS, AGENTIC_QUIZ]);
	for (const label of ["[RCT]", "[Field]", "[Survey]", "[Taxonomy]", "[Spec]", "[Benchmark]", "[Synthesis]"])
		expect(allText, label).toContain(label);
	const ministry = AGENTIC_UNITS.find((u) => u.id === "domain-operations-ministry")!;
	expect(JSON.stringify(ministry)).toMatch(/no vetted/i);
	expect(allText).not.toMatch(/owner'?s (own )?(setup|practice|experience)/i);
});

test("agentic platforms content integrity: 34 units, plans, disclosure, absence gates", () => {
	unique(PLATFORM_UNITS.map((u) => u.id), "platform units");
	unique(PLATFORM_CARDS.map((c) => c.id), "platform cards");
	unique(PLATFORM_QUIZ.map((q) => q.id), "platform quiz");
	unique(PLATFORM_PRACTICE.map((p) => p.id), "platform prompts");
	expect(PLATFORM_UNITS).toHaveLength(34);
	const normalHours = PLATFORM_UNITS.reduce((s, u) => s + u.hours, 0);
	const accel = PLATFORM_UNITS.filter((u) => u.accelerated);
	const accelHours = accel.reduce((s, u) => s + u.hours, 0);
	expect(normalHours).toBeGreaterThanOrEqual(80);
	expect(normalHours).toBeLessThanOrEqual(110);
	// Accelerated: one per family plus frameworks core.
	expect(accel.map((u) => u.id)).toEqual([
		"claude-code",
		"chatgpt-deep-research",
		"claude-cowork",
		"data-agents",
		"claude-in-chrome",
		"openclaw",
		"n8n",
		"langgraph",
		"openai-agents-sdk",
		"claude-agent-sdk",
		"microsoft-agent-framework",
	]);
	expect(accelHours).toBeGreaterThan(0);
	expect(accelHours).toBeLessThan(normalHours);
	const unitIds = new Set(PLATFORM_UNITS.map((u) => u.id));
	for (const item of [...PLATFORM_CARDS, ...PLATFORM_QUIZ]) expect(unitIds.has(item.unitId), item.id).toBe(true);
	for (const prompt of PLATFORM_PRACTICE) {
		expect(unitIds.has(prompt.unitId ?? ""), prompt.id).toBe(true);
		const rubric = PLATFORM_RUBRICS.find((r) => r.promptId === prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		expect(rubric!.criteria.reduce((s, c) => s + c.points, 0)).toBe(100);
		const sections = new Set((prompt.answerSections ?? []).map((s) => s.id));
		for (const c of rubric!.criteria) expect(sections.has(c.section), `${prompt.id}/${c.id}`).toBe(true);
		for (const s of sections) expect(rubric!.modelAnswer[s], `${prompt.id}/${s}`).toBeTruthy();
	}
	// Every unit covers the deep template; Muse self-reference is
	// disclosed; absence gates: no stated prices, no fabricated
	// lecture durations.
	for (const unit of PLATFORM_UNITS) {
		expect(unit.notes.length, unit.id).toBeGreaterThanOrEqual(10);
		expect(unit.videos, unit.id).toBeUndefined();
	}
	const muse = PLATFORM_UNITS.find((u) => u.id === "muse")!;
	expect(JSON.stringify(muse)).toMatch(/self-referen/i);
	const allText = JSON.stringify([PLATFORM_UNITS, PLATFORM_CARDS, PLATFORM_QUIZ]);
	expect(allText).not.toMatch(/\$\d/);
	expect(allText).toMatch(/specification for its own system only/i);
});

test("quiz banks carry no length/wording answer cue (F-38/F-39)", async () => {
	// Dec 30, 2026 external audits: correct option uniquely longest
	// in 713/876 items whole-set. Every bank must stay under the
	// cue limits in quiz-cue-logic.ts, and explanations must not
	// reference fixed option letters (options shuffle at display).
	const banks = {
		"system-design": QUIZ,
		dsa: DSA_QUIZ,
		leadership: LEADERSHIP_QUIZ,
		"ai-engineering": AI_QUIZ,
		gpu: GPU_QUIZ,
		mobile: MOBILE_QUIZ,
		reliability: RELIABILITY_QUIZ,
		distributed: DISTRIBUTED_QUIZ,
		"agentic-engineering": AGENTIC_QUIZ,
		"agentic-platforms": PLATFORM_QUIZ,
		library: LIBRARY_QUIZ,
		"gpu-platforms": GPU_PLATFORM_QUIZ,
		history: (await loadAllHistoryUnits()).flatMap((u) => u.quiz),
	};
	const errors = Object.entries(banks).flatMap(([name, bank]) => [
		...quizCueErrors(name, bank),
		...quizLetterReferenceErrors(name, bank),
	]);
	expect(errors).toEqual([]);
});
