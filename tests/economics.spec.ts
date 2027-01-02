import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
	economicsHomeHref,
	economicsHostForMainHost,
	isAuthServingHost,
	isEconomicsHost,
	isEconomicsServingHost,
	isStudyServingHost,
	mainSiteForHost,
	parentSiteForHost,
	surfaceForHost,
} from "../src/lib/study/hosts";
import { googleCredentialsForHost } from "../src/lib/study/google-credentials";
import {
	ECONOMICS_SECTIONS,
	LIVE_ECONOMICS_SECTIONS,
	economicsSectionRoute,
} from "../src/lib/economics/sections";
import { ECONOMICS_CONTENT_PIN, ECONOMICS_COUNTS } from "../src/lib/economics/manifest";
import type { EconomicsSectionContent } from "../src/lib/economics/unit-data";
import { citationReport } from "../src/lib/study/citations";
import { parseLectureKey } from "../src/lib/study/lecture-logic";
import { parseMetadataKey } from "../src/lib/study/lectures";
// Section corpora ship as static assets (public/economics-content/),
// loaded server-side via the ASSETS binding — never imported.
const loadSection = (nn: string): EconomicsSectionContent =>
  JSON.parse(
    readFileSync(
      join(process.cwd(), `public/economics-content/section-${nn}.json`),
      "utf8",
    ),
  );
const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
// Registry order (§§1–16); every section is live.
const LIVE_CONTENT = ECONOMICS_SECTIONS.map((section) =>
	loadSection(String(section.number).padStart(2, "0")),
);

test("host mapping: economics pair, pairing, auth surface", () => {
	expect(economicsHostForMainHost("paulpan.net")).toBe(
		"economics.paulpan.net",
	);
	expect(economicsHostForMainHost("panpaul.com")).toBe(
		"economics.panpaul.com",
	);
	expect(economicsHostForMainHost("example.com")).toBeNull();
	expect(isEconomicsHost("economics.paulpan.net")).toBe(true);
	expect(isEconomicsHost("economics.panpaul.com")).toBe(true);
	expect(isEconomicsHost("study.paulpan.net")).toBe(false);
	expect(isEconomicsServingHost("economics.paulpan.net")).toBe(true);
	expect(isEconomicsServingHost("paulpan.net")).toBe(false);
	expect(isEconomicsServingHost("study.paulpan.net")).toBe(false);
	expect(isEconomicsServingHost("localhost:3100")).toBe(true);
	expect(isStudyServingHost("economics.paulpan.net")).toBe(false);
	expect(isAuthServingHost("economics.panpaul.com")).toBe(true);
	expect(surfaceForHost("economics.paulpan.net")).toBe("economics");
	expect(economicsHomeHref("economics.paulpan.net")).toBe("/");
	expect(economicsHomeHref("localhost:3100")).toBe("/economics");
	expect(mainSiteForHost("paulpan.net").economicsHref).toBe(
		"https://economics.paulpan.net",
	);
	expect(mainSiteForHost("panpaul.com").economicsHref).toBe(
		"https://economics.panpaul.com",
	);
	expect(mainSiteForHost("economics.panpaul.com").domain).toBe("panpaul.com");
	expect(parentSiteForHost("economics.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com/sites",
		hubLabel: "Sites Hub",
	});
});

test("google credentials: ECON prefix, inert until both set, never shared", () => {
	const env = {
		GOOGLE_CLIENT_ID: "study-id",
		GOOGLE_CLIENT_SECRET: "study-secret",
		ECON_GOOGLE_CLIENT_ID: "econ-id",
	};
	// Only the client ID set: SSO stays off on economics hosts and
	// never falls back to the Study pair.
	expect(googleCredentialsForHost("economics.paulpan.net", env)).toBeNull();
	expect(
		googleCredentialsForHost("economics.panpaul.com", {
			...env,
			ECON_GOOGLE_CLIENT_SECRET: "econ-secret",
		}),
	).toEqual({ clientId: "econ-id", clientSecret: "econ-secret" });
	expect(googleCredentialsForHost("study.paulpan.net", env)).toEqual({
		clientId: "study-id",
		clientSecret: "study-secret",
	});
});

test("registry: 16 sections, all live, manifest counts derived", () => {
	expect(ECONOMICS_SECTIONS).toHaveLength(16);
	expect(LIVE_ECONOMICS_SECTIONS.map((s) => s.number)).toEqual([
			1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
		]);
		expect(ECONOMICS_CONTENT_PIN.counts.units).toBe(207);
	const slugs = new Set(ECONOMICS_SECTIONS.map((s) => s.slug));
	expect(slugs.size).toBe(16);
	LIVE_ECONOMICS_SECTIONS.forEach((section, i) => {
		const content = LIVE_CONTENT[i];
		const counts = ECONOMICS_COUNTS[section.number];
		expect(counts, section.id).toBeTruthy();
		expect(counts.units).toBe(content.UNITS.length);
		expect(counts.cards).toBe(content.CARDS.length);
		expect(counts.quiz).toBe(content.QUIZ.length);
		expect(counts.practice).toBe(content.PRACTICE.length);
		expect(counts.sources).toBe(content.SOURCES.length);
		expect(counts.acceleratedUnits).toBe(
			content.UNITS.filter((u) => u.accelerated).length,
		);
		// Every live unit carries the entry layer and a code.
		for (const unit of content.UNITS) {
			expect(unit.entry?.plainAnswer, unit.id).toBeTruthy();
			expect(unit.code, unit.id).toMatch(/^\d+\.\d+$/);
			expect(unit.readingSections?.length, unit.id).toBeGreaterThan(0);
		}
	});
});

test("citations: every item cited or synthesis, per-section registry", () => {
	LIVE_ECONOMICS_SECTIONS.forEach((section, i) => {
		const content = LIVE_CONTENT[i];
		const items = [
			...content.UNITS.flatMap((u) => [
				...u.notes.map((n, j) => ({ ...n, label: `${u.id} note ${j}` })),
				...u.tradeoffs.map((n, j) => ({
					...n,
					label: `${u.id} tradeoff ${j}`,
				})),
				...u.pitfalls.map((n, j) => ({ ...n, label: `${u.id} pitfall ${j}` })),
			]),
			...content.CARDS.map((c) => ({ ...c, label: `card ${c.id}` })),
			...content.QUIZ.map((q) => ({ ...q, label: `quiz ${q.id}` })),
			...content.PRACTICE.map((p) => ({ ...p, label: `practice ${p.id}` })),
		];
		const report = citationReport(
			[{ name: section.id, items }],
			{
				registry: content.SOURCES.map((s) => ({ ...s, url: s.url ?? "" })),
				allowMissingUrl: true,
				minSynthesisLength: 1,
			},
		);
		expect(report.errors, section.id).toEqual([]);
		expect(report.total).toBe(items.length);
	});
});

test("quiz cueing: correct answer not uniquely longest/shortest", () => {
	for (const content of LIVE_CONTENT) {
		let longest = 0;
		let shortest = 0;
		for (const q of content.QUIZ) {
			const lengths = q.options.map((o) => o.length);
			const correct = lengths[q.correct];
			if (correct === Math.max(...lengths) && lengths.filter((l) => l === correct).length === 1)
				longest++;
			if (correct === Math.min(...lengths) && lengths.filter((l) => l === correct).length === 1)
				shortest++;
		}
		expect(longest / content.QUIZ.length).toBeLessThan(0.4);
		expect(shortest / content.QUIZ.length).toBeLessThan(0.4);
	}
});

test("no disclosure wording in economics data or components", () => {
	const pattern =
		/needs-review|not-human-reviewed|not-yet-owner-reviewed|ai-generated|ai-drafted/i;
	const dirs = [
		"src/lib/economics",
		"src/components/Economics",
		"src/app/economics",
		"public/economics-content",
	];
	for (const dir of dirs) {
		for (const file of readdirSync(dir, { recursive: true }) as string[]) {
			if (!/\.(ts|tsx|json)$/.test(file)) continue;
			const text = readFileSync(join(dir, file), "utf8");
			expect(pattern.test(text), `${dir}/${file}`).toBe(false);
		}
	}
	// Gate fires on known-bad input.
	expect(pattern.test("this was AI-drafted")).toBe(true);
});

test("lecture whitelist: economics sections parse, others do not", () => {
	expect(
		parseLectureKey("econ-micro-theory", "models-optimisation-equilibrium", "short.mp4")?.key,
	).toBe("lectures/econ-micro-theory/models-optimisation-equilibrium/short.mp4");
	expect(
			parseLectureKey("econ-econometrics", "x", "short.mp4")?.key,
		).toBe("lectures/econ-econometrics/x/short.mp4");
		expect(parseLectureKey("econ-not-a-section", "x", "short.mp4")).toBeNull();
	expect(
		parseMetadataKey("lectures/econ-macroeconomics/some-unit/metadata.json"),
	).toEqual({
		kind: "lecture",
		section: "econ-macroeconomics",
		unitId: "some-unit",
		key: "lectures/econ-macroeconomics/some-unit/metadata.json",
	});
});

test("host matrix: economics hosts serve hub/sections, cross-host 404", async ({
	request,
}) => {
	for (const host of ["economics.paulpan.net", "economics.panpaul.com"]) {
		const home = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(home.status(), host).toBe(200);
		const html = await home.text();
		expect(html, host).toContain("Economics &amp; Finance");
		expect(html, host).toContain('name="robots" content="noindex, nofollow"');
		// All 16 sections listed and linked (Waves 2–3 live).
		expect(html, host).not.toContain("Coming in Wave");
		expect(html, host).toContain("/economics/econometrics-causal-inference");
		expect(html, host).toMatch(/207(<!-- -->)? units/);
		for (const section of LIVE_ECONOMICS_SECTIONS) {
			const res = await request.get(
				`${ORIGIN}${economicsSectionRoute(section)}`,
				{ headers: { host } },
			);
			expect(res.status(), `${host} ${section.slug}`).toBe(200);
		}
		// Other apps' paths 404 on economics hosts.
		for (const route of ["/system-design", "/recipes", "/apologetics", "/quiz"]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
		// Auth surface serves (email/password; Google inert).
		const signIn = await request.get(`${ORIGIN}/sign-in`, {
			headers: { host },
		});
		expect(signIn.status(), `${host}/sign-in`).toBe(200);
		expect(await signIn.text(), host).toContain("Economics");
		const privacy = await request.get(`${ORIGIN}/privacy`, {
			headers: { host },
		});
		expect(privacy.status(), `${host}/privacy`).toBe(200);
		expect(await privacy.text(), host).toContain("Economics");
	}
	// Economics paths 404 on main and study hosts.
	for (const host of ["paulpan.net", "panpaul.com", "study.paulpan.net", "cooking.paulpan.net"]) {
		for (const route of [
			"/economics",
			"/economics/macroeconomics",
			"/api/state?section=econ-macroeconomics",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
});

test("hub pairing: main hosts link economics on their own domain, footer does not", async ({
	request,
}) => {
	for (const [host, href] of [
		["paulpan.net", "https://economics.paulpan.net"],
		["panpaul.com", "https://economics.panpaul.com"],
	] as const) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		// Homepage surfaces section, domain-paired; footer excluded.
		expect(home.split(`href="${href}"`).length - 1, host).toBeGreaterThanOrEqual(1);
		const other =
			href === "https://economics.paulpan.net"
				? "https://economics.panpaul.com"
				: "https://economics.paulpan.net";
		expect(home, host).not.toContain(`href="${other}"`);
		const sites = await (
			await request.get(`${ORIGIN}/sites`, { headers: { host } })
		).text();
		expect(sites, host).toContain(`href="${href}"`);
		expect(sites, host).toContain("Economics &amp; Finance");
	}
});

test("signed-out walk: hub, section, entry, formula, quiz persistence, phone", async ({
	page,
}) => {
	test.setTimeout(420_000);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/economics`);
	await expect(
		page.getByRole("heading", { name: "Economics & Finance", exact: true }),
	).toBeVisible({ timeout: 60_000 });
	await expect(
		page.locator('a[href="/economics/econometrics-causal-inference"]:visible').first(),
	).toBeVisible({ timeout: 60_000 });

	await page
		.locator(
			'a[href="/economics/mathematical-methods-microeconomic-theory"]:visible',
		)
		.last()
		.click();
	await page.getByRole("tab", { name: "Learn" }).click({ timeout: 180_000 });
	await expect(page.getByText("Learn — units in order")).toBeVisible({ timeout: 60_000 });

	// Open the first unit: entry layer, lecture empty state, formulas.
	await page.locator(".study-unit-link").first().click();
	await expect(page.getByText("Why this matters:")).toBeVisible({ timeout: 60_000 });
	await expect(page.getByText("The plain answer:")).toBeVisible({ timeout: 60_000 });
	await expect(page.getByText("Do not claim")).toBeVisible({ timeout: 60_000 });
	await expect(
		page.getByText(/Lecture video for this unit is not available yet|Loading lecture/),
	).toBeVisible({ timeout: 60_000 });
	await expect(page.locator(".econ-entry")).toBeVisible({ timeout: 60_000 });

	// Phone width: no horizontal overflow.
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth,
	);
	expect(overflow).toBeLessThanOrEqual(1);

	// Quiz: answer one question, reload, session resumes.
	await page.goto(
		`${ORIGIN}/economics/mathematical-methods-microeconomic-theory?tab=quiz`,
	);
	await expect(page.getByText(/Question 1\//)).toBeVisible({ timeout: 60_000 });
	await page.locator(".study-quiz-option").first().click();
	await expect(page.locator(".study-feedback")).toBeVisible({ timeout: 60_000 });
	await page.reload();
	await expect(page.getByText(/Question 1\//)).toBeVisible({ timeout: 60_000 });
	await expect(page.locator(".study-feedback")).toBeVisible({ timeout: 60_000 });

	// Cards render signed-out.
	await page.goto(
		`${ORIGIN}/economics/mathematical-methods-microeconomic-theory?tab=cards`,
	);
	await expect(page.locator(".study-card-front")).toBeVisible({ timeout: 60_000 });
});

test("economics externalized pin agrees and raw corpus 404s", async ({ request }) => {
	expect(ECONOMICS_CONTENT_PIN.counts.units).toBe(
		Object.values(ECONOMICS_COUNTS).reduce((n, c) => n + c.units, 0),
	);
	const raw = await request.get(`${ORIGIN}/economics-content/section-01.json`);
	expect(raw.status()).toBe(404);
	const rawRubrics = await request.get(
		`${ORIGIN}/economics-content/section-01-rubrics.json`,
	);
	expect(rawRubrics.status()).toBe(404);
});
