import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
	ASSESSMENT_SECTIONS,
	GPU_PLATFORMS_DEF,
	LIBRARY_DEF,
	NAV_ENTRIES,
	SECTION_REGISTRY,
	STUDY_SECTIONS,
	groupNavEntries,
	isAssessmentSection,
	isStudySection,
	navLayout,
	practiceRoute,
	sectionDef,
	settingsPrefix,
} from "../src/lib/study/sections";
import {
	DRAFT_KINDS,
	codeDraftKind,
	isDraftKind,
	parsePracticeDraftKind,
	rubricDraftKind,
} from "../src/lib/study/draft-logic";
import { parseLectureKey } from "../src/lib/study/lecture-logic";
import { parseMetadataKey } from "../src/lib/study/lectures";
import { resolveExercise } from "../src/lib/study/exercise-registry";
import { rubricForPrompt } from "../src/lib/study/rubric-registry";
import { scoreRubric, validateRubric } from "../src/lib/study/rubric-logic";
import {
	RUBRIC_SECTIONS,
	promptAnswerSections,
	promptJudgedSections,
	type PracticePrompt,
	type PromptRubric,
} from "../src/lib/study/types";
import { PRACTICE } from "../src/lib/study/system-design/content";

// Platform generalization (P1 registry + P2 rubric/migration 0011).
// Node-only: registry shape, nav layout, draft kinds, per-prompt
// answer sections, cross-section exercise resolution.

test("registry drives section identity", () => {
	expect(STUDY_SECTIONS).toEqual(SECTION_REGISTRY.map((s) => s.id));
	expect(new Set(STUDY_SECTIONS).size).toBe(STUDY_SECTIONS.length);
	for (const section of SECTION_REGISTRY) {
		expect(isStudySection(section.id)).toBe(true);
		expect(section.route).toBe(`/${section.id}`);
		expect(section.lectureSectionId.length).toBeGreaterThan(0);
		expect(section.practiceKinds.length).toBeGreaterThan(0);
		expect(settingsPrefix(section.id)).toBe(`${section.id}.`);
		expect(practiceRoute(section.id, "x-1")).toBe(
			`${section.route}/practice/x-1`,
		);
		expect(sectionDef(section.id)).toBe(section);
	}
	expect(isStudySection("library")).toBe(false);
	expect(isStudySection("gpu-platforms")).toBe(false);
	expect(isStudySection("leadership")).toBe(true); // pilot section
	expect(isStudySection("gpu")).toBe(true);
	expect(sectionDef("gpu").practiceKinds).toEqual(["code", "rubric"]);
	expect(isAssessmentSection("library")).toBe(true);
	expect(isAssessmentSection("gpu-platforms")).toBe(true);
	expect(ASSESSMENT_SECTIONS).toEqual([
		...STUDY_SECTIONS,
		LIBRARY_DEF.id,
		GPU_PLATFORMS_DEF.id,
		// Etch progress key: assessment machinery only, never a study
		// section, nav entry, or hub card.
		"big-ideas",
		// Apologetics progress key: same assessment-only pattern.
		"apologetics",
	]);
	expect(isStudySection("big-ideas")).toBe(false);
	expect(isAssessmentSection("big-ideas")).toBe(true);
	expect(SECTION_REGISTRY.some((def) => (def.id as string) === "big-ideas")).toBe(false);
	expect(NAV_ENTRIES.some((entry) => entry.route.includes("big-ideas"))).toBe(
		false,
	);
	expect(isStudySection("apologetics")).toBe(false);
	expect(isAssessmentSection("apologetics")).toBe(true);
	expect(
		SECTION_REGISTRY.some((def) => (def.id as string) === "apologetics"),
	).toBe(false);
	expect(
		NAV_ENTRIES.some((entry) => entry.route.includes("apologetics")),
	).toBe(false);
	expect(NAV_ENTRIES.map((e) => e.id)).toEqual([
		...STUDY_SECTIONS,
		GPU_PLATFORMS_DEF.id,
		LIBRARY_DEF.id,
	]);
	expect(GPU_PLATFORMS_DEF.route).toBe("/gpu/platforms");
});

test("nav layout keeps current sections visible, overflow groups", () => {
	const { primary, overflow } = navLayout();
	// Primary + overflow partition the registry exactly, whatever its
	// size; the library is always a primary link.
	expect([...primary, ...overflow].map((e) => e.id).sort()).toEqual(
		NAV_ENTRIES.map((e) => e.id).sort(),
	);
	expect(primary.map((e) => e.id)).toContain(LIBRARY_DEF.id);
	// Grouping preserves registry order per group.
	const grouped = groupNavEntries([
		{ id: "a", label: "A", navLabel: "A", route: "/a", navGroup: "G1" },
		{ id: "b", label: "B", navLabel: "B", route: "/b", navGroup: "G2" },
		{ id: "c", label: "C", navLabel: "C", route: "/c", navGroup: "G1" },
	]);
	expect(grouped.map((g) => [g.group, g.entries.map((e) => e.id)])).toEqual([
		["G1", ["a", "c"]],
		["G2", ["b"]],
	]);
});

test("draft kinds are registry-derived and backward compatible", () => {
	// Existing localStorage/D1 rows keep their exact kind names.
	expect(rubricDraftKind("system-design")).toBe("system-design-rubric");
	expect(codeDraftKind("dsa")).toBe("dsa-code");
	expect(isDraftKind("system-design-rubric")).toBe(true);
	expect(isDraftKind("dsa-code")).toBe(true);
	expect(isDraftKind("unit-note")).toBe(true);
	expect(isDraftKind("lecture-progress")).toBe(true);
	// Kinds for sections/practices that do not exist are rejected.
	expect(isDraftKind("leadership-rubric")).toBe(true);
	expect(rubricDraftKind("leadership")).toBe("leadership-rubric");
	expect(isDraftKind("gpu-code")).toBe(true);
	expect(isDraftKind("gpu-rubric")).toBe(true);
	expect(codeDraftKind("gpu")).toBe("gpu-code");
	expect(rubricDraftKind("gpu")).toBe("gpu-rubric");
	expect(parsePracticeDraftKind("gpu-code")).toEqual({
		section: "gpu",
		practice: "code",
	});
	expect(isDraftKind("dsa-rubric")).toBe(false);
	expect(isDraftKind("system-design-code")).toBe(false);
	expect(DRAFT_KINDS).toContain("system-design-rubric");
	expect(parsePracticeDraftKind("dsa-code")).toEqual({
		section: "dsa",
		practice: "code",
	});
	expect(parsePracticeDraftKind("system-design-rubric")).toEqual({
		section: "system-design",
		practice: "rubric",
	});
	expect(parsePracticeDraftKind("unit-note")).toBeNull();
});

test("lecture whitelist and metadata keys follow the registry", () => {
	for (const section of SECTION_REGISTRY) {
		const parsed = parseLectureKey(section.id, "some-unit", "short.mp4");
		expect(parsed?.section).toBe(section.id);
		expect(parsed?.key).toBe(
			`lectures/${section.lectureSectionId}/some-unit/short.mp4`,
		);
		expect(
			parseMetadataKey(
				`lectures/${section.lectureSectionId}/some-unit/metadata.json`,
			),
		).toEqual({
			kind: "lecture",
			section: section.id,
			unitId: "some-unit",
			key: `lectures/${section.lectureSectionId}/some-unit/metadata.json`,
		});
	}
	expect(parseLectureKey("leadership", "design-docs", "short.mp4")?.key).toBe(
		"lectures/leadership/design-docs/short.mp4",
	);
	expect(parseLectureKey("no-such-section", "x", "short.mp4")).toBeNull();
	expect(parseMetadataKey("lectures/no-such-section/x/metadata.json")).toBeNull();
});

test("sd prompts keep the default seven judged sections", () => {
	for (const prompt of PRACTICE) {
		expect(promptJudgedSections(prompt).map((s) => s.id)).toEqual([
			...RUBRIC_SECTIONS,
		]);
		expect(promptAnswerSections(prompt)[0].id).toBe("assumptions");
		expect(promptAnswerSections(prompt)[0].judged).toBe(false);
		const rubric = rubricForPrompt("system-design", prompt.id);
		expect(rubric, prompt.id).toBeTruthy();
		expect(validateRubric(prompt, rubric!)).toEqual([]);
	}
	expect(rubricForPrompt("dsa", PRACTICE[0].id)).toBeUndefined();
});

test("per-prompt answer sections validate and score generically", () => {
	// Leadership-shaped artifact prompt: its own sections, unit-linked.
	const prompt: PracticePrompt = {
		id: "strategy-memo",
		title: "Write a strategy memo",
		kind: "artifact",
		difficulty: "Medium",
		clarifying: [],
		outline: [],
		sources: [{ title: "t", url: "https://example.com", kind: "book" }],
		unitId: "design-docs",
		answerSections: [
			{ id: "context", label: "Context", judged: false },
			{ id: "decision", label: "Decision" },
			{ id: "risks", label: "Risks & mitigations" },
		],
	};
	const rubric: PromptRubric = {
		promptId: "strategy-memo",
		totalPoints: 100,
		criteria: [
			{ id: "d1", section: "decision", criterion: "c", points: 60, guidance: "g" },
			{ id: "r1", section: "risks", criterion: "c", points: 40, guidance: "g" },
		],
		modelAnswer: { decision: "m", risks: "m" },
		sources: prompt.sources,
	};
	expect(validateRubric(prompt, rubric)).toEqual([]);
	expect(scoreRubric(rubric, ["d1", "bogus"])).toEqual({
		score: 60,
		validChecked: ["d1"],
	});
	// Broken variants are each caught.
	const broken: PromptRubric = {
		...rubric,
		totalPoints: 90,
		criteria: [
			...rubric.criteria,
			{ id: "x1", section: "context", criterion: "c", points: 5, guidance: "g" },
		],
		modelAnswer: { decision: "m" },
	};
	const errors = validateRubric(prompt, broken).join("\n");
	expect(errors).toMatch(/unjudged\/unknown section "context"/);
	expect(errors).toMatch(/no model answer for section "risks"/);
	expect(errors).toMatch(/criteria sum 105 != totalPoints 90/);
});

test("judge exercises resolve across registered sections", () => {
	const resolved = resolveExercise("dsa-ex-doubling-ledger");
	expect(resolved).not.toBeNull();
	expect(resolved).not.toBe("ambiguous");
	if (resolved && resolved !== "ambiguous") {
		expect(resolved.section).toBe("dsa");
		expect(resolved.exercise.id).toBe("dsa-ex-doubling-ledger");
	}
	expect(resolveExercise("dsa-ex-doubling-ledger", "dsa")).toBeTruthy();
	expect(resolveExercise("dsa-ex-doubling-ledger", "system-design")).toBeNull();
	expect(resolveExercise("no-such-exercise")).toBeNull();
	// Mixed section: GPU exercises resolve to gpu, rubric to gpu only.
	const gpuResolved = resolveExercise("gpu-ex-roofline-verdict");
	expect(gpuResolved).not.toBeNull();
	expect(gpuResolved).not.toBe("ambiguous");
	if (gpuResolved && gpuResolved !== "ambiguous") {
		expect(gpuResolved.section).toBe("gpu");
	}
	expect(resolveExercise("gpu-ex-roofline-verdict", "dsa")).toBeNull();
	expect(rubricForPrompt("gpu", "gpu-matrix-unit-design")).toBeTruthy();
	expect(rubricForPrompt("dsa", "gpu-matrix-unit-design")).toBeUndefined();
});

test("migration 0011 adds section columns, backfills, indexes", () => {
	const sql = readFileSync("migrations/0011_attempt_sections.sql", "utf8");
	expect(sql).toMatch(
		/ALTER TABLE judge_submissions\s+ADD COLUMN section TEXT NOT NULL DEFAULT 'dsa'/,
	);
	expect(sql).toMatch(
		/ALTER TABLE study_rubric_attempts\s+ADD COLUMN section TEXT NOT NULL DEFAULT 'system-design'/,
	);
	expect(sql).toContain("UPDATE judge_submissions SET section = 'dsa'");
	expect(sql).toContain(
		"UPDATE study_rubric_attempts SET section = 'system-design'",
	);
	expect(sql).toContain("idx_judge_submissions_user_section");
	expect(sql).toContain("idx_study_rubric_attempts_user_section");
});
