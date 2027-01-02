import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";
import {
	GEOGRAPHY_SECTIONS,
	GEOGRAPHY_UNIT_SUMMARIES,
	geographyCounts,
	geographySectionHref,
	geographyUnitHref,
} from "../src/lib/geography/content";
import {
	geographyHomeHref,
	geographyHostForMainHost,
	isAuthServingHost,
	isGeographyHost,
	isGeographyServingHost,
	mainSiteForHost,
	surfaceForHost,
} from "../src/lib/study/hosts";
import { googleCredentialsForHost } from "../src/lib/study/google-credentials";
import { publicSurfacesForHost } from "../src/lib/surfaces";
import { createElement, createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import MapFigure from "../src/components/Geography/MapFigure";
import {
	UnitShell,
	geoQuizSessionRaw,
	geoQuizSettingFromSession,
} from "../src/components/Geography/GeographyProgress";
import type {
	GeographyMapData,
	GeographyMapSpec,
} from "../src/lib/geography/types";
import { readFileSync } from "node:fs";

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const firstSection = GEOGRAPHY_SECTIONS[0];
const firstUnit = GEOGRAPHY_UNIT_SUMMARIES[0];
// Externalized map pool object, loaded from the static-asset
// corpus exactly as the server loader reads it.
const mapData = JSON.parse(
	readFileSync("public/geography-content/map-data.json", "utf8"),
) as GeographyMapData;

test("geography host mapping and pairing", () => {
	expect(geographyHostForMainHost("paulpan.net")).toBe("geography.paulpan.net");
	expect(geographyHostForMainHost("panpaul.com")).toBe("geography.panpaul.com");
	expect(geographyHostForMainHost("example.com")).toBeNull();
	expect(isGeographyHost("geography.paulpan.net")).toBe(true);
	expect(isGeographyHost("geography.panpaul.com")).toBe(true);
	expect(isGeographyHost("paulpan.net")).toBe(false);
	expect(isGeographyServingHost("geography.panpaul.com")).toBe(true);
	expect(isGeographyServingHost("localhost:3100")).toBe(true);
	expect(isGeographyServingHost("study.paulpan.net")).toBe(false);
	expect(isGeographyServingHost("apologetics.paulpan.net")).toBe(false);
	expect(isAuthServingHost("geography.paulpan.net")).toBe(true);
	expect(surfaceForHost("geography.panpaul.com")).toBe("geography");
	expect(geographyHomeHref("geography.paulpan.net")).toBe("/");
	expect(geographyHomeHref("localhost:3100")).toBe("/geography");
	expect(mainSiteForHost("panpaul.com").geographyHref).toBe(
		"https://geography.panpaul.com",
	);
	expect(mainSiteForHost("geography.panpaul.com").domain).toBe("panpaul.com");
	// Sites Hub registry: domain-paired Geography entry.
	const surfaces = publicSurfacesForHost("panpaul.com");
	expect(surfaces.find((s) => s.label === "Geography")?.href).toBe(
		"https://geography.panpaul.com",
	);
});

test("geography Google SSO is inert and per-surface", () => {
	const env = {
		GOOGLE_CLIENT_ID: "study-id",
		GOOGLE_CLIENT_SECRET: "study-secret",
		APOLOGETICS_GOOGLE_CLIENT_ID: "apologetics-id",
		APOLOGETICS_GOOGLE_CLIENT_SECRET: "apologetics-secret",
	};
	// Another surface's credentials never enable geography.
	expect(googleCredentialsForHost("geography.paulpan.net", env)).toBeNull();
	expect(
		googleCredentialsForHost("geography.paulpan.net", {
			...env,
			GEOGRAPHY_GOOGLE_CLIENT_ID: "geography-id",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("geography.paulpan.net", {
			...env,
			GEOGRAPHY_GOOGLE_CLIENT_ID: "geography-id",
			GEOGRAPHY_GOOGLE_CLIENT_SECRET: "geography-secret",
		}),
	).toEqual({ clientId: "geography-id", clientSecret: "geography-secret" });
});

test("geography counts derive from the registry", () => {
	const counts = geographyCounts();
	expect(counts.units).toBe(GEOGRAPHY_UNIT_SUMMARIES.length);
	expect(counts.sections).toBe(GEOGRAPHY_SECTIONS.length);
	expect(counts.cards).toBe(
		GEOGRAPHY_UNIT_SUMMARIES.reduce((n, u) => n + u.cards, 0),
	);
	expect(counts.acceleratedUnits).toBeLessThanOrEqual(counts.units);
});

test("geography gates pass, mutations caught", () => {
	const out = execFileSync(
		"node",
		["scripts/geography-gates.mjs", "--self-test"],
		{ encoding: "utf8" },
	);
	expect(out).toContain("mutation self-test: all known-bad variants caught");
	expect(out).toContain("geography gates: PASS");
});

test("geography hosts serve hub at root, 404 other apps", async ({ request }) => {
	test.setTimeout(180_000);
	for (const host of ["geography.paulpan.net", "geography.panpaul.com"]) {
		const home = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(home.status(), host).toBe(200);
		const html = await home.text();
		expect(html).toContain("Geography");
		expect(html).toContain('content="noindex');
		// Chrome backlink pairs to the host's own Sites Hub.
		const domain = host.endsWith("panpaul.com") ? "panpaul.com" : "paulpan.net";
		expect(html).toContain(`https://${domain}/sites`);
		for (const route of [
			"/geography",
			"/dsa",
			"/recipes",
			"/quiz",
			"/apologetics",
			"/writing",
			"/destinations",
			"/system-design",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, { headers: { host } });
			expect(res.status(), `${host}${route}`).toBe(404);
		}
		// Auth + privacy serve on geography hosts.
		for (const route of ["/sign-in", "/privacy"]) {
			const res = await request.get(`${ORIGIN}${route}`, { headers: { host } });
			expect(res.status(), `${host}${route}`).toBe(200);
		}
		// Raw externalized corpus is never served publicly.
		const raw = await request.get(
			`${ORIGIN}/geography-content/${firstSection.slug}.json`,
			{ headers: { host } },
		);
		expect(raw.status(), `${host} raw corpus`).toBe(404);
		// Section/unit routes serve under /geography/*.
		const section = await request.get(
			`${ORIGIN}${geographySectionHref(firstSection)}`,
			{ headers: { host } },
		);
		expect(section.status(), `${host} section`).toBe(200);
		const unit = await request.get(`${ORIGIN}${geographyUnitHref(firstUnit)}`, {
			headers: { host },
		});
		expect(unit.status(), `${host} unit`).toBe(200);
	}
});

test("other hosts 404 geography paths; preview serves /geography", async ({
	request,
}) => {
	test.setTimeout(180_000);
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
		for (const route of [
			"/geography",
			geographySectionHref(firstSection),
			geographyUnitHref(firstUnit),
			"/api/geography-lecture/anything/short.mp4",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, { headers: { host } });
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
	const preview = await request.get(`${ORIGIN}/geography`, {
		headers: { host: "localhost:3100" },
	});
	expect(preview.status()).toBe(200);
	expect(await preview.text()).toContain("Geography");
});

test("geography unit page renders entry, maps, cards, quiz, practice, sources", async ({
	request,
}) => {
	const res = await request.get(`${ORIGIN}${geographyUnitHref(firstUnit)}`, {
		headers: { host: "geography.paulpan.net" },
	});
	expect(res.status()).toBe(200);
	const html = await res.text();
	expect(html).toContain("The short version");
	expect(html).toContain(firstUnit.title);
	// Study-form unit tab shell: Learn/Cards/Quiz/Practice tabs
	// render server-side; panels mount per tab on the client.
	expect(html).toContain("Learn");
	expect(html).toContain(`Cards (${firstUnit.cards})`);
	expect(html).toContain(`Quiz (${firstUnit.quiz})`);
	expect(html).toContain("Practice");
	expect(html).toContain("Sources");
	expect(html).toContain("Geography hub");
	if (firstUnit.maps > 0) {
		expect(html).toContain("geo-map-svg");
		expect(html).toContain("Attribution");
		expect(html).toContain("Projection");
		expect(html).toContain("Normalization");
		expect(html).toContain("Class breaks");
	}
	// No review-status disclosure anywhere on the page.
	const disclosure = new RegExp(
		["needs[- ]review", "not[- ]human[- ]reviewed", "AI-" + "generated"].join("|"),
		"i",
	);
	expect(disclosure.test(html)).toBe(false);
});

test("geography progress state is surface-scoped", async ({ request }) => {
	// Cross-surface sections 404 on geography hosts before auth.
	for (const section of ["apologetics", "big-ideas", "dsa"]) {
		const res = await request.get(`${ORIGIN}/api/state?section=${section}`, {
			headers: { host: "geography.paulpan.net" },
		});
		expect(res.status(), section).toBe(404);
	}
	// The geography key itself is served (401/503 signed out locally,
	// never 404).
	const own = await request.get(`${ORIGIN}/api/state?section=geography`, {
		headers: { host: "geography.paulpan.net" },
	});
	expect(own.status()).not.toBe(404);
	// Study hosts cannot read geography progress.
	const cross = await request.get(`${ORIGIN}/api/state?section=geography`, {
		headers: { host: "study.paulpan.net" },
	});
	expect(cross.status()).toBe(404);
	// Unsigned lecture media is never served.
	const media = await request.get(
		`${ORIGIN}/api/geography-lecture/${firstUnit.id}/short.mp4`,
		{ headers: { host: "geography.paulpan.net" } },
	);
	expect([403, 404]).toContain(media.status());
});

test("geography robots/sitemap: noindex surface pattern", async ({ request }) => {
	const robots = await request.get(`${ORIGIN}/robots.txt`, {
		headers: { host: "geography.paulpan.net" },
	});
	expect(robots.status()).toBe(200);
	const robotsText = await robots.text();
	expect(robotsText).not.toContain("sitemap");
	const sitemap = await request.get(`${ORIGIN}/sitemap.xml`, {
		headers: { host: "geography.paulpan.net" },
	});
	expect(await sitemap.text()).not.toContain("geography.paulpan.net");
	const apexSitemap = await request.get(`${ORIGIN}/sitemap.xml`, {
		headers: { host: "paulpan.net" },
	});
	expect(await apexSitemap.text()).not.toContain("geography");
});

test("quiz storage adapter round-trips the synced setting shape", () => {
	// Legacy partial session resumes at the first unanswered question.
	expect(
		JSON.parse(
			geoQuizSessionRaw(
				{ "geography.quiz.u1": JSON.stringify({ a: [2, null, 0], done: false }) },
				"u1",
				3,
			) ?? "{}",
		),
	).toEqual({ answers: [2, null, 0], position: 1, recorded: false });
	// Legacy complete + done: finished and recorded.
	expect(
		JSON.parse(
			geoQuizSessionRaw(
				{ "geography.quiz.u1": JSON.stringify({ a: [2, 1, 0], done: true }) },
				"u1",
				3,
			) ?? "{}",
		),
	).toEqual({ answers: [2, 1, 0], position: 3, recorded: true });
	// Complete but not done (answered last, never finished):
	// finished position, unrecorded, so completion still records.
	expect(
		JSON.parse(
			geoQuizSessionRaw(
				{ "geography.quiz.u1": JSON.stringify({ a: [2, 1, 0], done: false }) },
				"u1",
				3,
			) ?? "{}",
		).recorded,
	).toBe(false);
	// Saving writes the exact legacy {a, done} setting back;
	// done follows recorded, never mere completion.
	expect(
		geoQuizSettingFromSession(
			JSON.stringify({ answers: [2, 1, 0], position: 3, recorded: false }),
			3,
		),
	).toBe(JSON.stringify({ a: [2, 1, 0], done: false }));
	expect(
		geoQuizSettingFromSession(
			JSON.stringify({ answers: [null, null, null], position: 0, recorded: false }),
			3,
		),
	).toBe(JSON.stringify({ a: [null, null, null], done: false }));
	// Corrupt / empty settings start fresh.
	expect(geoQuizSessionRaw({}, "u1", 3)).toBeNull();
	expect(
		geoQuizSessionRaw({ "geography.quiz.u1": "not json" }, "u1", 3),
	).toBeNull();
});

test("unit tab shell renders Learn with the reading layer", () => {
	const html = renderToStaticMarkup(
		h(
			UnitShell,
			{
				unitId: firstUnit.id,
				cards: [{ front: "F", back: "B" }],
				quiz: [
					{
						question: "Q?",
						options: ["a", "b"],
						answerIndex: 0,
						explanation: "Because.",
					},
				],
				practice: [{ id: "practice-1", prompt: "Do it.", kind: "rubric" }],
				children: h("p", null, "Reading layer"),
			},
		),
	);
	expect(html).toContain('role="tablist"');
	expect(html).toContain("Learn");
	expect(html).toContain("Cards (1)");
	expect(html).toContain("Quiz (1)");
	expect(html).toContain("Practice");
	expect(html).toContain("Reading layer");
	expect(html).toContain("Mark unit complete");
});

test("quiz answers and card flips survive refresh (signed out)", async ({
	page,
}) => {
	// Full navigations of a map-heavy unit page (goto, reload,
	// hub + Back) plus hydration/state restore each time. The save
	// itself is synchronous localStorage; what flakes under parallel
	// suite load is page load/hydration time, so the budget matches
	// the 180s heavy tests in this file instead of the 30s default.
	// Assertions stay condition-based with explicit waits.
	test.setTimeout(180_000);
	const wait = { timeout: 30_000 };
	await page.goto(`${ORIGIN}${geographyUnitHref(firstUnit)}`);
	// Learn is the default tab (entry, lecture, maps, study).
	await expect(page.getByRole("tab", { name: "Learn" })).toHaveAttribute(
		"aria-selected",
		"true",
		wait,
	);
	await page.getByRole("tab", { name: /Quiz/ }).click();
	const firstOption = page.locator(".sf-quiz-option").first();
	await expect(firstOption).toBeEnabled(wait);
	await firstOption.click();
	await expect(page.locator(".sf-feedback").first()).toBeVisible(wait);
	await page.reload();
	// Session resumes at the first unanswered question.
	await page.getByRole("tab", { name: /Quiz/ }).click();
	await expect(
		page.getByText(`Question 2 of ${firstUnit.quiz}`),
	).toBeVisible(wait);
	// Finish the quiz: score shows and the recorded session
	// survives Back navigation.
	for (let i = 1; i < firstUnit.quiz; i++) {
		await page.locator(".sf-quiz-option").first().click();
		await page
			.getByRole("button", { name: /Next question|Finish quiz/ })
			.click();
	}
	await expect(
		page.getByText(new RegExp(`Score: \\d+ of ${firstUnit.quiz}`)),
	).toBeVisible(wait);
	// Card reveal by keyboard on the Cards tab.
	await page.getByRole("tab", { name: /Cards/ }).click();
	const reveal = page.getByRole("button", { name: "Reveal answer" });
	await reveal.focus();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("button", { name: "Known" })).toBeVisible(wait);
	// Back navigation keeps the recorded quiz session.
	await page.goto(`${ORIGIN}/geography`);
	await page.goBack();
	await page.getByRole("tab", { name: /Quiz/ }).click();
	await expect(
		page.getByText(new RegExp(`Score: \\d+ of ${firstUnit.quiz}`)),
	).toBeVisible(wait);
});

test("geography hub and unit have no horizontal overflow at 390px", async ({
	page,
}) => {
	// Same navigation budget as the quiz test above: two full page
	// loads of map-heavy pages under parallel suite load.
	test.setTimeout(180_000);
	await page.setViewportSize({ width: 390, height: 844 });
	for (const route of ["/geography", geographyUnitHref(firstUnit)]) {
		await page.goto(`${ORIGIN}${route}`);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow, route).toBeLessThanOrEqual(0);
	}
});

const baseMap: GeographyMapSpec = {
	id: "renderer-test",
	title: "Renderer test map",
	kind: "locator",
	dataSource: "Natural Earth 110m Admin 0 Countries",
	license: "Public domain",
	attribution: "Made with Natural Earth.",
	projection: "Equal Earth (equal-area), centred on 10°E",
	normalization: "None — locator highlight only",
	classBreaks: "None — no classified variable",
	claim: "Test claim.",
	highlightRegions: ["Turkey", "Luxembourg"],
	pointMarkers: ["Singapore"],
	displayNames: { Turkey: "Türkiye" },
	altText: "Authored alt text naming Türkiye, Luxembourg and Singapore.",
	boundaryNote: "Authored boundary note.",
	accessibility: "Authored accessibility note.",
};

test("geography renderer consumes pointMarkers/displayNames/altText/boundary/accessibility", () => {
	const html = renderToStaticMarkup(
		createElement(MapFigure, { map: baseMap, mapData }),
	);
	// Equal Earth spec renders Equal Earth, stated honestly.
	expect(html).toContain("Spec: Equal Earth (equal-area), centred on 10°E");
	expect(html).toContain("Rendered: Equal Earth (equal-area), centred on 10°E");
	expect(html).not.toContain("rendered: Natural Earth");
	// Join key Turkey displays as Türkiye everywhere.
	expect(html).toContain("Türkiye");
	expect(html).not.toContain(">Turkey<");
	// Authored fields reach the reader / assistive tech.
	expect(html).toContain("Authored alt text naming Türkiye");
	expect(html).toContain("Authored boundary note.");
	expect(html).toContain("Authored accessibility note.");
	// Explicit point marker + small-polygon Luxembourg both get
	// labelled markers listed in the caption.
	expect(html).toContain("geo-map-point");
	expect(html).toContain("Singapore");
	expect(html).toContain("Point markers");
	expect(html).toContain("Luxembourg");
});

test("geography renderer: schematic value-1 categories are not bars", () => {
	const html = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				kind: "diagram",
				projection: "Schematic diagram — no geographic projection",
				highlightRegions: [],
				pointMarkers: [],
				chartData: [
					{ label: "Core positions", value: 1, unit: "schematic category — not a magnitude" },
					{ label: "Periphery positions", value: 1, unit: "schematic category — not a magnitude" },
				],
			},
		}),
	);
	expect(html).toContain("geo-category-list");
	expect(html).toContain("Core positions");
	expect(html).not.toContain("geo-chart-bar");
	expect(html).not.toContain("geo-map-svg");
});

test("geography renderer: unmatched highlight fails instead of dropping", () => {
	expect(() =>
		renderToStaticMarkup(
			createElement(MapFigure, {
				mapData,
				map: { ...baseMap, highlightRegions: ["Atlantis"] },
			}),
		),
	).toThrow(/does not resolve/);
	expect(() =>
		renderToStaticMarkup(
			createElement(MapFigure, {
				mapData,
				map: { ...baseMap, pointMarkers: ["Atlantis"] },
			}),
		),
	).toThrow(/does not resolve/);
});

test("geography renderer: Albers spec renders Albers with stated parameters", () => {
	const html = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				projection: "Africa Albers Equal Area (equal-area)",
				highlightRegions: ["Kenya", "Nigeria"],
				pointMarkers: [],
				displayNames: {},
			},
		}),
	);
	expect(html).toContain("Rendered: Albers equal-area conic");
	expect(html).toContain("standard parallels");
});

test("geography renderer: boundary overlay dashed/hatch, honest de facto caption", () => {
	const html = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				highlightRegions: ["Somalia", "Ukraine", "India"],
				pointMarkers: [],
				displayNames: {},
			},
		}),
	);
	// Contested polygons hatch + dashed outline; claim lines dashed;
	// the Kashmir line of control is dash-dot, never claim-line style
	// or caption (round-8 boundary geometry/style must-fix).
	expect(html).toContain("geo-map-contested");
	expect(html).toContain("geo-map-claim-line");
	expect(html).toContain("geo-map-control-line");
	expect(html).toContain("Dash-dot line in frame");
	expect(html).toContain("a line of control, not a claim line");
	expect(html).toContain("ca96624a");
	expect(html).toContain("Rendered boundaries");
	expect(html).toContain("Western Sahara");
	expect(html).toContain("Somaliland");
	expect(html).toContain("Kashmir Line of Control");
	expect(html).toContain("Crimea claim line");
	expect(html).toContain("schematic at this scale, not surveyed boundaries");
	expect(html).toContain("implies no opinion on legal status");
	expect(html).toContain("de facto depiction");
	expect(html).toContain("no United Nations");
	expect(html).toContain("Crimea fill override");
	expect(html).not.toContain("cartographic presentation as the reference");
	expect(html).not.toContain("boundary policy A");
	// Somaliland inherits Somalia's highlight (recognised boundary).
	expect(html).toMatch(/Somaliland \(contested status/);
});

test("geography renderer: choropleth shades joined values, absent data stays locator", () => {
	const shaded = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				kind: "choropleth",
				highlightRegions: ["Kenya", "Nigeria", "Egypt"],
				pointMarkers: [],
				displayNames: {},
				chartData: [
					{ label: "Kenya", value: 10, unit: "per 1,000" },
					{ label: "Nigeria", value: 40, unit: "per 1,000" },
				],
			},
		}),
	);
	expect(shaded).toContain("geo-map-choropleth");
	expect(shaded).toContain("Choropleth shading is drawn only for the 2 places");
	expect(shaded).toContain("Highlighted but unshaded (no value in the spec");
	expect(shaded).toContain("Egypt");

	const absent = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				kind: "choropleth",
				highlightRegions: ["Kenya"],
				pointMarkers: [],
				displayNames: {},
				chartData: [{ label: "Regional average", value: 10, unit: "per 1,000" }],
			},
		}),
	);
	expect(absent).not.toContain("geo-map-choropleth");
	expect(absent).toContain("no shading is drawn and none is invented");
});

test("geography renderer: flow arcs only from structured endpoints", () => {
	const arcs = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				kind: "flow",
				highlightRegions: ["Kenya", "Nigeria"],
				pointMarkers: [],
				displayNames: {},
				chartData: [{ label: "Kenya → Nigeria", value: 5, unit: "million people" }],
			},
		}),
	);
	expect(arcs).toContain("geo-map-flow");
	expect(arcs).toContain("Flow arcs are drawn for the 1 origin-destination");

	const absent = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				kind: "flow",
				highlightRegions: ["Kenya"],
				pointMarkers: [],
				displayNames: {},
				chartData: [{ label: "Migrant stock", value: 5, unit: "million people" }],
			},
		}),
	);
	expect(absent).not.toContain("geo-map-flow\"");
	expect(absent).toContain("no flow arcs are drawn and none are invented from prose");
});

test("geography renderer: proportional symbols for cartogram spec, true inset zoom", () => {
	const html = renderToStaticMarkup(
		createElement(MapFigure, {
			mapData,
			map: {
				...baseMap,
				kind: "diagram",
				title: "Population cartogram (territory scaled by population)",
				normalization: "territory area proportional to population count",
				highlightRegions: ["India", "China", "Brazil"],
				pointMarkers: ["Singapore"],
				displayNames: {},
				chartData: [
					{ label: "India", value: 1450, unit: "million people" },
					{ label: "China", value: 1410, unit: "million people" },
					{ label: "Brazil", value: 216, unit: "million people" },
				],
			},
		}),
	);
	expect(html).toContain("geo-map-proportional");
	expect(html).toContain("Territory is not rescaled");
	// Singapore point marker on a world frame gets an enlarged inset.
	expect(html).toContain("geo-map-inset");
	expect(html).toContain("Inset: enlarged, not to main scale");
});
