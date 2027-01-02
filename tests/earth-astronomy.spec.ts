import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
	ACCELERATED_PLAN,
	ASTRONOMY_SECTIONS,
	EARTH_ASTRONOMY_CONTENT_PIN,
	EARTH_ASTRONOMY_UNIT_META,
	EARTH_SECTIONS,
	NORMAL_PLAN,
	SECTIONS,
	hasSource,
	loadAllUnits,
	loadSources,
	normalizeSectionId,
	sectionById,
	unitMetaBySlug,
} from "../src/lib/earth-astronomy/content";
import type {
	EarthAstronomySource,
	EarthAstronomyUnit,
} from "../src/lib/earth-astronomy/types";

// Full corpus ships as static assets
// (public/earth-astronomy-content/), loaded server-side via the
// ASSETS binding — never imported (Worker bundle limit).
let UNITS: EarthAstronomyUnit[] = [];
let SOURCES: EarthAstronomySource[] = [];
test.beforeAll(async () => {
	UNITS = await loadAllUnits();
	SOURCES = await loadSources();
});
import {
	parseEarthAstronomyLectureKey,
	parseLectureMetadata,
} from "../src/lib/earth-astronomy/lecture";
import {
	earthAstronomyHomeHref,
	earthAstronomyHostForMainHost,
	isAuthServingHost,
	isEarthAstronomyHost,
	isEarthAstronomyServingHost,
	mainSiteForHost,
	surfaceForHost,
} from "../src/lib/study/hosts";
import { googleCredentialsForHost } from "../src/lib/study/google-credentials";
import { isAssessmentSection } from "../src/lib/study/sections";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { UnitInteractive } from "../src/components/EarthAstronomy/Interactive";
import {
	earthQuizSessionRaw,
	earthQuizSettingsFromSession,
	unitSettingKey,
} from "../src/components/EarthAstronomy/progress";

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const EARTH_HOSTS = [
	"earth-astronomy.paulpan.net",
	"earth-astronomy.panpaul.com",
] as const;

test("earth-astronomy host mapping and pairing", () => {
	expect(earthAstronomyHostForMainHost("paulpan.net")).toBe(
		"earth-astronomy.paulpan.net",
	);
	expect(earthAstronomyHostForMainHost("panpaul.com")).toBe(
		"earth-astronomy.panpaul.com",
	);
	expect(earthAstronomyHostForMainHost("example.com")).toBeNull();
	for (const host of EARTH_HOSTS) {
		expect(isEarthAstronomyHost(host)).toBe(true);
		expect(isEarthAstronomyServingHost(host)).toBe(true);
		expect(isAuthServingHost(host)).toBe(true);
		expect(surfaceForHost(host)).toBe("earth-astronomy");
		expect(earthAstronomyHomeHref(host)).toBe("/");
	}
	expect(isEarthAstronomyServingHost("paulpan.net")).toBe(false);
	expect(isEarthAstronomyServingHost("study.paulpan.net")).toBe(false);
	expect(isEarthAstronomyServingHost("localhost:3100")).toBe(true);
	expect(earthAstronomyHomeHref("localhost:3100")).toBe("/earth-astronomy");
	expect(mainSiteForHost("panpaul.com").earthAstronomyHref).toBe(
		"https://earth-astronomy.panpaul.com",
	);
	expect(mainSiteForHost("earth-astronomy.panpaul.com").domain).toBe(
		"panpaul.com",
	);
	expect(isAssessmentSection("earth-astronomy")).toBe(true);
});

test("google credentials are per-surface and inert until both vars set", () => {
	const env = {
		GOOGLE_CLIENT_ID: "study-id",
		GOOGLE_CLIENT_SECRET: "study-secret",
		EARTH_ASTRONOMY_GOOGLE_CLIENT_ID: "",
	};
	// Placeholder client id + no secret: SSO off on earth hosts, and
	// the study pair never leaks across surfaces.
	expect(googleCredentialsForHost("earth-astronomy.paulpan.net", env)).toBeNull();
	expect(
		googleCredentialsForHost("earth-astronomy.paulpan.net", {
			...env,
			EARTH_ASTRONOMY_GOOGLE_CLIENT_ID: "ea-id",
			EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET: "ea-secret",
		}),
	).toEqual({ clientId: "ea-id", clientSecret: "ea-secret" });
});

test("registry is derived: sections, plans, counts, hours", () => {
	expect(EARTH_SECTIONS.map((s) => s.letter).join("")).toBe("ABCDEFGHIJ");
	expect(ASTRONOMY_SECTIONS.map((s) => s.letter).join("")).toBe("ABCDEFGHI");
	expect(SECTIONS.reduce((n, s) => n + s.units.length, 0)).toBe(UNITS.length);
	// Externalized content pin agrees with derived counts/metadata.
	expect(EARTH_ASTRONOMY_CONTENT_PIN.counts).toEqual({
		sections: SECTIONS.length,
		units: UNITS.length,
		cards: UNITS.reduce((n, u) => n + u.cards.length, 0),
		quiz: UNITS.reduce((n, u) => n + u.quiz.length, 0),
	});
	expect(EARTH_ASTRONOMY_UNIT_META.map((u) => u.id)).toEqual(
		UNITS.map((u) => u.id),
	);
	expect(NORMAL_PLAN.units).toBe(UNITS.length);
	expect(NORMAL_PLAN.hours).toBeCloseTo(
		UNITS.reduce((n, u) => n + u.hours, 0),
	);
	expect(NORMAL_PLAN.cards).toBe(
		UNITS.reduce((n, u) => n + u.cards.length, 0),
	);
	expect(NORMAL_PLAN.quiz).toBe(UNITS.reduce((n, u) => n + u.quiz.length, 0));
	const accelerated = UNITS.filter((u) => u.accelerated);
	expect(ACCELERATED_PLAN.units).toBe(accelerated.length);
	expect(ACCELERATED_PLAN.hours).toBeCloseTo(
		accelerated.reduce((n, u) => n + u.hours, 0),
	);
	// Source sectionIds are canonical (gate-enforced); legacy astro-*
	// route segments still normalize to astronomy-*.
	for (const unit of UNITS) {
		expect(unit.sectionId, unit.id).toMatch(/^(earth|astronomy)-[a-z]$/);
	}
	expect(normalizeSectionId("astro-d")).toBe("astronomy-d");
	expect(sectionById("astro-d")?.id).toBe("astronomy-d");
	for (const section of SECTIONS) {
		expect(section.id).toMatch(/^(earth|astronomy)-[a-z]$/);
		for (const unit of section.units) {
			expect(unitMetaBySlug(section.id, unit.slug)?.id).toBe(unit.id);
		}
	}
	// Unique ids/slugs; prereqs resolve.
	expect(new Set(UNITS.map((u) => u.id)).size).toBe(UNITS.length);
	expect(new Set(UNITS.map((u) => u.slug)).size).toBe(UNITS.length);
	const ids = new Set(UNITS.map((u) => u.id));
	for (const unit of UNITS) {
		for (const pre of unit.prereqs) expect(ids.has(pre), unit.id).toBe(true);
	}
});

test("every citation sourceId is in the vetted registry", () => {
	const missing: string[] = [];
	const walk = (value: unknown, where: string) => {
		if (Array.isArray(value)) {
			value.forEach((v) => walk(v, where));
		} else if (value && typeof value === "object") {
			const record = value as Record<string, unknown>;
			if (typeof record.sourceId === "string" && !hasSource(SOURCES, record.sourceId)) {
				missing.push(`${where}: ${record.sourceId}`);
			}
			Object.values(record).forEach((v) => walk(v, where));
		}
	};
	for (const unit of UNITS) walk(unit, unit.id);
	expect(missing).toEqual([]);
});

test("no review-status disclosure wording in content or components", () => {
	const pattern = /needs[- ]review|AI-generated|not[- ]human[- ]reviewed/i;
	const roots = [
		join(process.cwd(), "src/lib/earth-astronomy"),
		join(process.cwd(), "src/components/EarthAstronomy"),
		join(process.cwd(), "public/earth-astronomy-content"),
	];
	const hits: string[] = [];
	const scan = (dir: string) => {
		for (const entry of readdirSync(dir)) {
			const path = join(dir, entry);
			if (statSync(path).isDirectory()) scan(path);
			else if (pattern.test(readFileSync(path, "utf8"))) hits.push(path);
		}
	};
	roots.forEach(scan);
	expect(hits).toEqual([]);
	// Known-bad mutation: the gate pattern itself must fire.
	expect(pattern.test("this page needs review")).toBe(true);
});

test("lecture whitelist and metadata sidecar parsing", () => {
	expect(parseEarthAstronomyLectureKey("E01", "short.mp4")?.key).toBe(
		"earth-astronomy/E01/short.mp4",
	);
	expect(parseEarthAstronomyLectureKey("AS94", "metadata.json")).not.toBeNull();
	expect(parseEarthAstronomyLectureKey("../E01", "short.mp4")).toBeNull();
	expect(parseEarthAstronomyLectureKey("E01", "evil.mp4")).toBeNull();
	expect(parseEarthAstronomyLectureKey("X01", "short.mp4")).toBeNull();
	const meta = parseLectureMetadata({
		tiers: {
			short: {
				durationSec: 600,
				chapters: [{ title: "Intro", startSec: 0 }],
			},
		},
	});
	expect(Object.keys(meta.tiers)).toEqual(["short"]);
	expect(meta.tiers.short?.chapters[0].title).toBe("Intro");
	expect(parseLectureMetadata(null).tiers).toEqual({});
	expect(parseLectureMetadata({ tiers: ["deep"] }).tiers.deep).toBeDefined();
});

test("host matrix: hub/section/unit on earth hosts, 404 elsewhere", async ({
	request,
}) => {
	const first = UNITS[0];
	const sectionId = "earth-a";
	for (const host of EARTH_HOSTS) {
		const hub = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(hub.status(), host).toBe(200);
		const hubHtml = await hub.text();
		expect(hubHtml).toContain("Earth and Astronomy");
		expect(hubHtml).toContain('content="noindex');
		expect(hubHtml.replace(/<!-- -->/g, "")).toContain(
			`${NORMAL_PLAN.units} units`,
		);

		const section = await request.get(`${ORIGIN}/${sectionId}`, {
			headers: { host },
		});
		expect(section.status(), `${host}/${sectionId}`).toBe(200);
		expect(await section.text()).toContain(first.title);

		const unit = await request.get(`${ORIGIN}/${sectionId}/${first.slug}`, {
			headers: { host },
		});
		expect(unit.status(), `${host} unit`).toBe(200);
		const unitHtml = await unit.text();
		expect(unitHtml).toContain(first.entry.invitation.slice(0, 40));
		// Finished captions render; internal diagram spec and production
	// residue never reach the page.
	expect(unitHtml).not.toContain("Spec:");
	expect(unitHtml).toContain(first.diagrams[0].caption.slice(0, 40));
	expect(unitHtml).not.toMatch(/diagram-only|Registry marks/);
		// Study-form unit tab shell: Learn/Cards/Quiz/Practice tabs
		// render server-side; panels mount per tab on the client.
		expect(unitHtml).toContain("Learn");
		expect(unitHtml).toContain(`Cards (${first.cards.length})`);
		expect(unitHtml).toContain(`Quiz (${first.quiz.length})`);
		expect(unitHtml).toContain("Practice");

		// Other surfaces' paths 404 on earth hosts; auth serves.
		for (const path of [
			"/dsa",
			"/recipes",
			"/apologetics",
			"/etch",
			"/writing",
			"/sites",
			"/earth-astronomy",
			"/quiz",
		]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
		const signIn = await request.get(`${ORIGIN}/sign-in`, {
			headers: { host },
		});
		expect(signIn.status(), `${host}/sign-in`).toBe(200);
		expect(await signIn.text()).toContain("Earth &amp; Astronomy");
	}

	// Earth paths 404 on main and sibling hosts.
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"cooking.paulpan.net",
		"etch.paulpan.net",
		"apologetics.paulpan.net",
		"writing.paulpan.net",
	]) {
		for (const path of [
			"/earth-astronomy",
			`/earth-astronomy/${sectionId}`,
			`/earth-astronomy/${sectionId}/${first.slug}`,
			"/api/earth-astronomy-lecture/E01/metadata.json",
			"/api/state?section=earth-astronomy",
		]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
	}

	// Preview tree on dev hosts.
	for (const path of [
		"/earth-astronomy",
		`/earth-astronomy/${sectionId}`,
		`/earth-astronomy/${sectionId}/${first.slug}`,
	]) {
		const res = await request.get(`${ORIGIN}${path}`);
		expect(res.status(), path).toBe(200);
	}

	// Raw externalized corpus JSON is never served publicly.
	for (const host of EARTH_HOSTS) {
		for (const path of [
			"/earth-astronomy-content/earth-a.json",
			"/earth-astronomy-content/sources.json",
		]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
	}

	// Sites Hub lists it domain-paired; footer/nav do not.
	for (const domain of ["paulpan.net", "panpaul.com"]) {
		const other = domain === "paulpan.net" ? "panpaul.com" : "paulpan.net";
		const sites = await (
			await request.get(`${ORIGIN}/sites`, { headers: { host: domain } })
		).text();
		expect(sites).toContain(`href="https://earth-astronomy.${domain}"`);
		expect(sites).not.toContain(`href="https://earth-astronomy.${other}"`);
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host: domain } })
		).text();
		const footer =
			home.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)?.[0] ?? "";
		expect(footer).not.toContain(`href="https://earth-astronomy.${domain}"`);
		const nav = home.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
		expect(nav).not.toContain("earth-astronomy.");
	}
});

test("quiz storage adapter round-trips the synced settings shape", () => {
	const ids = ["q1", "q2", "q3"];
	// Legacy partial session resumes at the first unanswered question.
	const partial = {
		[unitSettingKey("E01", "quiz.answers")]: JSON.stringify({ q1: 2, q3: 0 }),
		[unitSettingKey("E01", "quiz.recorded")]: "",
	};
	expect(JSON.parse(earthQuizSessionRaw(partial, "E01", ids) ?? "{}")).toEqual({
		answers: [2, null, 0],
		position: 1,
		recorded: false,
	});
	// Legacy complete + matching fingerprint: finished and recorded.
	const done = {
		[unitSettingKey("E01", "quiz.answers")]: JSON.stringify({ q1: 2, q2: 1, q3: 0 }),
		[unitSettingKey("E01", "quiz.recorded")]: "2,1,0",
	};
	expect(JSON.parse(earthQuizSessionRaw(done, "E01", ids) ?? "{}")).toEqual({
		answers: [2, 1, 0],
		position: 3,
		recorded: true,
	});
	// Complete but fingerprint mismatch: finished, re-records once.
	const stale = { ...done, [unitSettingKey("E01", "quiz.recorded")]: "0,0,0" };
	expect(
		JSON.parse(earthQuizSessionRaw(stale, "E01", ids) ?? "{}").recorded,
	).toBe(false);
	// Saving writes the exact legacy settings back.
	expect(
		earthQuizSettingsFromSession(
			JSON.stringify({ answers: [2, null, 0], position: 1, recorded: false }),
			ids,
		),
	).toEqual({
		answers: JSON.stringify({ q1: 2, q3: 0 }),
		recorded: "",
	});
	expect(
		earthQuizSettingsFromSession(
			JSON.stringify({ answers: [2, 1, 0], position: 3, recorded: true }),
			ids,
		),
	).toEqual({
		answers: JSON.stringify({ q1: 2, q2: 1, q3: 0 }),
		recorded: "2,1,0",
	});
	// Corrupt / empty settings start fresh.
	expect(earthQuizSessionRaw({}, "E01", ids)).toBeNull();
	expect(
		earthQuizSessionRaw(
			{ [unitSettingKey("E01", "quiz.answers")]: "not json" },
			"E01",
			ids,
		),
	).toBeNull();
});

test("unit tab shell renders Learn with entry and reading layer", () => {
	const first = UNITS[0];
	const html = renderToStaticMarkup(
		h(
			UnitInteractive,
			{
				unit: {
					id: first.id,
					slug: first.slug,
					sectionId: "earth-a",
					title: first.title,
					practice: first.practice,
					cards: first.cards,
					quiz: first.quiz,
				},
				entry: h("p", null, "Plain entry"),
				children: h("p", null, "Reading layer"),
			},
		),
	);
	expect(html).toContain('role="tablist"');
	expect(html).toContain("Learn");
	expect(html).toContain(`Cards (${first.cards.length})`);
	expect(html).toContain(`Quiz (${first.quiz.length})`);
	expect(html).toContain("Practice");
	expect(html).toContain("Plain entry");
	expect(html).toContain("Reading layer");
});

test("hub search, quiz/cards/practice interaction and persistence", async ({
	page,
}) => {
	const first = UNITS[0];
	await page.goto(`${ORIGIN}/earth-astronomy`);
	await page.getByLabel(/Search by title/).fill("plate tectonics");
	await expect(page.getByRole("status").filter({ hasText: "match" })).toBeVisible();

	await page.goto(`${ORIGIN}/earth-astronomy/earth-a/${first.slug}`);
	// Learn is the default tab; lecture degrades gracefully with no
	// media sidecar in tests.
	await expect(page.getByRole("tab", { name: "Learn" })).toHaveAttribute(
		"aria-selected",
		"true",
	);
	await expect(page.getByText(/No lecture media/)).toBeVisible();

	// Practice tab: rubric (with expected values) is staged behind
	// an explicit reveal, matching Study staged reveal.
	await page.getByRole("tab", { name: "Practice" }).click();
	await expect(page.getByText(first.practice.rubric[0])).toBeHidden();
	await page
		.getByRole("button", { name: "Reveal rubric to self-check" })
		.click();
	await expect(page.getByText(first.practice.rubric[0])).toBeVisible();
	// Rubric checks persist in the synced practice.checked setting.
	await page.getByRole("checkbox").first().check();

	// Practice numeric checker (E01 residence time).
	if (first.practice.checker.type === "numeric") {
		await page
			.getByLabel(/Your attempt/)
			.fill(String(first.practice.checker.expected));
		await page.getByRole("button", { name: "Check answer" }).click();
		await expect(page.getByText(/Correct —/)).toBeVisible();
	}

	// Cards tab: reveal, grade Known, position/known survive reload
	// (cards.index setting + gradeCard row).
	await page.getByRole("tab", { name: /Cards/ }).click();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	await page.getByRole("button", { name: "Known" }).click();
	await expect(page.getByText(/1 marked known/)).toBeVisible();
	await expect(page.getByText(`Card 2 of ${first.cards.length}`)).toBeVisible();

	// Quiz tab: answer first question correctly, feedback shows.
	await page.getByRole("tab", { name: /Quiz/ }).click();
	const q1 = first.quiz[0];
	const article = page.locator(`section[data-quiz-id="${q1.id}"]`);
	await article.locator(".sf-quiz-option").nth(q1.answerIndex).click();
	await expect(article.getByText(/Correct\./)).toBeVisible();

	await page.reload();
	// Quiz session resumes at the first unanswered question.
	await page.getByRole("tab", { name: /Quiz/ }).click();
	await expect(
		page.getByText(`Question 2 of ${first.quiz.length}`),
	).toBeVisible();
	// Cards resume at the saved index with the known count intact.
	await page.getByRole("tab", { name: /Cards/ }).click();
	await expect(page.getByText(/1 marked known/)).toBeVisible();
	await expect(page.getByText(`Card 2 of ${first.cards.length}`)).toBeVisible();
	// Practice rubric check survives (staged again after reload).
	await page.getByRole("tab", { name: "Practice" }).click();
	await page
		.getByRole("button", { name: "Reveal rubric to self-check" })
		.click();
	await expect(page.getByRole("checkbox").first()).toBeChecked();
});

test("phone width has no horizontal overflow (hub + unit sample)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	const first = UNITS[0];
	for (const path of [
		"/earth-astronomy",
		`/earth-astronomy/earth-a/${first.slug}`,
	]) {
		await page.goto(`${ORIGIN}${path}`);
		const overflow = await page.evaluate(
			() =>
				document.documentElement.scrollWidth -
				document.documentElement.clientWidth,
		);
		expect(overflow, path).toBeLessThanOrEqual(0);
	}
});
