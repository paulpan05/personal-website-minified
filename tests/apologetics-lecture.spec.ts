import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
	APOLOGETICS_LECTURE_MANIFEST,
	apologeticsLectureFileUrl,
	apologeticsLectureFor,
	parseApologeticsLectureKey,
	speakable,
} from "../src/lib/apologetics/lecture";
import { APOLOGETICS_UNITS } from "../src/lib/apologetics/content";
import { isApologeticsServingHost } from "../src/lib/study/hosts";

// Apologetics slide lectures (all 70 units): manifest validity,
// route whitelist/host guard, speakable narration derivation, and
// player rendering/clipping. There is no standalone audio-only
// narration (owner decision Dec 25, 2026) — audio.mp3 and
// transcript.txt must never resolve. Serving semantics
// (Range/ETag/token) are the shared lecture handler's, gated in
// lectures.spec.ts and media-token.spec.ts.

const ORIGIN = "http://127.0.0.1:3100";
const PILOT = APOLOGETICS_LECTURE_MANIFEST[0];

test("lecture manifest covers every unit with measured media", () => {
	expect(APOLOGETICS_LECTURE_MANIFEST.length).toBe(APOLOGETICS_UNITS.length);
	const ids = APOLOGETICS_LECTURE_MANIFEST.map((e) => e.unitId);
	expect(new Set(ids).size).toBe(ids.length);
	for (const unit of APOLOGETICS_UNITS) {
		expect(apologeticsLectureFor(unit.id), unit.id).toBeTruthy();
	}
	for (const entry of APOLOGETICS_LECTURE_MANIFEST) {
		expect(entry.durationSec, entry.unitId).toBeGreaterThan(0);
		expect(entry.bytes, entry.unitId).toBeGreaterThan(1_000_000);
		expect(entry.slides, entry.unitId).toBeGreaterThan(0);
		expect(entry.words, entry.unitId).toBeGreaterThan(0);
		const wpm = entry.words / (entry.durationSec / 60);
		expect(wpm, entry.unitId).toBeGreaterThan(100);
		expect(wpm, entry.unitId).toBeLessThan(170);
		// Chapters: one per slide, ordered, inside the duration.
		expect(entry.chapters.length, entry.unitId).toBe(entry.slides);
		let prev = -1;
		for (const chapter of entry.chapters) {
			expect(chapter.title.length).toBeGreaterThan(0);
			expect(chapter.startSec).toBeGreaterThan(prev);
			expect(chapter.startSec).toBeLessThan(entry.durationSec);
			prev = chapter.startSec;
		}
	}
});

test("lecture key whitelist: manifest units and lecture files only", () => {
	for (const entry of APOLOGETICS_LECTURE_MANIFEST) {
		for (const file of [
			"lecture.mp4",
			"lecture.vtt",
			"lecture-transcript.md",
		] as const) {
			const parsed = parseApologeticsLectureKey(entry.unitId, file);
			expect(parsed?.key).toBe(`apologetics/${entry.unitId}/${file}`);
		}
		// Standalone audio was removed; it must not resolve.
		for (const file of ["audio.mp3", "transcript.txt"]) {
			expect(
				parseApologeticsLectureKey(entry.unitId, file),
				`${entry.unitId}/${file}`,
			).toBeNull();
		}
		expect(
			parseApologeticsLectureKey(entry.unitId, "lecture.mp4")?.contentType,
		).toBe("video/mp4");
		expect(
			parseApologeticsLectureKey(entry.unitId, "lecture.vtt")?.contentType,
		).toContain("text/vtt");
		expect(
			parseApologeticsLectureKey(entry.unitId, "lecture-transcript.md")
				?.contentType,
		).toContain("text/markdown");
	}
	expect(parseApologeticsLectureKey("not-a-unit", "lecture.mp4")).toBeNull();
	for (const [unit, file] of [
		["../secret", "lecture.mp4"],
		[PILOT.unitId, "../lecture.mp4"],
		[PILOT.unitId, "lecture.mp4.bak"],
		[PILOT.unitId, "short.mp4"],
		["", "lecture.mp4"],
		[PILOT.unitId.toUpperCase(), "lecture.mp4"],
	] as const) {
		expect(parseApologeticsLectureKey(unit, file)).toBeNull();
	}
	expect(apologeticsLectureFileUrl(PILOT.unitId, "lecture.mp4")).toBe(
		`/api/apologetics-lecture/${PILOT.unitId}/lecture.mp4`,
	);
});

test("speakable strips markers and spells references/numbers", () => {
	expect(speakable("**Bold** and `code` [link](https://x.test)")).toBe(
		"Bold and code link",
	);
	expect(speakable("claim (C01) and A1-01 [contested]")).toBe("claim and");
	expect(speakable("1 Peter 3:15–16")).toBe(
		"First Peter chapter three, verses fifteen to sixteen",
	);
	expect(speakable("Romans 1:18–2:16")).toBe(
		"Romans chapter one, verse eighteen, to chapter two, verse sixteen",
	);
	expect(speakable("in AD 30, by 1208 BC")).toBe(
		"in A D thirty, by twelve oh eight B C",
	);
	expect(speakable("the 2nd century, e.g. 50% of 1,000")).toBe(
		"the second century, for example fifty percent of one thousand",
	);
	expect(speakable("BSB text, ch. 4, §10")).toBe(
		"B S B text, chapter four, section ten",
	);
});

test("lecture route and token are apologetics-host only", async ({
	request,
}) => {
	expect(isApologeticsServingHost("apologetics.paulpan.net")).toBe(true);
	expect(isApologeticsServingHost("apologetics.panpaul.com")).toBe(true);
	expect(isApologeticsServingHost("study.paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("paulpan.net")).toBe(false);

	const lecturePath = apologeticsLectureFileUrl(PILOT.unitId, "lecture.mp4");
	const tokenPath = `/api/media-token?scope=${encodeURIComponent(
		`apologetics:${PILOT.unitId}`,
	)}`;
	for (const host of ["paulpan.net", "study.paulpan.net", "etch.paulpan.net"]) {
		const lecture = await request.get(`${ORIGIN}${lecturePath}`, {
			headers: { host },
		});
		expect(lecture.status(), `${host} lecture`).toBe(404);
		const token = await request.get(`${ORIGIN}${tokenPath}`, {
			headers: { host },
		});
		expect(token.status(), `${host} token`).toBe(404);
	}
	// On an apologetics host the route exists but fails closed
	// without a signed token (403, before any R2 access).
	const noToken = await request.get(`${ORIGIN}${lecturePath}`, {
		headers: { host: "apologetics.paulpan.net" },
	});
	expect(noToken.status()).toBe(403);
	// Unknown unit and removed audio files are whitelist 404s.
	for (const path of [
		"/api/apologetics-lecture/not-a-unit/lecture.mp4",
		`/api/apologetics-lecture/${PILOT.unitId}/audio.mp3`,
		`/api/apologetics-lecture/${PILOT.unitId}/transcript.txt`,
		`/api/apologetics-audio/${PILOT.unitId}/lecture.mp4`,
	]) {
		const res = await request.get(`${ORIGIN}${path}`, {
			headers: { host: "apologetics.paulpan.net" },
		});
		expect(res.status(), path).toBe(404);
	}
	// Token issuance for a manifest unit is reachable signed-out on
	// an apologetics host: 200 when a signing secret is configured,
	// 503 fail-closed in this secret-less local production build.
	const token = await request.get(`${ORIGIN}${tokenPath}`, {
		headers: { host: "apologetics.panpaul.com" },
	});
	expect([200, 503]).toContain(token.status());
	if (token.status() === 200) {
		const body = (await token.json()) as { exp: number; sig: string };
		expect(body.sig.length).toBeGreaterThan(10);
	}
	const badToken = await request.get(
		`${ORIGIN}/api/media-token?scope=${encodeURIComponent(
			"apologetics:not-a-unit",
		)}`,
		{ headers: { host: "apologetics.panpaul.com" } },
	);
	expect(badToken.status()).toBe(404);
});

test("lecture player: video, captions, transcript, no audio-only", async ({
	page,
}) => {
	const src = readFileSync(
		"src/components/Apologetics/LecturePlayer.tsx",
		"utf8",
	);
	expect(src).toContain("lecture.mp4");
	expect(src).toContain("lecture.vtt");
	expect(src).toContain("lecture-transcript.md");
	expect(src).toContain("disablePictureInPicture");
	expect(src).not.toContain("audio.mp3");
	expect(src).not.toContain("Audio only");

	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`/apologetics/${PILOT.unitId}`);
	const video = page.locator("video.apologetics-video");
	await expect(video).toHaveCount(1);
	await expect(page.locator("audio")).toHaveCount(0);
	await expect(page.getByRole("button", { name: "Audio only" })).toHaveCount(
		0,
	);
	await expect(page.getByRole("link", { name: "Transcript" })).toBeVisible();
	// Clipping: no document overflow, video inside the viewport.
	const overflow = await page.evaluate(() => {
		const el = document.querySelector("video.apologetics-video");
		const rect = el?.getBoundingClientRect();
		return {
			doc: document.documentElement.scrollWidth - window.innerWidth,
			right: rect ? rect.right - window.innerWidth : 999,
			left: rect ? -rect.left : 999,
		};
	});
	expect(overflow.doc).toBeLessThanOrEqual(1);
	expect(overflow.right).toBeLessThanOrEqual(1);
	expect(overflow.left).toBeLessThanOrEqual(1);
});
