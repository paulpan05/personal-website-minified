import { expect, test } from "@playwright/test";
import { diffTokens, sourceHash, tokenize } from "../src/lib/study/judge-diff";

// Judge verdict-detail logic (fix PR 2). Node-only; the judge service
// itself is covered by judge-worker/test-judge.mjs (run/check/submit,
// first-failure disclosure caps, backward-compatible v1 submit).

test("tokenize matches judge comparison semantics", () => {
	expect(tokenize("1  2\n3")).toEqual(["1", "2", "3"]);
	expect(tokenize("")).toEqual([]);
	expect(tokenize("  \n ")).toEqual([]);
});

test("diff: identical token streams have no changes", () => {
	const diff = diffTokens("1 2 3", "1\n2  3");
	expect(diff.firstMismatch).toBe(-1);
	expect(diff.expected.every((t) => !t.changed)).toBe(true);
	expect(diff.actual.every((t) => !t.changed)).toBe(true);
});

test("diff: changed, missing, and extra tokens flagged via LCS", () => {
	const diff = diffTokens("1 2 3 4", "1 9 3");
	expect(diff.firstMismatch).toBe(1);
	expect(diff.expected.map((t) => t.changed)).toEqual([
		false,
		true,
		false,
		true,
	]);
	expect(diff.actual.map((t) => t.changed)).toEqual([false, true, false]);

	const extra = diffTokens("1 2", "1 2 3");
	expect(extra.firstMismatch).toBe(2);
	expect(extra.actual.map((t) => t.changed)).toEqual([false, false, true]);

	const empty = diffTokens("42", "");
	expect(empty.firstMismatch).toBe(0);
	expect(empty.expected[0].changed).toBe(true);
	expect(empty.actual).toEqual([]);
});

test("diff: insertion does not flag the whole tail", () => {
	const diff = diffTokens("a b c d", "a x b c d");
	expect(diff.expected.every((t) => !t.changed)).toBe(true);
	expect(diff.actual.map((t) => t.changed)).toEqual([
		false,
		true,
		false,
		false,
		false,
	]);
});

test("diff: large outputs use capped fallback", () => {
	const expected = Array.from({ length: 500 }, (_, i) => String(i)).join(" ");
	const actual = Array.from({ length: 500 }, (_, i) =>
		i === 10 ? "nope" : String(i),
	).join(" ");
	const diff = diffTokens(expected, actual);
	expect(diff.capped).toBe(true);
	expect(diff.firstMismatch).toBe(10);
	expect(diff.expected[9].changed).toBe(false);
	expect(diff.expected[10].changed).toBe(true);
});

test("sourceHash is stable and distinguishes snapshots", () => {
	expect(sourceHash("int main(){}")).toBe(sourceHash("int main(){}"));
	expect(sourceHash("int main(){}")).not.toBe(sourceHash("int main(){ }"));
	expect(sourceHash("x")).toMatch(/^[0-9a-f]{8}$/);
});
