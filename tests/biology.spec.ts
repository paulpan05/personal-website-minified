import { expect, test } from "@playwright/test";
import { BIOLOGY_UNITS } from "../src/lib/biology/data";
import {
	BIOLOGY_COUNTS,
	BIOLOGY_PLANS,
	BIOLOGY_SECTION_LIST,
} from "../src/lib/biology/registry";
import {
	biologyBaseHref,
	biologyHostForMainHost,
	isAuthServingHost,
	isBiologyHost,
	isBiologyServingHost,
	mainSiteForHost,
} from "../src/lib/study/hosts";
import { publicSurfacesForHost } from "../src/lib/surfaces";
import { googleCredentialsForHost } from "../src/lib/study/google-credentials";
import {
	isAssessmentSection,
	isStudySection,
	NAV_ENTRIES,
} from "../src/lib/study/sections";

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const firstSection = BIOLOGY_SECTION_LIST.find((s) => s.units.length > 0)!;
const firstUnit = firstSection.units[0];

test("biology host mapping and registry derivation", () => {
	expect(biologyHostForMainHost("paulpan.net")).toBe("biology.paulpan.net");
	expect(biologyHostForMainHost("panpaul.com")).toBe("biology.panpaul.com");
	expect(biologyHostForMainHost("example.com")).toBeNull();
	expect(isBiologyHost("biology.paulpan.net")).toBe(true);
	expect(isBiologyHost("paulpan.net")).toBe(false);
	expect(isBiologyServingHost("study.paulpan.net")).toBe(false);
	expect(isBiologyServingHost("localhost:3100")).toBe(true);
	expect(isAuthServingHost("biology.panpaul.com")).toBe(true);
	expect(biologyBaseHref("biology.paulpan.net")).toBe("/");
	expect(biologyBaseHref("localhost:3100")).toBe("/biology");
	expect(mainSiteForHost("biology.panpaul.com").biologyHref).toBe(
		"https://biology.panpaul.com",
	);
	// Sites Hub listing, domain-paired; never main nav.
	expect(
		publicSurfacesForHost("panpaul.com").find((s) => s.label === "Biology")
			?.href,
	).toBe("https://biology.panpaul.com");
	expect(NAV_ENTRIES.some((e) => e.id === "biology")).toBe(false);
	expect(isStudySection("biology")).toBe(false);
	expect(isAssessmentSection("biology")).toBe(true);
	// Counts/plans derive from content, never hardcoded.
	expect(BIOLOGY_COUNTS.units).toBe(BIOLOGY_UNITS.length);
	expect(BIOLOGY_PLANS.normal.units.length).toBe(BIOLOGY_UNITS.length);
	expect(BIOLOGY_PLANS.accelerated.units.every((u) => u.core)).toBe(true);
	// Google SSO inert until BIOLOGY_GOOGLE_* both set, never shared.
	expect(googleCredentialsForHost("biology.paulpan.net", {})).toBeNull();
	expect(
		googleCredentialsForHost("biology.paulpan.net", {
			GOOGLE_CLIENT_ID: "study-id",
			GOOGLE_CLIENT_SECRET: "study-secret",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("biology.paulpan.net", {
			BIOLOGY_GOOGLE_CLIENT_ID: "bio-id",
			BIOLOGY_GOOGLE_CLIENT_SECRET: "bio-secret",
		}),
	).toEqual({ clientId: "bio-id", clientSecret: "bio-secret" });
});

test("biology hub, section, and unit render on biology hosts", async ({
	request,
}) => {
	for (const host of ["biology.paulpan.net", "biology.panpaul.com"]) {
		const hub = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(hub.status(), host).toBe(200);
		const hubHtml = await hub.text();
		expect(hubHtml).toContain("Biology");
		expect(hubHtml).toContain(firstSection.title.replace(/&/g, "&amp;"));
		expect(hubHtml).toContain('name="robots" content="noindex');
		// Domain-paired Sites Hub backlink.
		const domain = host.replace("biology.", "");
		expect(hubHtml).toContain(`https://${domain}/sites`);

		const section = await request.get(`${ORIGIN}/${firstSection.id}`, {
			headers: { host },
		});
		expect(section.status(), `${host} section`).toBe(200);
		expect(await section.text()).toContain(firstUnit.title.replace(/&/g, "&amp;"));

		const unit = await request.get(
			`${ORIGIN}/${firstSection.id}/${firstUnit.id}`,
			{ headers: { host } },
		);
		expect(unit.status(), `${host} unit`).toBe(200);
		const unitHtml = await unit.text();
		expect(unitHtml).toContain(firstUnit.title.replace(/&/g, "&amp;"));
		expect(unitHtml).toContain("Start here");
		expect(unitHtml).toContain("Flashcards");
		expect(unitHtml).toContain("Quiz");
		expect(unitHtml).toContain("Practice");
		expect(unitHtml).toContain("<svg");
	}
});

test("biology preview routes render on dev hosts", async ({ page }) => {
	await page.goto(`${ORIGIN}/biology`);
	await expect(page.getByRole("heading", { name: "Biology", exact: true })).toBeVisible();
	await page.goto(`${ORIGIN}/biology/${firstSection.id}/${firstUnit.id}`);
	await expect(
		page.getByRole("heading", { name: firstUnit.title }),
	).toBeVisible();
});

test("host guards both ways", async ({ request }) => {
	// Biology routes 404 on main/study/etch hosts.
	for (const host of ["paulpan.net", "panpaul.com", "study.paulpan.net", "etch.paulpan.net"]) {
		for (const path of [
			"/biology",
			`/biology/${firstSection.id}/${firstUnit.id}`,
		]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
	}
	// Other apps' paths 404 on biology hosts; unknown section/unit 404.
	for (const path of [
		"/recipes",
		"/apologetics",
		"/system-design",
		"/no-such-section",
		`/${firstSection.id}/no-such-unit`,
	]) {
		const res = await request.get(`${ORIGIN}${path}`, {
			headers: { host: "biology.paulpan.net" },
		});
		expect(res.status(), `biology${path}`).toBe(404);
	}
	// State API surface-scoped: biology key only on biology hosts.
	const cross = await request.get(`${ORIGIN}/api/state?section=biology`, {
		headers: { host: "study.paulpan.net" },
	});
	expect(cross.status()).toBe(404);
	const main = await request.get(`${ORIGIN}/api/state?section=biology`, {
		headers: { host: "paulpan.net" },
	});
	expect(main.status()).toBe(404);
	// Lecture API: unknown media 404s even on biology hosts.
	const lecture = await request.get(
		`${ORIGIN}/api/biology-lecture/${firstSection.id}/${firstUnit.id}/short.mp4`,
		{ headers: { host: "biology.paulpan.net" } },
	);
	expect(lecture.status()).toBe(404);
});

test("quiz session survives refresh", async ({ page }) => {
	await page.goto(`${ORIGIN}/biology/${firstSection.id}/${firstUnit.id}`);
	const quiz = page.locator('[aria-label="Quiz"]');
	await expect(quiz).toBeVisible();
	const firstOption = quiz.locator(".biology-quiz-options button").first();
	await firstOption.click();
	await expect(quiz.getByText(/Correct\.|Not quite\./)).toBeVisible();
	await page.reload();
	const quizAfter = page.locator('[aria-label="Quiz"]');
	await expect(quizAfter.getByText(/Correct\.|Not quite\./)).toBeVisible();
	await expect(
		quizAfter.getByRole("button", { name: /Next question|Finish quiz/ }),
	).toBeVisible();
});

test("biology unit has no horizontal overflow at 390px", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/biology/${firstSection.id}/${firstUnit.id}`);
	await expect(
		page.getByRole("heading", { name: firstUnit.title }),
	).toBeVisible();
	const overflow = await page.evaluate(
		() =>
			document.documentElement.scrollWidth -
			document.documentElement.clientWidth,
	);
	expect(overflow).toBeLessThanOrEqual(0);
	await page.goto(`${ORIGIN}/biology`);
	const hubOverflow = await page.evaluate(
		() =>
			document.documentElement.scrollWidth -
			document.documentElement.clientWidth,
	);
	expect(hubOverflow).toBeLessThanOrEqual(0);
});
