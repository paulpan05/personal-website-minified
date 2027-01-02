import { expect, test } from "@playwright/test";
import { DAILY_QUIZ_SIZE, dailyQuizItems } from "../src/lib/big-ideas/content";
import { BIG_IDEAS_FULL_LESSONS as BIG_IDEAS_LESSONS } from "./etch-content";

// Audit F7: the daily draw used to be a consecutive block whose
// start crept by one per day (318/364 consecutive day pairs shared
// 3 of 4 questions). These are pure-function simulations over a
// full year — no page needed. Break-the-fix: restoring the old
// block draw makes the overlap assertions fail immediately.

function dayKeys(year: number): string[] {
	const keys: string[] = [];
	for (let d = new Date(Date.UTC(year, 0, 1)); d.getUTCFullYear() === year; d.setUTCDate(d.getUTCDate() + 1)) {
		keys.push(d.toISOString().slice(0, 10));
	}
	return keys;
}

function completedForPoolAtLeast(minPool: number): Set<string> {
	const done = new Set<string>();
	let pool = 0;
	for (const lesson of BIG_IDEAS_LESSONS) {
		if (pool >= minPool) break;
		done.add(lesson.id);
		pool += lesson.quiz.length;
	}
	return done;
}

function overlapStats(done: Set<string>) {
	const days = dayKeys(2027);
	// Namespaced identity: bare ids repeat across lessons, so
	// overlap measured on bare ids would count different
	// questions as repeats (re-audit R9).
	const draws = days.map((day) =>
		dailyQuizItems(BIG_IDEAS_LESSONS, done, day).map(
			(e) => `${e.lesson.id}:${e.item.id}`,
		),
	);
	let sharedTotal = 0;
	let pairsSharing3Plus = 0;
	let maxShared = 0;
	for (let i = 1; i < draws.length; i++) {
		const prev = new Set(draws[i - 1]);
		const shared = draws[i].filter((id) => prev.has(id)).length;
		sharedTotal += shared;
		maxShared = Math.max(maxShared, shared);
		if (shared >= 3) pairsSharing3Plus += 1;
	}
	return {
		draws,
		meanShared: sharedTotal / (draws.length - 1),
		pairsSharing3Plus,
		maxShared,
	};
}

test("daily draw: no consecutive-day repetition dominance over a year (F7)", () => {
	for (const minPool of [13, 40]) {
		const done = completedForPoolAtLeast(minPool);
		const poolSize = BIG_IDEAS_LESSONS.filter((l) => done.has(l.id)).reduce(
			(n, l) => n + l.quiz.length,
			0,
		);
		expect(poolSize).toBeGreaterThanOrEqual(minPool);
		const stats = overlapStats(done);
		expect(stats.meanShared, `pool ${poolSize} mean shared`).toBeLessThan(1);
		expect(stats.pairsSharing3Plus, `pool ${poolSize} 3-of-4 pairs`).toBe(0);
		expect(stats.maxShared, `pool ${poolSize} max shared`).toBeLessThan(3);
		for (const draw of stats.draws) {
			expect(draw.length).toBe(DAILY_QUIZ_SIZE);
			expect(new Set(draw).size).toBe(draw.length);
		}
	}
	// Whole registry completed: same guarantee at full pool.
	const all = new Set(BIG_IDEAS_LESSONS.map((l) => l.id));
	const stats = overlapStats(all);
	expect(stats.meanShared).toBeLessThan(1);
	expect(stats.pairsSharing3Plus).toBe(0);
});

test("daily draw: same-day stability and completed-only pool (F7)", () => {
	const done = completedForPoolAtLeast(13);
	const a = dailyQuizItems(BIG_IDEAS_LESSONS, done, "2027-06-15");
	const b = dailyQuizItems(BIG_IDEAS_LESSONS, done, "2027-06-15");
	expect(a.map((e) => e.item.id)).toEqual(b.map((e) => e.item.id));
	for (const entry of a) expect(done.has(entry.lesson.id)).toBe(true);
	expect(dailyQuizItems(BIG_IDEAS_LESSONS, new Set(), "2027-06-15")).toEqual([]);
	// Adjacent days are different draws, not the same block shifted.
	const next = dailyQuizItems(BIG_IDEAS_LESSONS, done, "2027-06-16");
	expect(next.map((e) => e.item.id)).not.toEqual(a.map((e) => e.item.id));
});
