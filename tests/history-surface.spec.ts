import { expect, test } from "@playwright/test";
import { B, R, makeUnit } from "../src/lib/history/build";
import {
	HISTORY_PATHS,
	HISTORY_SECTIONS,
	HISTORY_UNIT_SUMMARIES,
	historyCounts,
	historyPathUnits,
	projectedFinishWeeks,
	schedulePath,
} from "../src/lib/history/content";
import { HISTORY_CONTENT_PIN } from "../src/lib/history/meta";
import { loadAllHistoryUnits } from "../src/lib/history/unit-data";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import {
	absenceErrorsInText,
	absenceGateErrors,
	allGateErrors,
	citationGateErrors,
	citationItems,
	coverageGateErrors,
	coverageMatrixErrors,
	fingerprintGateErrors,
	fingerprintMutationHolds,
	mapGateErrors,
	quizCueingErrors,
	quizCueingStats,
	rigorGateErrors,
} from "../src/lib/history/gates";
import {
	isLectureComplete,
	lectureSourceFingerprint,
	parseHistoryLectureKey,
} from "../src/lib/history/lecture";
import { acceleratedClosureErrors, coverageMatrix } from "../src/lib/history/platform";
import { readabilityErrors } from "../src/lib/history/readability";
import type { HistoryUnit } from "../src/lib/history/types";
import { citationGroups } from "../src/lib/study/citation-groups";
import {
	historyHomeHref,
	historyHostForMainHost,
	isAuthServingHost,
	isHistoryHost,
	isHistoryServingHost,
	mainSiteForHost,
	surfaceForHost,
} from "../src/lib/study/hosts";
import { isAssessmentSection, isStudySection, NAV_ENTRIES } from "../src/lib/study/sections";

/** History surface gates. Every gate gets a known-bad fixture proving
 * it can fail; real-content assertions tolerate partial sections
 * (writers land section by section) but bind derived counts, hosts,
 * absence, and scheduling exactly. */

// Full corpus ships as static assets (public/history-content/),
// loaded server-side via the ASSETS binding — never imported
// (Worker bundle limit). Load it the same way here.
let HISTORY_UNITS: HistoryUnit[] = [];
test.beforeAll(async () => {
	HISTORY_UNITS = await loadAllHistoryUnits();
});

const longBullet = (topic: string) =>
	`${topic} evidence is specific and dated, naming places, people, and institutions rather than gesturing at a period. ` +
	`The account distinguishes what the surviving record shows directly from what later interpretation adds, and it keeps elite and non-elite experience in the same frame. ` +
	`Where scholars disagree, the disagreement is attributed and the reasons on each side are stated plainly. ` +
	`Limits of preservation and provenance are named instead of smoothed over for a tidy story.`;

function fixtureUnit(overrides: Partial<Parameters<typeof makeUnit>[0]> = {}): HistoryUnit {
	const claims = Array.from({ length: 8 }, (_, i) => ({
		id: `C0${i + 1}`,
		claim: `Fixture claim ${i + 1} about the evidence.`,
	}));
	const sections = Object.fromEntries(
		["narrative", "society", "evidence", "interpretations", "limits"].map((id) => [
			id,
			[B(longBullet(id), ["C01", "C02"], [R("fixture-source", "chapter 1")], id), B(longBullet(`${id} second`), ["C03"], [R("fixture-source", "chapter 1")])],
		]),
	) as Parameters<typeof makeUnit>[0]["sections"];
	return makeUnit({
		id: "fixture01",
		sectionId: "europe",
		title: "Fixture unit",
		question: "What does the fixture evidence show?",
		summary: "A fixture unit for gate tests.",
		entry: {
			invitation: "Start with the evidence in front of you.",
			whyItMatters: "It shows how a claim is built from surviving records.",
			shortAnswer: Array.from({ length: 16 }, () => "Evidence names places people dates and institutions in a specific dated record.").join(" "),
			canSay: ["The record shows specific dated things.", "Interpretation must be attributed."],
			shouldNotClaim: ["That silence proves absence."],
			sixtySeconds: "Evidence first, then interpretation, then limits.",
			whereThisLands: "A modest claim, honestly bounded.",
		},
		hours: 5,
		accelerated: true,
		period: { primary: "P3", dateRange: "500 BCE-500 CE" },
		prerequisites: [],
		claims,
		sections,
		cards: claims.map((c, i) => ({
			id: `fixture01-card-${i + 1}`,
			front: `Front ${i + 1}?`,
			back: `Back ${i + 1}.`,
			claimIds: [c.id],
			refs: [R("fixture-source", "chapter 1")],
		})),
		quiz: Array.from({ length: 6 }, (_, i) => ({
			id: `fixture01-q${i + 1}`,
			question: `Question ${i + 1}?`,
			options: ["Alpha option", "Beta option here", "Gamma choice", "Delta pick"],
			correct: i % 4,
			explanation: "Because the evidence says so.",
			claimIds: [`C0${i + 1}`],
			refs: [R("fixture-source", "chapter 2")],
		})),
		prompts: [1, 2].map((n) => ({
			id: `fixture01-p${n}`,
			title: n === 1 ? "Archaeological-evidence exercise" : "Conflicting interpretations exercise",
			scenario: "Two scholars read the same assemblage differently; judge the evidence.",
			clarifying: ["What survives?", "Who made it?"],
			outline: ["Inventory", "Date", "Compare", "Judge", "Limits"],
			claimIds: ["C07", "C08"],
			refs: [R("fixture-source", "chapter 3")],
			rubricSourceIds: ["fixture-source"],
			criteria: {
				steelman: "States the alternative fairly",
				concession: "Concedes ambiguity",
				answer: "Answers from evidence",
				sources: "Grounds claims in sources",
				limits: "Names limits",
				noOverclaim: "Avoids overclaiming",
				tone: "Writes precisely",
				nextStep: "Names a next test",
			},
			modelAnswer: { steelman: "s", answer: "a", limits: "l", tone: "t" },
		})),
		reading: [
			["fixture-source", "Anchor."],
			["fixture-source", "Second."],
			["fixture-source", "Third."],
		],
		map: {
			title: "Fixture map",
			dateLabel: "c. 100 CE (schematic)",
			caveat: "Points mark evidence clusters, not territories.",
			places: ["A", "B", "C", "D"].map((name) => ({
				name,
				note: `Place ${name}.`,
				certainty: "attested" as const,
			})),
			refs: [R("fixture-source", "map discussion")],
		},
		timeline: Array.from({ length: 5 }, (_, i) => ({
			dateLabel: `${100 + i * 50} CE`,
			label: `Event ${i + 1}`,
			note: "Dated fixture event.",
		})),
		...overrides,
	});
}

test("hosts: pairing, serving, auth surface, no main-nav entry", () => {
	expect(isHistoryHost("history.paulpan.net")).toBe(true);
	expect(isHistoryHost("history.panpaul.com")).toBe(true);
	expect(isHistoryServingHost("paulpan.net")).toBe(false);
	expect(isAuthServingHost("history.panpaul.com")).toBe(true);
	expect(surfaceForHost("history.paulpan.net")).toBe("history");
	expect(historyHostForMainHost("panpaul.com")).toBe("history.panpaul.com");
	expect(mainSiteForHost("history.panpaul.com").historyHref).toBe("https://history.panpaul.com");
	expect(mainSiteForHost("paulpan.net").historyHref).toBe("https://history.paulpan.net");
	expect(historyHomeHref("history.paulpan.net")).toBe("/");
	expect(historyHomeHref("localhost:3100")).toBe("/history");
	expect(isAssessmentSection("history")).toBe(true);
	expect(isStudySection("history")).toBe(false);
	expect(NAV_ENTRIES.some((e) => e.id === "history")).toBe(false);
});

test("derived counts and coverage matrix reconcile", () => {
	const counts = historyCounts();
	expect(counts.sections).toBe(19);
	expect(counts.plannedUnits).toBe(HISTORY_SECTIONS.reduce((n, s) => n + s.plannedUnits, 0));
	expect(counts.units).toBe(HISTORY_UNITS.length);
	expect(counts.cards).toBe(HISTORY_UNITS.reduce((n, u) => n + u.cards.length, 0));
	expect(coverageMatrixErrors(HISTORY_UNITS)).toEqual([]);
	const matrix = coverageMatrix(HISTORY_UNITS);
	expect(Object.keys(matrix)).toHaveLength(19);
});

test("paths and path-relative scheduling", () => {
	for (const path of HISTORY_PATHS) {
		const units = historyPathUnits(path.id);
		expect(units).toHaveLength(HISTORY_UNITS.length);
		const accelerated = historyPathUnits(path.id, "accelerated");
		expect(accelerated.every((u) => u.accelerated)).toBe(true);
	}
	const schedule = schedulePath("chronological", "normal", 5);
	if (schedule.length) {
		expect(schedule[0].startWeek).toBe(1);
		expect(projectedFinishWeeks("chronological", "normal", 5, 2)).toBe(
			projectedFinishWeeks("chronological", "normal", 5, 0) + 2,
		);
	}
});

test("citation wiring: history groups present, fixture fails", () => {
	const names = citationGroups(HISTORY_UNITS).map((g) => g.name);
	for (const name of ["history bullets", "history cards", "history quiz", "history prompts"]) {
		expect(names).toContain(name);
	}
	expect(citationItems([fixtureUnit()]).length).toBeGreaterThan(0);
	const bad = fixtureUnit();
	bad.cards[0] = { ...bad.cards[0], sourceRefs: undefined, synthesis: undefined };
	expect(citationGateErrors([bad]).length).toBeGreaterThan(0);
	const unknown = fixtureUnit();
	expect(citationGateErrors([unknown]).some((e) => e.includes("fixture-source"))).toBe(true);
});

test("coverage, readability, map gates pass fixture and fail mutations", () => {
	const unit = fixtureUnit();
	expect(coverageGateErrors([unit])).toEqual([]);
	expect(readabilityErrors(unit)).toEqual([]);
	expect(mapGateErrors([unit])).toEqual([]);
	const unassessed = fixtureUnit();
	unassessed.coverage[0] = { ...unassessed.coverage[0], cardIds: [], quizIds: [], promptIds: [] };
	expect(coverageGateErrors([unassessed]).length).toBeGreaterThan(0);
	const shortEntry = fixtureUnit();
	shortEntry.entry = { ...shortEntry.entry, shortAnswer: "Too short." };
	expect(readabilityErrors(shortEntry).length).toBeGreaterThan(0);
	const undated = fixtureUnit();
	undated.map = { ...undated.map!, dateLabel: "", places: undated.map!.places.slice(0, 2) };
	expect(mapGateErrors([undated]).length).toBeGreaterThan(0);
	const noMap = fixtureUnit({ map: undefined });
	expect(mapGateErrors([noMap]).length).toBeGreaterThan(0);
	expect(mapGateErrors([fixtureUnit({ map: undefined, mapException: "Methods unit: evidence sites are the subject, no regional map." })])).toEqual([]);
});

test("quiz cueing gate: stats derived, cued fixture fails", () => {
	const stats = quizCueingStats(HISTORY_UNITS);
	expect(stats.total).toBe(HISTORY_UNITS.reduce((n, u) => n + u.quiz.length, 0));
	const cued = Array.from({ length: 5 }, (_, k) => {
		const unit = fixtureUnit({ id: `cued${k}` });
		unit.quiz = unit.quiz.map((q) => ({
			...q,
			options: ["A much longer correct answer that gives itself away by length alone", "Short", "Brief", "Tiny"],
			correct: 0,
		}));
		return unit;
	});
	expect(quizCueingErrors(cued).length).toBeGreaterThan(0);
});

test("absence gate: disclosure and label wording is zero", () => {
	expect(absenceGateErrors(HISTORY_UNITS)).toEqual([]);
	expect(absenceErrorsInText("This needs-review draft is AI-generated.").length).toBeGreaterThan(0);
	expect(absenceErrorsInText("Plain historical prose.")).toEqual([]);
});

test("accelerated prerequisite closure gate", () => {
	const base = fixtureUnit({ id: "base01", accelerated: false });
	const dependent = fixtureUnit({ id: "dep01", accelerated: true, prerequisites: ["base01"] });
	expect(acceleratedClosureErrors([base, dependent]).length).toBeGreaterThan(0);
	const waived = fixtureUnit({ id: "dep01", accelerated: true, prerequisites: ["base01"], prerequisiteWaivers: ["base01"] });
	expect(acceleratedClosureErrors([base, waived])).toEqual([]);
	if (acceleratedClosureErrors(HISTORY_UNITS).length) console.log(`accelerated closure findings: ${acceleratedClosureErrors(HISTORY_UNITS).join("; ")}`);
});

test("lecture sidecar fingerprint: complete pair, mutation, key whitelist", () => {
	const unit = fixtureUnit();
	expect(fingerprintMutationHolds(unit)).toBe(true);
	const fp = lectureSourceFingerprint(unit);
	const tier = { durationSec: 420, bytes: 1000, slides: 12, words: 900, chapters: [{ title: "Start", startSec: 0 }], sourceHash: fp };
	const sidecar = { unitId: unit.id, version: "v1", publishedAt: "2026-12-31", tiers: { short: tier, deep: { ...tier, durationSec: 960 } } };
	expect(isLectureComplete(sidecar, unit)).toBe(true);
	expect(fingerprintGateErrors([sidecar], [unit])).toEqual([]);
	const stale = { ...sidecar, tiers: { short: { ...tier, sourceHash: "stale" }, deep: sidecar.tiers.deep } };
	expect(isLectureComplete(stale, unit)).toBe(false);
	expect(fingerprintGateErrors([stale], [unit]).length).toBeGreaterThan(0);
	const single = { ...sidecar, tiers: { short: tier } };
	expect(isLectureComplete(single, unit)).toBe(false);
	expect(parseHistoryLectureKey("g01", "short.mp4")?.key).toBe("history/g01/short.mp4");
	expect(parseHistoryLectureKey("g01", "metadata.json")?.key).toBe("history/g01/metadata.json");
	expect(parseHistoryLectureKey("g01", "../secret")).toBeNull();
	expect(parseHistoryLectureKey("review", "short.mp4")).toBeNull();
});

test("rigor gate binds complete regional sections only", () => {
	expect(rigorGateErrors([fixtureUnit()], new Set(["europe"])).length).toBeGreaterThan(0);
	expect(rigorGateErrors([fixtureUnit()], new Set())).toEqual([]);
});

test("all gates run over published units (partial tolerated)", () => {
	const errors = allGateErrors(HISTORY_UNITS);
	// Surface writer-content findings without masking platform wiring:
	// absence, matrix, closure and derived counts must be clean now.
	expect(errors.filter((e) => /forbidden|coverage matrix|derived/.test(e))).toEqual([]);
	if (errors.length) console.log(`history gate findings (${errors.length}):\n${errors.slice(0, 40).join("\n")}`);
});

test("content pin matches corpus files; no bundled corpus", () => {
	const files = readdirSync("public/history-content").filter((f) =>
		f.endsWith(".json"),
	);
	expect(files.sort()).toEqual(
		Object.keys(HISTORY_CONTENT_PIN.sections)
			.map((id) => `${id}.json`)
			.sort(),
	);
	for (const file of files) {
		const bytes = readFileSync(`public/history-content/${file}`);
		const entry = HISTORY_CONTENT_PIN.sections[file.replace(/\.json$/, "")];
		expect(createHash("sha256").update(bytes).digest("hex"), file).toBe(
			entry.sha256,
		);
		expect(bytes.length, file).toBe(entry.bytes);
	}
	expect(HISTORY_CONTENT_PIN.counts.units).toBe(HISTORY_UNIT_SUMMARIES.length);
	// Externalization absence: typed unit corpus must not return.
	expect(existsSync("src/lib/history/units")).toBe(false);
});
