import { expect, test } from "@playwright/test";
import {
	attemptTrend,
	defaultTargetMinutes,
	nextRubricStage,
	normalizeRubricStage,
	parseCheckedCriteria,
	parseHistoryId,
	parseRubricAnswers,
	parseSubmissionDetail,
	rubricSignature,
	trendLabel,
	wordCount,
} from "../src/lib/study/history-logic";

// History detail + rubric staging logic (fix PR 3). Node-only; the
// identity-scoped SQL lives in history-handler (WHERE id AND user_id,
// other-user rows 404 identically to missing rows).

test("rubric stages: legacy revealed drafts migrate to model stage", () => {
	expect(normalizeRubricStage({})).toBe("write");
	expect(normalizeRubricStage({ revealed: false })).toBe("write");
	expect(normalizeRubricStage({ revealed: true })).toBe("model");
	expect(normalizeRubricStage({ stage: "rubric", revealed: true })).toBe("rubric");
	expect(normalizeRubricStage({ stage: "bogus" })).toBe("write");
	expect(nextRubricStage("write")).toBe("rubric");
	expect(nextRubricStage("rubric")).toBe("model");
	expect(nextRubricStage("model")).toBe("model");
});

test("wordCount and rubric signature dirty detection", () => {
	expect(wordCount("")).toBe(0);
	expect(wordCount("  a  b\n c ")).toBe(3);
	const a = rubricSignature({ requirements: "x", api: "y" }, ["c2", "c1"]);
	const b = rubricSignature({ api: "y", requirements: "x" }, ["c1", "c2"]);
	expect(a).toBe(b); // key/check order does not matter
	expect(rubricSignature({ requirements: "x2", api: "y" }, ["c1", "c2"])).not.toBe(a);
	expect(rubricSignature({ requirements: "x", api: "y" }, ["c1"])).not.toBe(a);
});

test("attempt trend: last vs best, newest first", () => {
	expect(trendLabel(attemptTrend([]))).toBe("");
	const trend = attemptTrend([
		{ score: 60, total_points: 100, created_at: "2026-12-20" },
		{ score: 80, total_points: 100, created_at: "2026-12-19" },
		{ score: 40, total_points: 100, created_at: "2026-12-18" },
	]);
	expect(trend).toEqual({ attempts: 3, lastPct: 60, bestPct: 80 });
	expect(trendLabel(trend)).toBe("3 attempts · last 60% · best 80%");
	expect(
		trendLabel(attemptTrend([{ score: 50, total_points: 100, created_at: "x" }])),
	).toBe("1 attempt · last 50%");
});

test("timer targets by prompt kind", () => {
	expect(defaultTargetMinutes("system")).toBe(45);
	expect(defaultTargetMinutes("modern")).toBe(45);
	expect(defaultTargetMinutes("oo")).toBe(30);
});

test("submission detail parses current and legacy shapes", () => {
	const current = parseSubmissionDetail(
		JSON.stringify({
			results: [{ index: 0, verdict: "wrong-answer" }],
			firstFailure: { index: 0, stdin: "1", expectedStdout: "2", actualStdout: "3" },
			compileOutput: "",
		}),
	);
	expect(current.results).toHaveLength(1);
	expect(current.firstFailure?.stdin).toBe("1");
	const legacy = parseSubmissionDetail(
		JSON.stringify([{ index: 0, verdict: "accepted" }]),
	);
	expect(legacy.results).toHaveLength(1);
	expect(legacy.firstFailure).toBeNull();
	expect(parseSubmissionDetail("not json")).toEqual({
		results: [],
		firstFailure: null,
		compileOutput: "",
	});
	expect(parseSubmissionDetail("")).toEqual({
		results: [],
		firstFailure: null,
		compileOutput: "",
	});
});

test("rubric answers/checked parsing is defensive", () => {
	expect(parseRubricAnswers('{"assumptions":"a","api":"b","n":3}')).toEqual({
		assumptions: "a",
		api: "b",
	});
	expect(parseRubricAnswers("[1,2]")).toEqual({});
	expect(parseRubricAnswers("nope")).toEqual({});
	expect(parseCheckedCriteria('["a","b",3]')).toEqual(["a", "b"]);
	expect(parseCheckedCriteria("{}")).toEqual([]);
});

test("history id parsing rejects junk (scoping is in SQL)", () => {
	expect(parseHistoryId("12")).toBe(12);
	expect(parseHistoryId("0")).toBeNull();
	expect(parseHistoryId("-1")).toBeNull();
	expect(parseHistoryId("1 OR 1=1")).toBeNull();
	expect(parseHistoryId(null)).toBeNull();
	expect(parseHistoryId("99999999999999999999")).toBeNull();
});
