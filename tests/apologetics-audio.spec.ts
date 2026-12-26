import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
	APOLOGETICS_AUDIO_FILES,
	APOLOGETICS_AUDIO_MANIFEST,
	apologeticsAudioFileUrl,
	apologeticsAudioFor,
	buildNarrationScript,
	parseApologeticsAudioKey,
	speakable,
} from "../src/lib/apologetics/audio";
import { APOLOGETICS_UNITS } from "../src/lib/apologetics/content";
import { isApologeticsServingHost } from "../src/lib/study/hosts";

// Apologetics audio pilot: manifest validity, route whitelist/host
// guard, narration derivation (unit content only, speakable), and
// player rendering/clipping. Serving semantics (Range/ETag/token)
// are the shared lecture handler's, gated in lectures.spec.ts and
// media-token.spec.ts.

const ORIGIN = "http://127.0.0.1:3100";
const PILOT = APOLOGETICS_AUDIO_MANIFEST[0];

test("manifest entries are real units with measured audio", () => {
	expect(APOLOGETICS_AUDIO_MANIFEST.length).toBeGreaterThan(0);
	const ids = APOLOGETICS_AUDIO_MANIFEST.map((e) => e.unitId);
	expect(new Set(ids).size).toBe(ids.length);
	for (const entry of APOLOGETICS_AUDIO_MANIFEST) {
		expect(
			APOLOGETICS_UNITS.some((u) => u.id === entry.unitId),
			entry.unitId,
		).toBe(true);
		expect(entry.durationSec, entry.unitId).toBeGreaterThan(0);
		expect(entry.bytes, entry.unitId).toBeGreaterThan(0);
		expect(entry.chars, entry.unitId).toBeGreaterThan(0);
		expect(entry.words, entry.unitId).toBeGreaterThan(0);
		// Narration pace sanity: 80–220 words per minute.
		const wpm = entry.words / (entry.durationSec / 60);
		expect(wpm, entry.unitId).toBeGreaterThan(80);
		expect(wpm, entry.unitId).toBeLessThan(220);
	}
});

test("audio key whitelist: manifest units and two files only", () => {
	for (const entry of APOLOGETICS_AUDIO_MANIFEST) {
		for (const file of APOLOGETICS_AUDIO_FILES) {
			const parsed = parseApologeticsAudioKey(entry.unitId, file);
			expect(parsed?.key).toBe(`apologetics/${entry.unitId}/${file}`);
		}
		expect(
			parseApologeticsAudioKey(entry.unitId, "audio.mp3")?.contentType,
		).toBe("audio/mpeg");
		expect(
			parseApologeticsAudioKey(entry.unitId, "transcript.txt")
				?.contentType,
		).toContain("text/plain");
	}
	// A real unit without audio has no route.
	const noAudio = APOLOGETICS_UNITS.find(
		(u) => !apologeticsAudioFor(u.id),
	)!;
	expect(parseApologeticsAudioKey(noAudio.id, "audio.mp3")).toBeNull();
	// Traversal and unknown files never match.
	for (const [unit, file] of [
		["../secret", "audio.mp3"],
		[PILOT.unitId, "../audio.mp3"],
		[PILOT.unitId, "audio.mp3.bak"],
		[PILOT.unitId, "short.mp4"],
		["", "audio.mp3"],
		[PILOT.unitId.toUpperCase(), "audio.mp3"],
	] as const) {
		expect(parseApologeticsAudioKey(unit, file)).toBeNull();
	}
	expect(apologeticsAudioFileUrl(PILOT.unitId, "audio.mp3")).toBe(
		`/api/apologetics-audio/${PILOT.unitId}/audio.mp3`,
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

test("narration script derives from unit content only", () => {
	for (const entry of APOLOGETICS_AUDIO_MANIFEST) {
		const unit = APOLOGETICS_UNITS.find((u) => u.id === entry.unitId)!;
		const script = buildNarrationScript(unit);
		// Measured manifest size matches the current derivation, so
		// content edits without re-synthesis fail loudly.
		expect(script.length, entry.unitId).toBe(entry.chars);
		expect(script.split(/\s+/).filter(Boolean).length).toBe(entry.words);
		// No markers, digits, or markdown survive into speech.
		expect(script).not.toMatch(/\[[^\]]*\]|\*\*|`|§/);
		expect(script).not.toMatch(/\b[A-J]\d+-\d+\b|\bC\d{2}\b/);
		expect(script).not.toMatch(/\d/);
		// Title/question/summary lead; every section title appears.
		expect(script.startsWith(speakable(unit.title))).toBe(true);
		for (const section of unit.sections) {
			expect(script).toContain(speakable(section.title));
		}
	}
});

test("audio route and token are apologetics-host only", async ({
	request,
}) => {
	expect(isApologeticsServingHost("apologetics.paulpan.net")).toBe(true);
	expect(isApologeticsServingHost("apologetics.panpaul.com")).toBe(true);
	expect(isApologeticsServingHost("study.paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("paulpan.net")).toBe(false);

	const audioPath = apologeticsAudioFileUrl(PILOT.unitId, "audio.mp3");
	const tokenPath = `/api/media-token?scope=${encodeURIComponent(
		`apologetics:${PILOT.unitId}`,
	)}`;
	for (const host of ["paulpan.net", "study.paulpan.net", "etch.paulpan.net"]) {
		const audio = await request.get(`${ORIGIN}${audioPath}`, {
			headers: { host },
		});
		expect(audio.status(), `${host} audio`).toBe(404);
		const token = await request.get(`${ORIGIN}${tokenPath}`, {
			headers: { host },
		});
		expect(token.status(), `${host} token`).toBe(404);
	}
	// On an apologetics host the route exists but fails closed
	// without a signed token (403, before any R2 access).
	const noToken = await request.get(`${ORIGIN}${audioPath}`, {
		headers: { host: "apologetics.paulpan.net" },
	});
	expect(noToken.status()).toBe(403);
	// Unknown unit on the right host is a whitelist 404, token or not.
	const unknown = await request.get(
		`${ORIGIN}/api/apologetics-audio/not-a-unit/audio.mp3`,
		{ headers: { host: "apologetics.paulpan.net" } },
	);
	expect(unknown.status()).toBe(404);
	// Token issuance for a manifest unit is reachable signed-out on
	// an apologetics host: 200 when a signing secret is configured,
	// 503 fail-closed in this secret-less local production build
	// (same as lecture tokens). A unit without audio gets no token.
	const token = await request.get(`${ORIGIN}${tokenPath}`, {
		headers: { host: "apologetics.panpaul.com" },
	});
	expect([200, 503]).toContain(token.status());
	if (token.status() === 200) {
		const body = (await token.json()) as { exp: number; sig: string };
		expect(body.sig.length).toBeGreaterThan(10);
	}
	const noAudio = APOLOGETICS_UNITS.find(
		(u) => !apologeticsAudioFor(u.id),
	)!;
	const badToken = await request.get(
		`${ORIGIN}/api/media-token?scope=${encodeURIComponent(
			`apologetics:${noAudio.id}`,
		)}`,
		{ headers: { host: "apologetics.panpaul.com" } },
	);
	expect(badToken.status()).toBe(404);
});

test("player renders only for manifest units, no download affordance", async ({
	page,
}) => {
	const src = readFileSync(
		"src/components/Apologetics/AudioPlayer.tsx",
		"utf8",
	);
	expect(src).toContain('controlsList="nodownload"');
	expect(src).toContain("/api/media-token?scope=");
	expect(src).toContain("transcript.txt");

	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`/apologetics/${PILOT.unitId}`);
	const player = page.locator("audio.apologetics-audio");
	await expect(player).toHaveCount(1);
	await expect(page.getByRole("link", { name: "Transcript" })).toBeVisible();
	// Clipping: no document overflow, player inside the viewport.
	const overflow = await page.evaluate(() => {
		const audio = document.querySelector("audio.apologetics-audio");
		const rect = audio?.getBoundingClientRect();
		return {
			doc: document.documentElement.scrollWidth - window.innerWidth,
			playerRight: rect ? rect.right - window.innerWidth : 999,
			playerLeft: rect ? -rect.left : 999,
		};
	});
	expect(overflow.doc).toBeLessThanOrEqual(1);
	expect(overflow.playerRight).toBeLessThanOrEqual(1);
	expect(overflow.playerLeft).toBeLessThanOrEqual(1);

	const noAudio = APOLOGETICS_UNITS.find(
		(u) => !apologeticsAudioFor(u.id),
	)!;
	await page.goto(`/apologetics/${noAudio.id}`);
	await expect(page.locator("audio.apologetics-audio")).toHaveCount(0);
});
