import { expect, test } from "@playwright/test";
import {
	etagMatches,
	parseLectureKey,
	parseRangeHeader,
} from "../src/lib/study/lecture-logic";
import {
	formatLectureTime,
	lectureFileUrl,
} from "../src/lib/study/lectures";
import { isDraftKind } from "../src/lib/study/draft-logic";

// Lecture hosting: whitelist, Range parsing. Node-only. Video
// metadata shape/selectors live in video-metadata.spec.ts (metadata
// is server-side R2 sidecars now, not a repo manifest).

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

test("lecture urls and time formatting", () => {
	expect(lectureFileUrl("dsa", "complexity-amortized", "short.mp4")).toBe(
		"/api/lecture/dsa/complexity-amortized/short.mp4",
	);
	expect(formatLectureTime(538)).toBe("8:58");
	expect(formatLectureTime(65)).toBe("1:05");
	expect(formatLectureTime(3725)).toBe("1:02:05");
	expect(formatLectureTime(0)).toBe("0:00");
	expect(isDraftKind("lecture-progress")).toBe(true);
});
