import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import {
	PHYSICS_SECTIONS,
	physicsPlanUnits,
	physicsTotals,
} from "../src/lib/physics/registry";
import { PHYSICS_SOURCES, physicsSource } from "../src/lib/physics/sources";
import { PHYSICS_CONSTANTS } from "../src/lib/physics/constants";
import { buildPhysicsRubrics } from "../src/lib/physics/rubrics";
import { parsePhysicsLectureKey } from "../src/lib/physics/lecture-server";
import { equationHtml, inlineHtml } from "../src/lib/physics/math";
import {
	physicsCodeId,
	physicsPracticeId,
	physicsRubricCriteria,
} from "../src/lib/physics/types";

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
// Full units read synchronously from content files (test-only;
// app code loads them lazy per section via unit-data.ts).
const PHYSICS_UNITS: import("../src/lib/physics/types").PhysicsUnit[] = PHYSICS_SECTIONS.flatMap((section) => {
	const file = JSON.parse(
		readFileSync(join(process.cwd(), `public/physics-content/section-${section.index}.json`), "utf8"),
	);
	const byId = new Map<string, import("../src/lib/physics/types").PhysicsUnitContent>(file.units.map((u: import("../src/lib/physics/types").PhysicsUnitContent) => [u.id, u]));
	return section.units.map((summary) => ({
		...byId.get(summary.id)!,
		sectionId: section.id,
		sectionIndex: section.index,
		sectionTitle: section.title,
		n: summary.n,
		accelerated: summary.accelerated,
		estMinutes: summary.estMinutes,
	}));
});
const PHYSICS_RUBRICS = buildPhysicsRubrics(PHYSICS_UNITS);
const firstSection = PHYSICS_SECTIONS[0];
const firstUnit = PHYSICS_UNITS[0];
const unitPath = `/physics/${firstSection.id}/${firstUnit.id}`;

/* ---------------- logic / content ---------------- */

test("registry totals are derived and internally consistent", () => {
	const totals = physicsTotals();
	expect(totals.sections).toBe(PHYSICS_SECTIONS.length);
	expect(totals.units).toBe(PHYSICS_UNITS.length);
	expect(totals.acceleratedUnits).toBe(physicsPlanUnits("accelerated").length);
	expect(physicsPlanUnits("normal").length).toBe(totals.units);
	expect(totals.cards).toBe(
		PHYSICS_UNITS.reduce((n, u) => n + u.cards.length, 0),
	);
	expect(totals.quiz).toBe(
		PHYSICS_UNITS.reduce((n, u) => n + u.quiz.length, 0),
	);
	expect(totals.practice).toBe(
		PHYSICS_UNITS.reduce((n, u) => n + u.practice.length, 0),
	);
	expect(totals.diagrams).toBe(
		PHYSICS_UNITS.filter((u) => u.diagram.kind !== "none").length,
	);
	expect(totals.normalMinutes).toBeGreaterThan(totals.acceleratedMinutes);
	// Unit ids unique; every unit complete.
	expect(new Set(PHYSICS_UNITS.map((u) => u.id)).size).toBe(totals.units);
	for (const unit of PHYSICS_UNITS) {
		expect(unit.entry.length, unit.id).toBeGreaterThan(0);
		expect(unit.regime.length, unit.id).toBeGreaterThan(0);
		expect(unit.cards.length, unit.id).toBeGreaterThan(0);
		expect(unit.quiz.length, unit.id).toBeGreaterThan(0);
		expect(unit.practice.length, unit.id).toBeGreaterThan(0);
		expect(unit.sources.length, unit.id).toBeGreaterThan(0);
	}
});

test("every citation resolves with a real locator", () => {
	const refs = PHYSICS_UNITS.flatMap((u) => [
		...u.sources,
		...u.cards.flatMap((c) => c.sourceRefs),
		...u.quiz.flatMap((q) => q.sourceRefs),
		...u.practice.flatMap((p) => p.sourceRefs),
	]);
	expect(refs.length).toBeGreaterThan(0);
	for (const ref of refs) {
		expect(physicsSource(ref.id), ref.id).toBeTruthy();
		expect(ref.locator.trim().length, ref.id).toBeGreaterThan(2);
	}
	expect(PHYSICS_SOURCES.length).toBeGreaterThan(0);
});

test("rubrics cover every practice item with criteria", () => {
	const totals = physicsTotals();
	expect(PHYSICS_RUBRICS.length).toBe(totals.practice);
	expect(new Set(PHYSICS_RUBRICS.map((r) => r.promptId)).size).toBe(
		PHYSICS_RUBRICS.length,
	);
	for (const rubric of PHYSICS_RUBRICS) {
		expect(rubric.criteria.length, rubric.promptId).toBeGreaterThan(0);
	}
	for (const unit of PHYSICS_UNITS) {
		unit.practice.forEach((item, i) => {
			expect(physicsRubricCriteria(item.rubric).length).toBeGreaterThan(0);
			expect(physicsPracticeId(unit.id, i)).toBe(`${unit.id}-p${i + 1}`);
		});
	}
});

test("constants registry is sane", () => {
	expect(PHYSICS_CONSTANTS.length).toBeGreaterThan(0);
	for (const entry of PHYSICS_CONSTANTS) {
		expect(Number.isFinite(entry.value), entry.key).toBe(true);
		expect(entry.unit.length, entry.key).toBeGreaterThan(0);
		expect(entry.uncertainty, entry.key).toBeGreaterThanOrEqual(0);
		if (entry.exact) expect(entry.uncertainty, entry.key).toBe(0);
	}
});

test("KaTeX renders strict htmlAndMathml and rejects bad TeX", () => {
	const html = equationHtml("E = mc^2");
	expect(html).toContain("katex");
	expect(html).toContain("<math");
	expect(inlineHtml("energy $E=mc^2$ here")).toContain("katex");
	expect(() => equationHtml("\\frac{1}{")).toThrow();
	expect(() => inlineHtml("unpaired $x")).toThrow();
	// Every display equation in the corpus renders.
	for (const unit of PHYSICS_UNITS) {
		for (const block of unit.study) {
			for (const tex of block.equations) {
				expect(() => equationHtml(tex), `${unit.id}: ${tex}`).not.toThrow();
			}
		}
	}
});

test("lecture key parser whitelists registry units and files", () => {
	const parsed = parsePhysicsLectureKey(
		firstSection.id,
		firstUnit.id,
		"metadata.json",
	);
	expect(parsed?.key).toBe(
		`physics/${firstSection.id}/${firstUnit.id}/metadata.json`,
	);
	expect(
		parsePhysicsLectureKey(firstSection.id, firstUnit.id, "short.mp4")?.key,
	).toContain("/short.mp4");
	expect(parsePhysicsLectureKey(firstSection.id, "nope", "short.mp4")).toBeNull();
	expect(parsePhysicsLectureKey("nope", firstUnit.id, "short.mp4")).toBeNull();
	expect(
		parsePhysicsLectureKey(firstSection.id, firstUnit.id, "../secret"),
	).toBeNull();
	expect(
		parsePhysicsLectureKey(firstSection.id, firstUnit.id, "evil.exe"),
	).toBeNull();
});

test("no disclosure wording anywhere in Physics layers", () => {
	const phrases = [
		"ai-generated",
		"ai generated",
		"ai-drafted",
		"needs review",
		"needs-review",
		"not human reviewed",
		"not-human-reviewed",
		"human review",
	];
	const roots = [
		"src/lib/physics",
		"public/physics-content",
		"src/components/Physics",
		"src/app/physics",
	];
	const walk = (dir: string): string[] =>
		readdirSync(dir).flatMap((name) => {
			const path = join(dir, name);
			return statSync(path).isDirectory() ? walk(path) : [path];
		});
	for (const root of roots) {
		for (const file of walk(join(process.cwd(), root))) {
			const text = readFileSync(file, "utf8").toLowerCase();
			for (const phrase of phrases) {
				expect(text.includes(phrase), `${file}: ${phrase}`).toBe(false);
			}
		}
	}
});

/* ---------------- browser (preview host) ---------------- */

test("hub renders derived counts, sections, plan toggle", async ({ page }) => {
	const totals = physicsTotals();
	await page.goto(`${ORIGIN}/physics`);
	await expect(page.getByRole("heading", { name: "Physics", exact: true })).toBeVisible();
	await expect(
		page.getByText(`${totals.units} units`, { exact: false }).first(),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: new RegExp(firstSection.title) }).first(),
	).toBeVisible();
	// Plan toggle is the shared sf-pill control set.
	await expect(
		page.getByRole("button", { name: "Normal plan" }),
	).toHaveClass(/sf-pill-active/);
	await page.getByRole("button", { name: "Accelerated plan" }).click();
	await expect(
		page.getByRole("button", { name: "Accelerated plan" }),
	).toHaveClass(/sf-pill-active/);
	await expect(
		page.getByText(`of ${totals.acceleratedUnits} units done`),
	).toBeVisible();
	await page.getByRole("button", { name: "Normal plan" }).click();
	await expect(page.getByText(`of ${totals.units} units done`)).toBeVisible();
});

test("section and unit pages render entry, equations, diagram, regime", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/physics/${firstSection.id}`);
	await expect(
		page.getByRole("link", { name: new RegExp(firstUnit.title) }).first(),
	).toBeVisible();
	await page.goto(`${ORIGIN}${unitPath}`);
	await expect(
		page.getByRole("heading", { name: firstUnit.title }),
	).toBeVisible();
	await expect(page.getByRole("heading", { name: "In plain English" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "Where this holds" })).toBeVisible();
	await expect(page.locator(".katex").first()).toBeVisible();
	if (firstUnit.diagram.kind !== "none") {
		await expect(page.locator(".physics-diagram-svg")).toBeVisible();
	}
	// Lectures not uploaded: graceful empty state, not a dead player.
	await expect(
		page.getByText(/Lectures for this unit are not available yet|Checking for lectures/),
	).toBeVisible();
});

test("cards reveal and grade persists locally", async ({ page }) => {
	await page.goto(`${ORIGIN}${unitPath}/cards`);
	await expect(page.getByText(/Card 1 of/)).toBeVisible();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	await page.getByRole("button", { name: "Good" }).click();
	await expect(page.getByText(/Card 2 of/)).toBeVisible();
	const stored = await page.evaluate(() =>
		window.localStorage.getItem("study:local-progress:physics"),
	);
	expect(stored).toContain("card_id");
});

test("quiz feedback and recorded score", async ({ page }) => {
	await page.goto(`${ORIGIN}${unitPath}/quiz`);
	// Shared QuizPanel: one shuffled question at a time.
	await expect(page.getByText(/Question 1 of/)).toBeVisible();
	for (let i = 0; i < firstUnit.quiz.length; i++) {
		await page.locator(".sf-quiz-option:not([disabled])").first().click();
		await expect(page.locator(".sf-feedback")).toBeVisible();
		await page
			.getByRole("button", { name: /Next question|Finish quiz/ })
			.click();
	}
	await expect(
		page.getByText(new RegExp(`Score: \\d+ of ${firstUnit.quiz.length}`)),
	).toBeVisible();
	// Finished actions keep the unit routes.
	await expect(page.getByRole("button", { name: "Retake quiz" })).toBeVisible();
	await expect(page.getByRole("link", { name: "Practice" })).toBeVisible();
	await expect(page.getByRole("link", { name: "Back to unit" })).toBeVisible();
	const stored = await page.evaluate(() =>
		window.localStorage.getItem("study:local-progress:physics"),
	);
	expect(stored).toContain("quizAttempts");
});

test("practice detail reveals solution, rubric save persists", async ({
	page,
}) => {
	const itemId = physicsPracticeId(firstUnit.id, 0);
	await page.goto(`${ORIGIN}${unitPath}/practice`);
	await expect(
		page.getByRole("link", { name: firstUnit.practice[0].title }),
	).toBeVisible();
	await page.goto(`${ORIGIN}${unitPath}/practice/${itemId}`);
	// Shared rubric engine: write, self-judge, then compare.
	await page.getByLabel(/Your answer/).fill("My worked answer.");
	await page
		.getByRole("button", { name: "Reveal rubric to self-judge" })
		.click();
	const boxes = page.locator(".study-rubric-criterion input[type=checkbox]");
	await expect(boxes).toHaveCount(
		physicsRubricCriteria(firstUnit.practice[0].rubric).length,
	);
	await boxes.first().check();
	await page
		.getByRole("button", { name: "Reveal model answers to compare" })
		.click();
	await expect(page.getByText(/Model answer — Your answer/)).toBeVisible();
	await page
		.getByRole("button", { name: /Save judged attempt|Save as new attempt/ })
		.click();
	await expect(page.getByText(/Attempt saved/)).toBeVisible();
	const stored = await page.evaluate(() =>
		window.localStorage.getItem("study:local-progress:physics"),
	);
	expect(stored).toContain(itemId);
});

test("code exercise self-check when present", async ({ page }) => {
	const withCode = PHYSICS_UNITS.find((u) => u.codeExercise);
	test.skip(!withCode, "no code exercise in corpus");
	const unit = withCode!;
	await page.goto(
		`${ORIGIN}/physics/${unit.sectionId}/${unit.id}/practice/${physicsCodeId(unit.id)}`,
	);
	await expect(page.getByLabel("Your code")).toBeVisible();
	await page.getByRole("button", { name: "Reveal expected output" }).click();
	await expect(
		page.getByRole("heading", { name: "Expected output" }),
	).toBeVisible();
	await page.getByLabel(/My output matches/).check();
	await page.getByRole("button", { name: "Save self-check" }).click();
	await expect(page.getByText("Self-check saved.")).toBeVisible();
});

test("constants and sources pages render registry", async ({ page }) => {
	await page.goto(`${ORIGIN}/physics/constants`);
	await expect(
		page.getByRole("heading", { name: "Physical constants" }),
	).toBeVisible();
	await expect(page.locator(".physics-table tbody tr")).toHaveCount(
		PHYSICS_CONSTANTS.length,
	);
	await page.goto(`${ORIGIN}/physics/sources`);
	await expect(page.getByRole("heading", { name: "Sources" })).toBeVisible();
	await expect(page.locator(".physics-source")).toHaveCount(
		PHYSICS_SOURCES.length,
	);
});

test("unit page has no horizontal overflow at 390px", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}${unitPath}`);
	const overflow = await page.evaluate(
		() =>
			document.documentElement.scrollWidth -
			document.documentElement.clientWidth,
	);
	expect(overflow).toBeLessThanOrEqual(0);
});

/* ---------------- host matrix (request headers) ---------------- */

async function statusFor(
	request: import("@playwright/test").APIRequestContext,
	path: string,
	host: string,
) {
	const res = await request.get(`${ORIGIN}${path}`, {
		headers: { host },
		maxRedirects: 0,
	});
	return res.status();
}

test("physics routes serve only on physics + preview hosts", async ({
	request,
}) => {
	for (const host of ["physics.paulpan.net", "physics.panpaul.com"]) {
		expect(await statusFor(request, "/", host), host).toBe(200);
		expect(await statusFor(request, unitPath, host), host).toBe(200);
		expect(await statusFor(request, "/physics/constants", host), host).toBe(200);
		// Preview home route does not exist on real physics hosts.
		expect(await statusFor(request, "/physics", host), host).toBe(404);
	}
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"cooking.paulpan.net",
		"etch.paulpan.net",
		"writing.paulpan.net",
		"apologetics.paulpan.net",
		"travel.paulpan.net",
	]) {
		expect(await statusFor(request, unitPath, host), host).toBe(404);
		expect(await statusFor(request, "/physics/constants", host), host).toBe(404);
	}
	// Other surfaces' routes 404 on physics hosts.
	expect(
		await statusFor(request, "/apologetics", "physics.paulpan.net"),
	).toBe(404);
	expect(await statusFor(request, "/etch", "physics.paulpan.net")).toBe(404);
});

test("state, media token, and lecture APIs are host-scoped", async ({
	request,
}) => {
	// Cross-surface state section is a 404; on physics host it is
	// auth/DB territory (never the cross-surface 404).
	expect(
		await statusFor(request, "/api/state?section=physics", "study.paulpan.net"),
	).toBe(404);
	expect(
		await statusFor(
			request,
			"/api/state?section=physics",
			"apologetics.paulpan.net",
		),
	).toBe(404);
	const physicsState = await statusFor(
		request,
		"/api/state?section=physics",
		"physics.paulpan.net",
	);
	expect(physicsState).not.toBe(404);

	const scope = `physics:${firstSection.id}:${firstUnit.id}`;
	expect(
		await statusFor(
			request,
			`/api/media-token?scope=${encodeURIComponent(scope)}`,
			"study.paulpan.net",
		),
	).toBe(404);
	const tokenStatus = await statusFor(
		request,
		`/api/media-token?scope=${encodeURIComponent(scope)}`,
		"physics.paulpan.net",
	);
	// 200 with a signing secret configured, 503 without; never 404.
	expect([200, 503]).toContain(tokenStatus);

	// Lecture metadata without a token is forbidden; unknown unit 404.
	const lecturePath = `/api/physics-lecture/${firstSection.id}/${firstUnit.id}/metadata.json`;
	expect(await statusFor(request, lecturePath, "physics.paulpan.net")).toBe(403);
	expect(await statusFor(request, lecturePath, "study.paulpan.net")).toBe(404);
	expect(
		await statusFor(
			request,
			`/api/physics-lecture/${firstSection.id}/nope/metadata.json`,
			"physics.paulpan.net",
		),
	).toBe(404);
});

test("sitemap, robots, manifest, sites hub pairing", async ({ request }) => {
	const sitemap = await request.get(`${ORIGIN}/sitemap.xml`, {
		headers: { host: "physics.paulpan.net" },
	});
	expect(await sitemap.text()).not.toContain("/physics/");
	const robots = await request.get(`${ORIGIN}/robots.txt`, {
		headers: { host: "physics.paulpan.net" },
	});
	const robotsText = await robots.text();
	expect(robotsText).toContain("Allow: /");
	expect(robotsText).not.toContain("Sitemap:");
	const manifest = await request.get(`${ORIGIN}/manifest.webmanifest`, {
		headers: { host: "physics.panpaul.com" },
	});
	expect((await manifest.json()).name).toBe("Physics");
	for (const [host, href] of [
		["paulpan.net", "https://physics.paulpan.net"],
		["panpaul.com", "https://physics.panpaul.com"],
	] as const) {
		const sites = await request.get(`${ORIGIN}/sites`, {
			headers: { host },
		});
		expect(await sites.text(), host).toContain(`href="${href}"`);
	}
});
