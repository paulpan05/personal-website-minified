import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";
import {
	ART_CONTENT_PIN,
	ART_UNIT_INDEX,
	artCounts,
	artSectionCounts,
	loadAllArtUnits,
} from "../src/lib/art/content";
import { ART_PATHS, ART_SECTIONS } from "../src/lib/art/sections";
import { loadArtSources } from "../src/lib/art/sources";
import {
	ART_IMAGE_LICENSE_ALLOWLIST,
	validateArtImageRecord,
	type ArtImageRecord,
} from "../src/lib/art/images";
import {
	artImagesForUnit,
	loadArtImageRecords,
	parseArtImageKey,
} from "../src/lib/art/image-data";
import {
	ART_LECTURE_MANIFEST,
	artLectureSourceFingerprint,
	parseArtLectureKey,
} from "../src/lib/art/lecture";
import {
	ART_DISCLOSURE_PATTERN,
	disclosureHits,
	unitCitationErrors,
} from "../src/lib/art/validate";
import { loadArtRubrics } from "../src/lib/art/rubrics";
import { quizCueErrors } from "../src/lib/study/quiz-cue-logic";
import { classifyDiagram } from "../src/lib/art/diagram-spec";
import { buildDiagram, textWidth } from "../src/lib/art/diagram-draw";
import { artFigureCounts, matchArtImages } from "../src/lib/art/figure-counts";
import {
	artHomeHref,
	artHostForMainHost,
	isArtHost,
	isArtServingHost,
	isAuthServingHost,
	mainSiteForHost,
	surfaceForHost,
} from "../src/lib/study/hosts";
import { publicSurfacesForHost } from "../src/lib/surfaces";
import { googleCredentialsForHost } from "../src/lib/study/google-credentials";
import {
	ASSESSMENT_SECTIONS,
	isAssessmentSection,
	NAV_ENTRIES,
} from "../src/lib/study/sections";
import { rubricForPrompt, sectionHasRubrics } from "../src/lib/study/rubric-registry";

// Art surface gates (Dec 31, 2026): derived counts, citation XOR,
// quiz cueing, disclosure absence, image-rights absence, alt text,
// host guards, noindex. Rights and disclosure gates are
// mutation-proven with known-bad fixtures below.

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const ART_HOSTS = ["art.paulpan.net", "art.panpaul.com"];

test("counts are derived and index reconciles with full data", async () => {
	const counts = artCounts();
	expect(counts.sections).toBe(ART_SECTIONS.length);
	expect(counts.units).toBe(ART_UNIT_INDEX.length);
	expect(counts.units).toBeGreaterThanOrEqual(100);
	expect(counts.units).toBeLessThanOrEqual(300);
	// Section counts sum to the whole; paths reference real sections.
	let sectionUnits = 0;
	for (const section of ART_SECTIONS) {
		sectionUnits += artSectionCounts(section.number).units;
	}
	expect(sectionUnits).toBe(counts.units);
	for (const path of ART_PATHS) {
		for (const n of path.sections) {
			expect(ART_SECTIONS.some((s) => s.number === n), path.id).toBe(true);
		}
	}
	expect(ART_PATHS.length).toBe(4);
	// Index rows match full units (ids, section, hours, counts).
	const units = await loadAllArtUnits();
	expect(units.length).toBe(counts.units);
	const byId = new Map(units.map((u) => [u.id, u]));
	for (const meta of ART_UNIT_INDEX) {
		const unit = byId.get(meta.id);
		expect(unit, meta.id).toBeTruthy();
		expect(unit!.section).toBe(meta.section);
		expect(unit!.hours).toBe(meta.hours);
		expect(unit!.accelerated).toBe(meta.accelerated);
		expect(unit!.cards.length).toBe(meta.cardCount);
		expect(unit!.quiz.length).toBe(meta.quizCount);
		expect(unit!.visuals.length).toBe(meta.visualCount);
		// Prerequisites resolve to a unit or a whole section.
		for (const prereq of meta.prerequisites) {
			const ok =
				byId.has(prereq) ||
				/^section-\d+$/.test(prereq);
			expect(ok, `${meta.id} prerequisite ${prereq}`).toBe(true);
		}
	}
	// Externalized content pin agrees with derived counts.
	expect(ART_CONTENT_PIN.counts).toEqual({
		sections: counts.sections,
		units: counts.units,
		cards: counts.cards,
		quiz: counts.quiz,
	});
	// Rubric scoring data covers every unit exactly once.
	const ART_RUBRICS = await loadArtRubrics();
	expect(ART_RUBRICS.length).toBe(counts.units);
	for (const rubric of ART_RUBRICS) {
		expect(byId.has(rubric.promptId), rubric.promptId).toBe(true);
		expect(
			rubric.criteria.reduce((a, c) => a + c.points, 0),
		).toBe(rubric.totalPoints);
	}
});

test("citation XOR: every bullet/card/quiz item cites or synthesizes", async () => {
	const ART_SOURCES = await loadArtSources();
	const sourceById = new Map(ART_SOURCES.map((s) => [s.id, s]));
	const sourceIds = new Set(ART_SOURCES.map((s) => s.id));
	expect(sourceIds.size).toBe(ART_SOURCES.length);
	const units = await loadAllArtUnits();
	const errors = units.flatMap((u) => unitCitationErrors(u, sourceIds));
	expect(errors).toEqual([]);
	// Every registered source is cited somewhere (no dead pool rows
	// silently inflating the registry), and kinds stay vetted.
	const cited = new Set<string>();
	for (const unit of units) {
		const items = [
			...unit.study.flatMap((s) => s.bullets),
			...unit.cards,
			...unit.quiz,
		];
		for (const item of items) {
			for (const ref of item.sourceRefs ?? []) cited.add(ref.source);
		}
	}
	for (const source of ART_SOURCES) {
		expect(cited.has(source.id), `uncited source ${source.id}`).toBe(true);
		expect(
			["textbook", "peer-reviewed", "primary", "official", "museum"],
			source.id,
		).toContain(source.kind);
		expect(sourceById.get(source.id)).toBe(source);
	}
	// Mutation: an item with both, and one with neither, must fail.
	const bad = {
		...units[0],
		cards: [
			{ front: "x", back: "y", sourceRefs: [{ source: [...sourceIds][0], locator: "ch. 1" }], synthesis: "both" },
			{ front: "x", back: "y" },
			{ front: "x", back: "y", sourceRefs: [{ source: "no-such-source", locator: "" }] },
		],
	};
	expect(unitCitationErrors(bad, sourceIds).length).toBeGreaterThanOrEqual(3);
});

test("quiz cueing stays at chance across the whole bank", async () => {
	const units = await loadAllArtUnits();
	const quiz = units.flatMap((u) =>
		u.quiz.map((q, i) => ({
			id: `${u.id}:${i}`,
			unitId: u.id,
			question: q.question,
			options: q.options,
			correct: q.answerIndex,
			explanation: q.explanation,
		})),
	);
	expect(quiz.length).toBe(artCounts().quiz);
	expect(quizCueErrors("art", quiz)).toEqual([]);
	// Answer positions are roughly uniform (no position cue).
	const positions = [0, 0, 0, 0];
	for (const q of quiz) positions[q.correct] += 1;
	for (const count of positions) {
		expect(count / quiz.length).toBeGreaterThan(0.15);
		expect(count / quiz.length).toBeLessThan(0.35);
	}
});

test("no disclosure wording in Art data, UI, or docs (mutation-proven)", async () => {
	// Mutation: the gate pattern must catch known-bad phrasing…
	for (const bad of [
		"AI-drafted, not yet owner-reviewed.",
		"awaiting owner review",
		"needs review before publication",
		"needs-review",
		"review pending",
		"unreviewed draft",
		"AI-generated content",
		"not human-reviewed",
	]) {
		expect(bad).toMatch(ART_DISCLOSURE_PATTERN);
		expect(disclosureHits(bad).length).toBeGreaterThan(0);
	}
	// …and must not flag image credit lines or license names.
	for (const good of [
		"Katsushika Hokusai. Under the Wave off Kanagawa, 1830/33. The Art Institute of Chicago. CC0.",
		"Claude Monet. Water Lilies, 1906. The Art Institute of Chicago. CC0.",
		"Licensed under CC BY 4.0; attribution required.",
		"Public Domain Mark; no known copyright restrictions.",
	]) {
		expect(good).not.toMatch(ART_DISCLOSURE_PATTERN);
	}
	const { readdirSync, readFileSync, statSync } = await import("node:fs");
	const { join } = await import("node:path");
	const roots = [
		"src/lib/art",
		"src/components/Art",
		"src/app/art",
		"docs/art.md",
	];
	const files: string[] = [];
	const walk = (p: string) => {
		if (statSync(p).isDirectory()) {
			for (const e of readdirSync(p)) walk(join(p, e));
		} else if (/\.(ts|tsx|md)$/.test(p)) files.push(p);
	};
	for (const r of roots) walk(r);
	// validate.ts defines the pattern itself; it is the gate, not copy.
	const scanned = files.filter((f) => !f.endsWith("src/lib/art/validate.ts"));
	expect(scanned.length).toBeGreaterThan(10);
	for (const f of scanned) {
		expect(readFileSync(f, "utf8"), f).not.toMatch(ART_DISCLOSURE_PATTERN);
	}
	// Rendered unit strings carry none either.
	const units = await loadAllArtUnits();
	for (const unit of units) {
		expect(JSON.stringify(unit), unit.id).not.toMatch(ART_DISCLOSURE_PATTERN);
	}
});

test("image rights absence gate (mutation-proven)", async () => {
	// Wave A + B+C records: 118 rights-cleared, all validate.
	const ART_IMAGE_RECORDS = await loadArtImageRecords();
	expect(ART_IMAGE_RECORDS.length).toBe(118);
	expect(new Set(ART_IMAGE_RECORDS.map((r) => r.id)).size).toBe(118);
	expect(new Set(ART_IMAGE_RECORDS.flatMap((r) => r.unitIds)).size)
		.toBe(105);
	for (const record of ART_IMAGE_RECORDS) {
		expect(validateArtImageRecord(record), record.id).toEqual([]);
		expect(ART_IMAGE_LICENSE_ALLOWLIST).toContain(record.rights.license);
		// Route whitelist: only registered id + derivative kind.
		expect((await parseArtImageKey(record.id, "display"))?.key).toBe(
			`art/images/${record.id}/display.jpg`,
		);
		expect((await parseArtImageKey(record.id, "display"))?.contentType).toBe(
			"image/jpeg",
		);
		// Thumb/zoom derivatives are WebP and must serve as such.
		for (const kind of ["thumb", "zoom"] as const) {
			expect((await parseArtImageKey(record.id, kind))?.key, record.id).toBe(
				`art/images/${record.id}/${kind}.webp`,
			);
			expect((await parseArtImageKey(record.id, kind))?.contentType).toBe(
				"image/webp",
			);
		}
		expect(await parseArtImageKey(record.id, "original")).toBeNull();
	}
	expect(await parseArtImageKey("no-such-image", "display")).toBeNull();

	// Mutations: each known-bad record must fail validation.
	const base = ART_IMAGE_RECORDS[0];
	const mutate = (fn: (r: ArtImageRecord) => void): ArtImageRecord => {
		const copy = structuredClone(base);
		fn(copy);
		return copy;
	};
	const badRecords: [string, ArtImageRecord][] = [
		["NC license", mutate((r) => { r.rights.license = "CC BY-NC"; })],
		["ND license", mutate((r) => { r.rights.license = "CC BY-ND"; })],
		["BY-SA license", mutate((r) => { r.rights.license = "CC BY-SA"; })],
		["in-copyright", mutate((r) => { r.rights.license = "InC"; })],
		["missing flag evidence", mutate((r) => {
			r.rights.rightsFlagEvidence = { field: "", value: undefined };
		})],
		["negative flag", mutate((r) => {
			r.rights.rightsFlagEvidence = { field: "is_public_domain", value: false };
		})],
		["access restricted", mutate((r) => {
			r.rights.rightsFlagEvidence = {
				field: "rights_advisory",
				value: "No known restrictions on publication.",
				access_restricted: true,
			};
		})],
		["no attribution", mutate((r) => { r.rights.attributionLine = " "; })],
		["no alt", mutate((r) => { r.text.altText = ""; })],
		["alt repeats caption", mutate((r) => { r.text.altText = r.text.caption; })],
		["no long description", mutate((r) => { r.text.longDescription = "Short."; })],
		["quiz answer leak", mutate((r) => {
			r.role = "quiz";
			r.text.answerLeak = true;
		})],
		["flagged screen, no resolution", mutate((r) => {
			r.screens.sacred = { status: "flag", note: "ceremonial object" };
		})],
		["describe-and-link hosting derivatives", mutate((r) => {
			r.screens.indigenous = {
				status: "flag",
				note: "community-restricted",
				resolution: "describe-and-link",
			};
		})],
		["derivative outside prefix", mutate((r) => {
			r.file.derivatives = [{ kind: "display", r2Key: "art/images/other/display.jpg" }];
		})],
	];
	for (const [name, record] of badRecords) {
		expect(validateArtImageRecord(record).length, name).toBeGreaterThan(0);
	}
	// Every visual carries alt + caption drafts; image visuals name
	// their rights basis or describe-and-link status in the spec.
	return loadAllArtUnits().then((units) => {
		for (const unit of units) {
			for (const visual of unit.visuals) {
				expect(visual.altDraft.trim().length, unit.id).toBeGreaterThan(0);
				expect(visual.captionDraft.trim().length, unit.id).toBeGreaterThan(0);
			}
		}
	});
});

test("lecture manifest whitelist and fingerprint", async () => {
	// All 184 units lectured, both tiers for every entry; the
	// manifest covers the whole curriculum exactly once.
	expect(ART_LECTURE_MANIFEST.length).toBe(184);
	expect(new Set(ART_LECTURE_MANIFEST.map((e) => e.unitId)).size)
		.toBe(184);
	expect(ART_LECTURE_MANIFEST.length).toBe(ART_UNIT_INDEX.length);
	for (const entry of ART_LECTURE_MANIFEST) {
		expect(entry.tiers.short, entry.unitId).toBeTruthy();
		expect(entry.tiers.deep, entry.unitId).toBeTruthy();
	}
	const units = await loadAllArtUnits();
	const byId = new Map(units.map((u) => [u.id, u]));
	const imageRecords = await loadArtImageRecords();
	const imagesByUnit = new Map<string, typeof imageRecords>();
	for (const record of imageRecords) {
		for (const unitId of record.unitIds) {
			imagesByUnit.set(unitId, [...(imagesByUnit.get(unitId) ?? []), record]);
		}
	}
	for (const entry of ART_LECTURE_MANIFEST) {
		const unit = byId.get(entry.unitId);
		expect(unit, entry.unitId).toBeTruthy();
		expect(entry.sectionSlug, entry.unitId).toBe(
			ART_SECTIONS.find((sec) => sec.number === unit!.section)?.slug,
		);
		// Fingerprint recomputed from current content must match:
		// derivative drift fails here, not in the player.
		expect(
			artLectureSourceFingerprint(unit!, imagesByUnit.get(unit!.id) ?? []),
			entry.unitId,
		).toBe(entry.sourceHash);
		for (const tier of ["short", "deep"] as const) {
			const parsed = parseArtLectureKey(
				entry.sectionSlug,
				entry.unitId,
				`${tier}.mp4`,
			);
			if (entry.tiers[tier]) expect(parsed).not.toBeNull();
			else expect(parsed).toBeNull();
		}
	}
	// Unknown unit / file / section never parse.
	expect(parseArtLectureKey("seeing-visual-language", "nope", "short.mp4"))
		.toBeNull();
	expect(parseArtLectureKey("seeing-visual-language", units[0].id, "audio.mp3"))
		.toBeNull();
	// Fingerprint is content-sensitive (mutation).
	const unit = units[0];
	const mutated = { ...unit, entry: `${unit.entry} Changed.` };
	const unitImages = await artImagesForUnit(unit.id);
	expect(artLectureSourceFingerprint(mutated, unitImages)).not.toBe(
		artLectureSourceFingerprint(unit, unitImages),
	);
});

test("label/body/lecture agreement gate (mutation-proven)", () => {
	// Full-corpus TF-IDF gate over committed repo data; hard flags
	// fail, warnings are reported by the script only. The self-test
	// proves the known-bad swapped/retitled fixture fails hard while
	// the good fixture passes.
	test.setTimeout(180_000);
	const selfTest = execFileSync(
		"python3",
		["scripts/art-label-agreement-gate.py", "--self-test"],
		{ encoding: "utf8" },
	);
	expect(selfTest).toContain("fixture good: 4 units, hard=0");
	expect(selfTest).toContain("fixture known-bad: 4 units, hard=16");
	expect(selfTest).toContain("SELF-TEST PASS");
	const out = execFileSync(
		"python3",
		["scripts/art-label-agreement-gate.py"],
		{ encoding: "utf8" },
	);
	expect(out).toContain("units=184 sections=13 hard_flags=0");
});

test("art hosts, pairing, surfaces registry, assessment key, auth inert", () => {
	expect(artHostForMainHost("paulpan.net")).toBe("art.paulpan.net");
	expect(artHostForMainHost("panpaul.com")).toBe("art.panpaul.com");
	expect(artHostForMainHost("example.com")).toBeNull();
	for (const host of ART_HOSTS) {
		expect(isArtHost(host)).toBe(true);
		expect(isArtServingHost(host)).toBe(true);
		expect(isAuthServingHost(host)).toBe(true);
		expect(surfaceForHost(host)).toBe("art");
		expect(artHomeHref(host)).toBe("/");
	}
	expect(isArtServingHost("paulpan.net")).toBe(false);
	expect(isArtServingHost("study.paulpan.net")).toBe(false);
	expect(isArtServingHost("localhost:3100")).toBe(true);
	expect(artHomeHref("localhost:3100")).toBe("/art");
	expect(mainSiteForHost("paulpan.net").artHref).toBe(
		"https://art.paulpan.net",
	);
	expect(mainSiteForHost("panpaul.com").artHref).toBe(
		"https://art.panpaul.com",
	);
	expect(mainSiteForHost("art.panpaul.com").domain).toBe("panpaul.com");
	// Sites Hub registry: Art listed, paired to the serving domain.
	for (const [host, href] of [
		["paulpan.net", "https://art.paulpan.net"],
		["panpaul.com", "https://art.panpaul.com"],
	] as const) {
		const surfaces = publicSurfacesForHost(host);
		expect(surfaces.find((s) => s.label === "Art")?.href).toBe(href);
	}
	// Assessment key exists, absent from Study nav.
	expect(isAssessmentSection("art")).toBe(true);
	expect(ASSESSMENT_SECTIONS).toContain("art");
	expect(NAV_ENTRIES.some((e) => e.id === "art")).toBe(false);
	expect(sectionHasRubrics("art")).toBe(true);
	expect(rubricForPrompt("art", ART_UNIT_INDEX[0].id)).toBeTruthy();
	// ART_GOOGLE_* inert until both set; other surfaces' pairs never
	// enable Art, and Art's pair never enables another surface.
	expect(googleCredentialsForHost("art.paulpan.net", {})).toBeNull();
	expect(
		googleCredentialsForHost("art.paulpan.net", {
			GOOGLE_CLIENT_ID: "study-id",
			GOOGLE_CLIENT_SECRET: "study-secret",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("art.panpaul.com", {
			ART_GOOGLE_CLIENT_ID: "art-id",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("art.panpaul.com", {
			ART_GOOGLE_CLIENT_ID: "art-id",
			ART_GOOGLE_CLIENT_SECRET: "art-secret",
		}),
	).toEqual({ clientId: "art-id", clientSecret: "art-secret" });
	expect(
		googleCredentialsForHost("study.paulpan.net", {
			ART_GOOGLE_CLIENT_ID: "art-id",
			ART_GOOGLE_CLIENT_SECRET: "art-secret",
		}),
	).toBeNull();
});

test("host guards both ways, noindex, sitemap/robots, manifest", async ({
	request,
}) => {
	const unitPath = "/art/seeing-visual-language/slow-looking";
	for (const host of ART_HOSTS) {
		const home = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(home.status(), host).toBe(200);
		const homeHtml = await home.text();
		expect(homeHtml).toContain("Four paths");
		expect(homeHtml).toContain('name="robots" content="noindex');
		// Art hosts 404 other apps' paths and the Sites Hub.
		for (const path of [
			"/system-design",
			"/recipes",
			"/apologetics/some-unit",
			"/sites",
			"/art",
		]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
		const unit = await request.get(`${ORIGIN}${unitPath}`, {
			headers: { host },
		});
		expect(unit.status(), `${host}${unitPath}`).toBe(200);
		const unitHtml = await unit.text();
		expect(unitHtml).toContain("Slow Looking");
		expect(unitHtml).toContain('name="robots" content="noindex');
		expect(unitHtml).toContain("/manifest-art.json");
		// State API: art key served (401 signed out / 503 no DB),
		// other surfaces' keys 404.
		const state = await request.get(`${ORIGIN}/api/state?section=art`, {
			headers: { host },
		});
		expect([401, 503], `${host} state art`).toContain(state.status());
		const otherState = await request.get(
			`${ORIGIN}/api/state?section=apologetics`,
			{ headers: { host } },
		);
		expect(otherState.status(), `${host} state apologetics`).toBe(404);
		// Sitemap empty, robots allow+noindex pair (no sitemap line).
		const sitemap = await (
			await request.get(`${ORIGIN}/sitemap.xml`, { headers: { host } })
		).text();
		expect(sitemap, `${host} sitemap`).not.toContain("<loc>");
		const robots = await (
			await request.get(`${ORIGIN}/robots.txt`, { headers: { host } })
		).text();
		expect(robots).toContain("Allow: /");
		expect(robots).not.toContain("Sitemap:");
		// Raw externalized corpus JSON is never served publicly.
		for (const path of [
			"/art-content/section-01.json",
			"/art-content/sources.json",
			"/art-content/image-records.json",
		]) {
			const raw = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(raw.status(), `${host}${path}`).toBe(404);
		}
		// Manifest names Art.
		const manifest = await (
			await request.get(`${ORIGIN}/manifest.json`, { headers: { host } })
		).json();
		expect(manifest.name).toBe("Art");
	}
	// Other hosts 404 Art paths and APIs.
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"cooking.panpaul.com",
		"etch.paulpan.net",
		"apologetics.panpaul.com",
	]) {
		for (const path of [
			"/art",
			unitPath,
			"/api/art-image/art-1-1-aic-24645/display",
			"/api/art-lecture/seeing-visual-language/slow-looking/short.mp4",
		]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
	}
	// Sites Hub/homepage link Art paired; footer/nav do not carry it.
	for (const [host, href] of [
		["paulpan.net", "https://art.paulpan.net"],
		["panpaul.com", "https://art.panpaul.com"],
	] as const) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		const footer =
			home.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)?.[0] ?? "";
		expect(footer, `${host} footer art`).not.toContain(`href="${href}"`);
		const nav = home.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
		expect(nav, `${host} nav art`).not.toContain(`href="${href}"`);
	}
});

async function clippingFailures(
	page: import("@playwright/test").Page,
): Promise<string[]> {
	return page.evaluate(() => {
		const failures: string[] = [];
		const docOverflow =
			document.documentElement.scrollWidth - window.innerWidth;
		if (docOverflow > 1) failures.push(`document overflow ${docOverflow}px`);
		const main = document.querySelector("main.art-page");
		if (!main) return ["no art main"];
		const rect = main.getBoundingClientRect();
		if (rect.left < -1 || rect.right > window.innerWidth + 1) {
			failures.push("main column extends past viewport");
		}
		for (const el of main.querySelectorAll(
			"h1, h2, h3, p, li, button, a, textarea, label, figcaption",
		)) {
			const node = el as HTMLElement;
			if (node.scrollWidth > node.clientWidth + 1) {
				failures.push(
					`overflow: <${node.tagName.toLowerCase()}> "${(node.textContent ?? "").slice(0, 40)}"`,
				);
			}
		}
		return failures;
	});
}

test("hub, section, and pilot unit render clean at 390px", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/art`);
	await expect(page.getByRole("heading", { name: "Art", exact: true }))
		.toBeVisible();
	await expect(page.getByRole("heading", { name: "Four paths" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "Two plans" })).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);

	await page.goto(`${ORIGIN}/art/seeing-visual-language`);
	await expect(
		page.getByRole("heading", { name: "Seeing & Visual Language" }),
	).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);

	// Wave A unit: image figure with credit, alt, long description,
	// graceful fallback when the derivative is not uploaded yet.
	await page.goto(`${ORIGIN}/art/seeing-visual-language/slow-looking`);
	await expect(
		page.getByRole("heading", { name: /Slow Looking/ }),
	).toBeVisible();
	await expect(page.getByText(/The Art Institute of Chicago\. CC0\./))
		.toBeVisible();
	await expect(page.getByText("Describe this image").first()).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);

	// Study-form unit tabs: Learn (entry/lecture/study/visuals/
	// references) is the default; cards/quiz/practice are their own
	// tabs and work signed out (local progress).
	await expect(page.getByRole("tab", { name: "Learn" })).toHaveAttribute(
		"aria-selected",
		"true",
	);
	await expect(page.getByRole("heading", { name: "Start here" })).toBeVisible();
	await expect(page.getByRole("button", { name: "Reveal answer" })).toHaveCount(0);

	await page.getByRole("tab", { name: /^Cards \(\d+\)$/ }).click();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	for (const grade of ["Again", "Hard", "Good", "Easy"]) {
		await expect(page.getByRole("button", { name: grade, exact: true })).toBeVisible();
	}
	await page.getByRole("button", { name: "Good", exact: true }).click();
	await expect(page.getByText(/Card 2 of \d+/)).toBeVisible();

	await page.getByRole("tab", { name: /^Quiz \(\d+\)$/ }).click();
	for (let i = 0; i < 30; i++) {
		await page.locator(".sf-quiz-option").first().click();
		await expect(page.locator(".sf-feedback")).toBeVisible();
		const finish = page.getByRole("button", { name: "Finish quiz" });
		if (await finish.isVisible()) {
			await finish.click();
			break;
		}
		await page.getByRole("button", { name: "Next question" }).click();
	}
	await expect(page.getByText(/Score: \d+ of \d+/)).toBeVisible();
	await expect(page.getByRole("button", { name: "Retake quiz" })).toBeVisible();

	await page.getByRole("tab", { name: "Practice" }).click();
	await page.getByLabel(/Your attempt/).fill("A slow-looking attempt.");
	await page.locator(".sf-option-row input[type='checkbox']").first().check();
	await page.getByRole("button", { name: /^Save attempt \(1\/\d+\)$/ }).click();
	await expect(page.getByText("Attempt saved.")).toBeVisible();
	await page.getByRole("button", { name: "Reveal model answer" }).click();
	await expect(page.getByRole("heading", { name: "Model answer" })).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);
});

test("diagrams draw their subjects; outlines excluded from counts", async () => {
	const units = await loadAllArtUnits();
	const records = await loadArtImageRecords();
	let total = 0;
	let drawn = 0;
	for (const unit of units) {
		for (const visual of unit.visuals) {
			if (visual.kind !== "diagram") continue;
			total++;
			const built = buildDiagram(visual.spec);
			if (built.drawn) {
				drawn++;
				const shapes = built.prims.filter((p) => p.t !== "text");
				expect(shapes.length, `${unit.id} ${built.kind} shapes`).toBeGreaterThanOrEqual(4);
				for (const prim of built.prims) {
					if (prim.t !== "text") continue;
					const w = textWidth(prim.text ?? "", prim.size ?? 13);
					const x0 =
						prim.anchor === "middle"
							? (prim.x ?? 0) - w / 2
							: prim.anchor === "end"
								? (prim.x ?? 0) - w
								: (prim.x ?? 0);
					expect(x0, `${unit.id} label "${prim.text}" left`).toBeGreaterThanOrEqual(-2);
					expect(x0 + w, `${unit.id} label "${prim.text}" right`).toBeLessThanOrEqual(
						built.width + 2,
					);
					expect(prim.text ?? "", `${unit.id} truncated label`).not.toMatch(
						/^[b-hj-z]\s[a-z]/,
					);
					expect(prim.text ?? "", `${unit.id} production wording`).not.toMatch(
						/own linework|not traced|labelled schematic/i,
					);
				}
			} else {
				expect(built.prims, `${unit.id} outline prims`).toEqual([]);
			}
		}
	}
	// Classification reconciles with the figure counts the hub shows.
	const counts = artFigureCounts(units, records);
	expect(counts.diagrams).toBe(drawn);
	expect(counts.diagrams + counts.outlines).toBe(total);
	expect(counts.hosted).toBe(records.length);
	// Text-only = image visuals the unit-page matching leaves
	// unmatched, recomputed independently here.
	let textOnly = 0;
	for (const unit of units) {
		const { imageByVisual } = matchArtImages(
			unit.visuals,
			records.filter((r) => r.unitIds.includes(unit.id)),
		);
		unit.visuals.forEach((visual, i) => {
			if (visual.kind === "image" && !imageByVisual.has(i)) textOnly++;
		});
	}
	expect(counts.textOnly).toBe(textOnly);
	// Known-bad: a checklist is an outline, never a diagram.
	expect(
		classifyDiagram(
			"Original diagram: consent checklist card (take, share, caption, reuse, metadata, risk) as a printable-style panel.",
		).drawn,
	).toBe(false);
	// Known-bad: truncated possessive label must not appear.
	const kant = buildDiagram(
		"Original diagram: Kant's agreeable / beautiful / good as three columns with disinterest marked.",
	);
	expect(kant.labels.some((l) => /^s agreeable/.test(l))).toBe(false);
});

test("hub counts agree with unit pages; diagram svg and zoom render", async ({
	page,
}) => {
	const units = await loadAllArtUnits();
	const records = await loadArtImageRecords();
	const counts = artFigureCounts(units, records);
	await page.goto(`${ORIGIN}/art`);
	await expect(
		page.getByText(
			new RegExp(
				`${counts.diagrams} original diagrams · ${counts.outlines} study outlines · ${counts.hosted} hosted images · ${counts.textOnly} text-only`,
			),
		),
	).toBeVisible();

	// Colour solid unit: a drawn SVG with an alt naming the subject.
	await page.goto(`${ORIGIN}/art/seeing-visual-language/color-systems`);
	const solid = page.locator('[data-diagram-kind="color-solid"] svg');
	await expect(solid).toBeVisible();
	await expect(solid).toHaveAttribute("aria-label", /Colour solid/);
	expect(await solid.locator("path").count()).toBeGreaterThanOrEqual(12);

	// Zoom visibly enlarges the rendered image where a hosted
	// derivative loads; otherwise the honest fallback shows.
	await page.goto(`${ORIGIN}/art/seeing-visual-language/slow-looking`);
	const zoomButton = page.getByRole("button", { name: "Zoom" });
	if ((await zoomButton.count()) > 0) {
		const img = page.locator("img.art-image").first();
		const before = await img.evaluate((el) => el.getBoundingClientRect().width);
		await zoomButton.click();
		const after = await img.evaluate((el) => el.getBoundingClientRect().width);
		expect(after).toBeGreaterThan(before * 1.5);
		await expect(page.locator(".art-image-frame-zoomed")).toBeVisible();
	} else {
		await expect(page.locator(".art-image-fallback")).toBeVisible();
	}
});
