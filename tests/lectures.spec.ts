import { expect, test } from "@playwright/test";
import {
	etagMatches,
	parseLectureKey,
	parseRangeHeader,
} from "../src/lib/study/lecture-logic";
import {
	LECTURES,
	formatLectureTime,
	lectureFileUrl,
	lecturesFor,
} from "../src/lib/study/lectures";
import { isDraftKind } from "../src/lib/study/draft-logic";

// Lecture hosting: whitelist, Range parsing, manifest shape. Node-only.

test("lecture key whitelist accepts only the six files", () => {
	for (const file of [
		"short.mp4",
		"deep.mp4",
		"short.vtt",
		"deep.vtt",
		"short-transcript.md",
		"deep-transcript.md",
	]) {
		const parsed = parseLectureKey("dsa", "complexity-amortized", file);
		expect(parsed?.key).toBe(`lectures/dsa/complexity-amortized/${file}`);
	}
	expect(parseLectureKey("system-design", "ddia-tradeoffs", "short.mp4")?.contentType).toBe("video/mp4");
	expect(parseLectureKey("dsa", "x", "short.vtt")?.contentType).toContain("text/vtt");
	expect(parseLectureKey("dsa", "x", "deep-transcript.md")?.contentType).toContain("text/markdown");
});

test("lecture key whitelist rejects traversal and unknowns", () => {
	expect(parseLectureKey("dsa", "../secret", "short.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "a/b", "short.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "a.b", "short.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "", "short.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "-leading-dash", "short.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "UPPER", "short.mp4")).toBeNull();
	expect(parseLectureKey("bogus", "x", "short.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "x", "short.mp4.bak")).toBeNull();
	expect(parseLectureKey("dsa", "x", "..%2fshort.mp4")).toBeNull();
	expect(parseLectureKey("dsa", "x", "poster.png")).toBeNull();
});

test("range parsing: closed, open, suffix, clamped", () => {
	expect(parseRangeHeader("bytes=0-99", 1000)).toEqual({ kind: "range", start: 0, end: 99 });
	expect(parseRangeHeader("bytes=500-", 1000)).toEqual({ kind: "range", start: 500, end: 999 });
	expect(parseRangeHeader("bytes=-100", 1000)).toEqual({ kind: "range", start: 900, end: 999 });
	expect(parseRangeHeader("bytes=-5000", 1000)).toEqual({ kind: "range", start: 0, end: 999 });
	expect(parseRangeHeader("bytes=900-5000", 1000)).toEqual({ kind: "range", start: 900, end: 999 });
	expect(parseRangeHeader("bytes=999-999", 1000)).toEqual({ kind: "range", start: 999, end: 999 });
});

test("range parsing: unsatisfiable vs ignore", () => {
	expect(parseRangeHeader("bytes=1000-", 1000)).toEqual({ kind: "unsatisfiable" });
	expect(parseRangeHeader("bytes=2000-3000", 1000)).toEqual({ kind: "unsatisfiable" });
	expect(parseRangeHeader(null, 1000)).toEqual({ kind: "ignore" });
	expect(parseRangeHeader("bytes=-0", 1000)).toEqual({ kind: "ignore" });
	expect(parseRangeHeader("bytes=500-499", 1000)).toEqual({ kind: "ignore" });
	expect(parseRangeHeader("bytes=0-99,200-299", 1000)).toEqual({ kind: "ignore" });
	expect(parseRangeHeader("items=0-99", 1000)).toEqual({ kind: "ignore" });
	expect(parseRangeHeader("garbage", 1000)).toEqual({ kind: "ignore" });
});

test("etag weak comparison", () => {
	expect(etagMatches('"abc"', '"abc"')).toBe(true);
	expect(etagMatches('W/"abc"', '"abc"')).toBe(true);
	expect(etagMatches('"x", "abc"', '"abc"')).toBe(true);
	expect(etagMatches("*", '"abc"')).toBe(true);
	expect(etagMatches('"nope"', '"abc"')).toBe(false);
	expect(etagMatches(null, '"abc"')).toBe(false);
});

test("manifest: pilots present, shape sane, unknown unit null", () => {
	expect(lecturesFor("system-design", "ddia-tradeoffs")?.short?.durationSec).toBe(538);
	expect(lecturesFor("system-design", "ddia-tradeoffs")?.deep?.durationSec).toBe(948);
	expect(lecturesFor("dsa", "complexity-amortized")?.short?.durationSec).toBe(535);
	expect(lecturesFor("dsa", "complexity-amortized")?.deep?.durationSec).toBe(890);
	expect(lecturesFor("dsa", "no-such-unit")).toBeNull();
	expect(lecturesFor("system-design", "complexity-amortized")).toBeNull();
	for (const section of Object.values(LECTURES)) {
		for (const [unitId, unit] of Object.entries(section)) {
			expect(unitId).toMatch(/^[a-z0-9][a-z0-9-]*$/);
			for (const tier of Object.values(unit)) {
				expect(tier.durationSec).toBeGreaterThan(0);
				const ats = (tier.chapters ?? []).map((c) => c.atSec);
				expect(ats).toEqual([...ats].sort((a, b) => a - b));
				for (const at of ats) expect(at).toBeLessThan(tier.durationSec);
			}
		}
	}
});

test("lecture urls and time formatting", () => {
	expect(lectureFileUrl("dsa", "complexity-amortized", "short.mp4")).toBe(
		"/api/study/lecture/dsa/complexity-amortized/short.mp4",
	);
	expect(formatLectureTime(538)).toBe("8:58");
	expect(formatLectureTime(65)).toBe("1:05");
	expect(formatLectureTime(3725)).toBe("1:02:05");
	expect(formatLectureTime(0)).toBe("0:00");
	expect(isDraftKind("lecture-progress")).toBe(true);
});
