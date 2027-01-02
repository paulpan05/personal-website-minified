import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
	DANGLING_ALLOWLIST,
	apologeticsLectureFileUrl,
	danglingLectureTextErrors,
	entryLandsNarration,
	lectureSourceFingerprint,
	numberToWords,
	parseApologeticsLectureKey,
	renderClaimReferences,
	speakable,
} from "../src/lib/apologetics/lecture";
import {
	APOLOGETICS_LECTURE_MANIFEST,
	APOLOGETICS_UNITS,
	apologeticsLectureFor,
} from "./apologetics-content";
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
			// Label/body audit (Jan 1 2027): a chapter label must
			// name its content. Full section titles ate the
			// 72-char cap and left headingless chapters like
			// "The strongest objections, answered + Where
			// traditions differ:…"; short section prefixes in
			// the generator keep the bullet heading visible.
			expect(chapter.title, entry.unitId).not.toMatch(/:\s*…$/);
			const colon = chapter.title.indexOf(": ");
			if (colon >= 0) {
				const content = chapter.title.slice(colon + 2).trim();
				// One contentful word is a real heading
				// ("Bible: God-breathed"); headingless
				// truncation is the failure class.
				expect(
					content.replace(/…$/, "").length,
					`${entry.unitId}: ${chapter.title}`,
				).toBeGreaterThanOrEqual(3);
			}
			expect(chapter.startSec).toBeGreaterThan(prev);
			expect(chapter.startSec).toBeLessThan(entry.durationSec);
			prev = chapter.startSec;
		}
	}
});

test("lecture manifest fingerprint matches current source text (no derivative drift)", () => {
	for (const unit of APOLOGETICS_UNITS) {
		const entry = apologeticsLectureFor(unit.id)!;
		expect(entry.sourceHash, unit.id).toBe(lectureSourceFingerprint(unit));
	}
	// Mutation control: one changed word must change the fingerprint.
	const unit = APOLOGETICS_UNITS[0];
	const mutated = { ...unit, summary: `${unit.summary} changed` };
	expect(lectureSourceFingerprint(mutated)).not.toBe(lectureSourceFingerprint(unit));
});

test("entry-lands narration speaks caution headings; manifest is new-format", () => {
	for (const unit of APOLOGETICS_UNITS) {
		const narration = entryLandsNarration(unit.entry!);
		const can = narration.indexOf("What you can say.");
		const cannot = narration.indexOf("What not to claim.");
		const lands = narration.indexOf("Where this lands.");
		expect(can, unit.id).toBe(0);
		expect(cannot, unit.id).toBeGreaterThan(can);
		expect(lands, unit.id).toBeGreaterThan(cannot);
		for (const claim of unit.entry!.shouldNotClaim) {
			expect(narration.indexOf(claim), unit.id).toBeGreaterThan(cannot);
			expect(narration.indexOf(claim), unit.id).toBeLessThan(lands);
		}
	}
	// Stale-manifest regression (Dec 29 2026): chapters must be
	// the new entry-first lectures, not the old 23-slide ones.
	for (const entry of APOLOGETICS_LECTURE_MANIFEST) {
		const titles = entry.chapters.map((c) => c.title);
		expect(titles, entry.unitId).toContain("What your friend might say");
		expect(titles, entry.unitId).toContain("Where this lands");
		// Argument diagram: every lecture carries its connections
		// table slide (connection / relation / alternative) and
		// objection compare chapters (slides inventory Dec 31).
		expect(
			titles.some((t) => t.startsWith("Connections and alternatives")),
			entry.unitId,
		).toBe(true);
		expect(
			titles.filter((t) => t.startsWith("Objection:")).length,
			entry.unitId,
		).toBeGreaterThanOrEqual(3);
		for (const chapter of entry.chapters) {
			expect(chapter.title, entry.unitId).not.toMatch(
				/AI-drafted|AI-generated|owner-reviewed/i,
			);
		}
	}
	// No claim-status label suffixes in chapter titles (label
	// system removed Dec 30, 2026): no badge text may ride along
	// in the manifest.
	for (const entry of APOLOGETICS_LECTURE_MANIFEST) {
		for (const chapter of entry.chapters) {
			expect(chapter.title, entry.unitId).not.toMatch(
				/[\u00b7\u2014\u2013-]\s*(broadly agreed|majority view|disputed|framing|settled|contested|majority)\s*$/i,
			);
			expect(chapter.title, entry.unitId).not.toMatch(
				/\b(broadly agreed|majority view)\b/i,
			);
		}
	}
});

test("lecture generator: no disclaimer, positive case first, spoken connections/bibliography", () => {
	// The generator is a script, not an importable module; pin
	// its audit-fix contract in source (generated-output counts
	// are verified by running it for all units). No AI-drafted
	// disclaimer anywhere (owner correction Dec 31, 2026),
	// biblical case
	// and evidence before objections, no universal boilerplate
	// roadmap, connections as complete sentences, bibliography
	// metadata kept on the slide instead of spoken.
	const src = readFileSync(
		"scripts/apologetics-lecture-scripts.mjs",
		"utf8",
	);
	expect(src).not.toMatch(/AI-drafted|AI-generated/i);
	expect(src).not.toContain("LECTURE_DISCLOSURE");
	expect(src).not.toContain("owner-reviewed");
	expect(src).not.toContain("Here is the short version first");
	const order = src.slice(src.indexOf("LECTURE_SECTION_ORDER"));
	expect(order.indexOf("'biblical-case'")).toBeLessThan(
		order.indexOf("'objection'"),
	);
	expect(order.indexOf("'evidence'")).toBeLessThan(
		order.indexOf("'objection'"),
	);
	// Entry opening is positive case first: short-answer slides
	// before the friend slide (chapter order follows slide
	// order). The order is fingerprint-covered via
	// LECTURE_GENERATOR_ORDER_TOKEN, so stale renders fail the
	// fingerprint gate above until regenerated.
	expect(src.indexOf("id: `entry-answer-")).toBeGreaterThanOrEqual(0);
	expect(src.indexOf("id: `entry-answer-")).toBeLessThan(
		src.indexOf("id: 'entry-friend'"),
	);
	expect(src).toContain("One connection starts with this claim:");
	expect(src).toContain("spokenBibliography");
	expect(src).not.toContain("asSentence(`${clean(c.from)} to");
});

test("lecture key whitelist: manifest units and lecture files only", () => {
	for (const entry of APOLOGETICS_LECTURE_MANIFEST) {
		for (const file of [
			"lecture.mp4",
			"lecture.vtt",
			"lecture-transcript.md",
		] as const) {
			const parsed = parseApologeticsLectureKey(entry.unitId, file);
			expect(parsed?.key).toBe(`apologetics-v3/${entry.unitId}/${file}`);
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
	expect(speakable("claim (C01) and A1-01 [contested]")).toBe(
		"claim and that claim",
	);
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

test("claim references render grammatically, never dangle", () => {
	// Known-bad fixture (owner-caught Dec 27, 2026): blind id
	// deletion produced "…the burden-reversal step is governed
	// by." in transcript, captions, and audio. The gate must
	// fail on that sentence and pass on the fixed rendering.
	const broken =
		"Normative grounding comes from Colossians and Beilby, not from the trade book, and the burden-reversal step is governed by.";
	expect(danglingLectureTextErrors(broken).length).toBeGreaterThan(0);
	const fixed = speakable(
		"Normative grounding comes from Colossians and Beilby, not from the trade book, and the burden-reversal step is governed by J4-06.",
	);
	expect(fixed).toContain("is governed by that claim.");
	expect(danglingLectureTextErrors(fixed)).toEqual([]);
	// Subject, plural subject, possessive, copula complement,
	// verb object, Track-ref, range/list, suffix forms.
	expect(renderClaimReferences("A6-05 grades the same boundary.")).toBe(
		"That claim grades the same boundary.",
	);
	expect(
		renderClaimReferences("J4-06, J4-07 and J4-10 are the answer."),
	).toBe("Those claims are the answer.");
	expect(renderClaimReferences("C4-05's ban applies.")).toBe(
		"That claim's ban applies.",
	);
	expect(renderClaimReferences("that split is F3-05.")).toBe(
		"that split is that claim.",
	);
	expect(renderClaimReferences("a pathway would move F3-06; nothing moves.")).toBe(
		"a pathway would move that claim; nothing moves.",
	);
	expect(renderClaimReferences("Track A5-03 on burdens presupposes it.")).toBe(
		"That claim on burdens presupposes it.",
	);
	expect(renderClaimReferences("no false balance on F3-01 to F3-04.")).toBe(
		"no false balance on those claims.",
	);
	expect(renderClaimReferences("paired with H6-05b and never used.")).toBe(
		"paired with that claim and never used.",
	);
	expect(renderClaimReferences("governed by (J4-06).")).toBe(
		"governed by that claim.",
	);
	// Harmless deletions render exactly as before the fix, so
	// unaffected lectures keep byte-identical narration:
	// parenthetical apparatus, attributive modifier, appositive,
	// claims-noun, copula + status adjective.
	expect(renderClaimReferences("defence (A5-02, A5-03), Christians included.")).toBe(
		"defence, Christians included.",
	);
	expect(renderClaimReferences("the J2-03 recognition test decides.")).toBe(
		"the  recognition test decides.",
	);
	expect(renderClaimReferences("the contested claim I7-03.")).toBe(
		"the contested claim .",
	);
	expect(renderClaimReferences("in Track E3 claims E3-07 to E3-10, with care.")).toBe(
		"in Track E3 claims , with care.",
	);
	expect(renderClaimReferences("what 'good' implies is F2-10 contested.")).toBe(
		"what 'good' implies is  contested.",
	);
});

test("no dangling constructions in any unit's lecture text", () => {
	// Every field the lecture generator narrates or displays,
	// through speakable() (the generator's narration root; its
	// own gate additionally scans generated slides). Also pins
	// the allowlist: every fragment must still occur, so it
	// cannot rot into a blanket exemption.
	const corpus: string[] = [];
	for (const unit of APOLOGETICS_UNITS) {
		const fields = [
			unit.title,
			unit.question,
			unit.summary,
			unit.entry!.invitation,
			unit.entry!.whyItMatters,
			unit.entry!.friendSays,
			unit.entry!.shortAnswer,
			...unit.entry!.canSay,
			...unit.entry!.shouldNotClaim,
			unit.entry!.sixtySeconds,
			unit.entry!.whereThisLands,
			...unit.sections.flatMap((section) => [
				section.title,
				...section.bullets.flatMap((bullet) => [
					bullet.heading ?? "",
					bullet.text,
				]),
			]),
			...(unit.connections ?? []).flatMap((c) => [
				c.from,
				c.to,
				c.relation,
				c.alternative,
			]),
			...(unit.objections ?? []).flatMap((o) => [
				o.setting,
				o.says,
				o.response,
			]),
			...unit.sources.flatMap((source) => [source.title, source.note]),
		];
		for (const field of fields) {
			if (!field) continue;
			const spoken = speakable(field);
			// Folio spelling ("19A" -> "nineteen a") happens in the
			// generator's digit pass, after speakable(); mirror it
			// here so allowlist fragments from narration occur.
			const folioSpelled = spoken
				.replace(
					/\b(\d+)([A-Za-z])\s*[–-]\s*(\d+)([A-Za-z])\b/g,
					(_m, a: string, la: string, b: string, lb: string) =>
						`${numberToWords(+a)} ${la.toLowerCase()} to ${numberToWords(+b)} ${lb.toLowerCase()}`,
				)
				.replace(
					/\b(\d+)([A-Za-z])\b/g,
					(_m, n: string, letter: string) =>
						`${numberToWords(+n)} ${letter.toLowerCase()}`,
				);
			corpus.push(field, spoken, `${spoken}.`, folioSpelled);
			expect(
				danglingLectureTextErrors(spoken),
				`${unit.id}: ${field.slice(0, 120)}`,
			).toEqual([]);
			// No claim code survives into narration.
			expect(spoken, unit.id).not.toMatch(/\b[A-J]\d+-\d+[a-z]?\b/);
		}
	}
	const joined = corpus.join("\n");
	for (const { fragment } of DANGLING_ALLOWLIST) {
		expect(joined, `allowlist fragment: ${fragment}`).toContain(fragment);
	}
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
	const src =
		readFileSync("src/components/Apologetics/LecturePlayer.tsx", "utf8") +
		readFileSync("src/components/shared/LecturePlayer.tsx", "utf8");
	expect(src).toContain("lecture.mp4");
	expect(src).toContain("lecture.vtt");
	expect(src).toContain("lecture-transcript.md");
	expect(src).toContain("disablePictureInPicture");
	expect(src).not.toContain("audio.mp3");
	expect(src).not.toContain("Audio only");

	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`/apologetics/${PILOT.unitId}`);
	const video = page.locator("video.lecture-player-video");
	await expect(video).toHaveCount(1);
	await expect(page.locator("audio")).toHaveCount(0);
	await expect(page.getByRole("button", { name: "Audio only" })).toHaveCount(
		0,
	);
	await expect(page.getByRole("link", { name: "Transcript" })).toBeVisible();
	// Clipping: no document overflow, video inside the viewport.
	const overflow = await page.evaluate(() => {
		const el = document.querySelector("video.lecture-player-video");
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

test("lecture player timing: duration, speed, chapter seek, resume, progress", async ({
	page,
}) => {
	// Mirror of the Study lecture player's timing form (owner
	// Dec 31, 2026): exact duration, speed control, chapter
	// seek writing ?chapter=, resume offer from saved progress,
	// and progress/watched state.
	const src =
		readFileSync("src/components/Apologetics/LecturePlayer.tsx", "utf8") +
		readFileSync("src/components/shared/LecturePlayer.tsx", "utf8");
	expect(src).toContain("lecture-progress");
	expect(src).toContain("Resume at");
	expect(src).toContain("playbackRate");
	expect(src).toContain("chapter");
	expect(src).not.toMatch(/AI-drafted|AI-generated/i);

	await page.setViewportSize({ width: 390, height: 844 });
	// Seed saved progress (120s, 1.5x) before load.
	await page.addInitScript((unitId) => {
		window.localStorage.setItem(
			`study-draft:lecture-progress:apologetics:${unitId}:`,
			JSON.stringify({
				payload: { positionSec: 120, completed: false, speed: 1.5 },
				updatedAt: new Date().toISOString(),
			}),
		);
	}, PILOT.unitId);
	await page.goto(`/apologetics/${PILOT.unitId}`);
	// Exact duration (m:ss), not "About N minutes".
	const mins = Math.floor(PILOT.durationSec / 60);
	const secs = String(PILOT.durationSec % 60).padStart(2, "0");
	await expect(
		page.getByText(`${mins}:${secs}`, { exact: false }).first(),
	).toBeVisible();
	await expect(page.getByText(/About \d+ minutes/)).toHaveCount(0);
	// Speed control restored to saved 1.5x.
	const speed = page.getByLabel(/Speed/);
	await expect(speed).toBeVisible();
	await expect(speed).toHaveValue("1.5");
	// Resume offer + progress line from saved position.
	await expect(
		page.getByRole("button", { name: /Resume at 2:00/ }),
	).toBeVisible();
	await expect(page.getByText(/Progress 2:00 \//)).toBeVisible();
	await expect(page.getByText(/AI-drafted|AI-generated/i)).toHaveCount(0);
	// Chapter seek writes ?chapter= for share/refresh restore.
	// Chapters are the visible Study grid, never collapsed.
	await expect(page.getByText("Jump to a part")).toHaveCount(0);
	const chapter = PILOT.chapters[2];
	await page
		.getByRole("button", { name: new RegExp(chapter.title.slice(0, 24)) })
		.first()
		.click();
	await expect
		.poll(() => new URL(page.url()).searchParams.get("chapter"))
		.toBe(String(Math.floor(chapter.startSec)));
});
