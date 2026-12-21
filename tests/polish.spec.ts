import { expect, test } from "@playwright/test";
import {
	buildCardQueue,
	buildProgressExport,
	computePace,
	computeStreak,
	dueCardCounts,
	shuffleQuiz,
	validateEstimatorInput,
	validateWeeklyHours,
} from "../src/lib/study/polish-logic";
import type { Flashcard, QuizQuestion } from "../src/lib/study/types";

// Study polish PR logic. Node-only.

const quiz: QuizQuestion[] = Array.from({ length: 8 }, (_, i) => ({
	id: `q${i}`,
	unitId: "u1",
	question: `Question ${i}?`,
	options: ["a", "b", "c", "d"].map((o) => `${o}${i}`),
	correct: i % 4,
	explanation: `Because ${i}.`,
}));

test("quiz shuffle is deterministic per seed and preserves answers", () => {
	const first = shuffleQuiz(quiz, "attempt-1");
	const again = shuffleQuiz(quiz, "attempt-1");
	expect(again).toEqual(first);
	// Same questions, each correct option still points at the right text.
	expect(first.map((q) => q.id).sort()).toEqual(quiz.map((q) => q.id).sort());
	for (const q of first) {
		const original = quiz.find((o) => o.id === q.id)!;
		expect(q.options[q.correct]).toBe(original.options[original.correct]);
		expect([...q.options].sort()).toEqual([...original.options].sort());
		expect(q.explanation).toBe(original.explanation);
	}
	// A different seed reshuffles (overwhelmingly likely across 8 items).
	const other = shuffleQuiz(quiz, "attempt-2");
	expect(other.map((q) => q.id)).not.toEqual(first.map((q) => q.id));
});

const cards: Flashcard[] = Array.from({ length: 30 }, (_, i) => ({
	id: `c${i}`,
	unitId: "u1",
	front: `f${i}`,
	back: `b${i}`,
}));

test("card cap: reviews uncapped, new cards capped by daily allowance", () => {
	const now = Date.parse("2026-12-21T12:00:00Z");
	const rows = new Map([
		["c0", { card_id: "c0", due_at: "2026-12-20T00:00:00Z" }], // due review
		["c1", { card_id: "c1", due_at: "2026-12-19T00:00:00Z" }], // due review, older
		["c2", { card_id: "c2", due_at: "2027-01-01T00:00:00Z" }], // not due
	]);
	const q = buildCardQueue(cards, rows, now, 20);
	expect(q.dueReviews).toBe(2);
	expect(q.newAvailable).toBe(27);
	expect(q.newIncluded).toBe(20);
	expect(q.newHeldBack).toBe(7);
	expect(q.queue).toHaveLength(22);
	// Oldest review first, reviews before new cards.
	expect(q.queue[0].id).toBe("c1");
	expect(q.queue[1].id).toBe("c0");
	// Already introduced 15 today: only 5 more new.
	expect(buildCardQueue(cards, rows, now, 20, 15).newIncluded).toBe(5);
	// Cap 0 = uncapped.
	expect(buildCardQueue(cards, rows, now, 0).newIncluded).toBe(27);
	expect(dueCardCounts(30, [...rows.values()], now)).toEqual({
		dueReviews: 2,
		newCards: 27,
		dueTotal: 29,
	});
});

test("pace math: week anchor, behind/on-track, target, complete", () => {
	const now = Date.parse("2026-12-21T00:00:00Z"); // Monday
	const base = {
		nowMs: now,
		planStart: "2026-12-07", // exactly 2 weeks earlier
		targetDate: "",
		weeklyHours: 5,
		totalHours: 65,
	};
	const onTrack = computePace({ ...base, doneHours: 10 });
	expect(onTrack.weekNumber).toBe(3);
	expect(onTrack.expectedHours).toBeCloseTo(10);
	expect(onTrack.status).toBe("on-track");
	expect(onTrack.remainingHours).toBe(55);
	const behind = computePace({ ...base, doneHours: 2 });
	expect(behind.status).toBe("behind");
	expect(behind.deltaHours).toBeCloseTo(-8);
	// No start date: projection only, no invented pace verdict.
	const noStart = computePace({ ...base, planStart: "", doneHours: 10 });
	expect(noStart.status).toBe("no-start");
	expect(noStart.weekNumber).toBeNull();
	// Target feasibility follows the projection (55h / 5 = 11 weeks).
	expect(
		computePace({ ...base, doneHours: 10, targetDate: "2027-06-01" })
			.meetsTarget,
	).toBe(true);
	expect(
		computePace({ ...base, doneHours: 10, targetDate: "2027-01-01" })
			.meetsTarget,
	).toBe(false);
	expect(computePace({ ...base, doneHours: 65 }).status).toBe("complete");
});

test("streak counts consecutive days ending today or yesterday", () => {
	expect(
		computeStreak(["2026-12-21", "2026-12-20", "2026-12-19"], "2026-12-21"),
	).toBe(3);
	expect(computeStreak(["2026-12-20", "2026-12-19"], "2026-12-21")).toBe(2);
	expect(computeStreak(["2026-12-18"], "2026-12-21")).toBe(0);
	expect(computeStreak([], "2026-12-21")).toBe(0);
});

test("validation rejects NaN, negatives, and out-of-range hours", () => {
	expect(validateWeeklyHours("5")).toEqual({ ok: true, value: 5 });
	expect(validateWeeklyHours("").ok).toBe(false);
	expect(validateWeeklyHours("abc").ok).toBe(false);
	expect(validateWeeklyHours("0").ok).toBe(false);
	expect(validateWeeklyHours("41").ok).toBe(false);
	expect(validateEstimatorInput("1000", "DAU")).toEqual({
		ok: true,
		value: 1000,
	});
	expect(validateEstimatorInput("-5", "DAU").ok).toBe(false);
	expect(validateEstimatorInput("", "DAU").ok).toBe(false);
	expect(validateEstimatorInput("x", "DAU").ok).toBe(false);
});

test("export shape is versioned and carries the state verbatim", () => {
	const state = { topics: [{ topic_id: "u1", status: "done" }] };
	const out = buildProgressExport("dsa", state, "2026-12-21T00:00:00Z");
	expect(out.format).toBe("study-progress-export");
	expect(out.version).toBe(1);
	expect(out.section).toBe("dsa");
	expect(out.state).toEqual(state);
	expect(JSON.parse(JSON.stringify(out))).toEqual(out);
});
