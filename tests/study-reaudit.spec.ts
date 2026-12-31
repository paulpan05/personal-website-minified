import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { signInErrorMessage } from "../src/lib/study/auth-errors";
import { GPU_PLATFORM_TABLES } from "../src/lib/study/gpu/platform-tables";
import { destinationHref } from "../src/lib/study/last-visit";
import { sectionPageTitle } from "../src/lib/study/page-meta";
import { latestAttempt } from "../src/lib/study/quiz-history";
import {
	EXACT_SOURCE_URLS,
	PUBLISHER_SOURCE_URLS,
	linkReferenceSource,
} from "../src/lib/study/reference-sources";
import { SOURCE_REGISTRY } from "../src/lib/study/sources";
import { UNITS as AI_UNITS } from "../src/lib/study/ai-engineering/content";
import { UNITS as MOBILE_UNITS } from "../src/lib/study/mobile/content";

// Signed-out learner defects (re-audit, Dec 31 2026).

const ORIGIN = "http://localhost:3100";
test("last-visit hrefs carry the exact destination", () => {
	expect(
		destinationHref({ section: "mobile", tab: "learn", unit: "u1" }),
	).toBe("/mobile?tab=learn&unit=u1");
	expect(destinationHref({ section: "dsa", tab: "quiz", scope: "u2" })).toBe(
		"/dsa?tab=quiz&scope=u2",
	);
	expect(
		destinationHref({ section: "library", family: "sorting", language: "cpp" }),
	).toBe("/library?family=sorting&language=cpp");
	expect(
		destinationHref({
			section: "gpu-platforms",
			family: "synchronization",
			platform: "hip",
		}),
	).toBe("/gpu/platforms?family=synchronization&platform=hip");
	expect(
		destinationHref({ section: "dsa", tab: "practice", item: "x/../y" }),
	).toBe("/dsa/practice/x%2F..%2Fy");
});

test("sign-in errors are labelled by code", () => {
	expect(signInErrorMessage("access_denied")).toContain("cancelled");
	expect(signInErrorMessage("account_not_linked")).toContain("linked");
	for (const code of ["TOKEN_EXPIRED", "INVALID_TOKEN", "invalid_token"])
		expect(signInErrorMessage(code)).toContain("verification failed");
	for (const code of ["access_denied", "state_mismatch", "invalid_code"])
		expect(signInErrorMessage(code)).not.toContain("verification");
	expect(signInErrorMessage(null)).toBe("");
});

test("latest quiz attempt wins in either storage order", () => {
	const older = { created_at: "2026-01-01T00:00:00.000Z", score: 1 };
	const newer = { created_at: "2026-02-01T00:00:00.000Z", score: 2 };
	expect(latestAttempt([older, newer])).toBe(newer);
	expect(latestAttempt([newer, older])).toBe(newer);
	expect(latestAttempt([])).toBeUndefined();
});

test("reference source links only reuse registered URLs", () => {
	const registered = new Set(SOURCE_REGISTRY.map((s) => s.url));
	for (const url of [
		...Object.values(EXACT_SOURCE_URLS),
		...PUBLISHER_SOURCE_URLS.map(([, u]) => u),
	])
		expect(registered.has(url), url).toBe(true);
	const unlinked = new Set(
		Object.values(GPU_PLATFORM_TABLES)
			.flatMap((family) => Object.values(family))
			.flatMap((table) => table.entry.sources)
			.filter((source) => !linkReferenceSource(source)),
	);
	// The only GPU documents the repo holds no URL for.
	expect([...unlinked].sort()).toEqual([
		"AMD ROCm documentation — RCCL collectives (official)",
		"AMD ROCm documentation — rocprofv3 (ROCprofiler-SDK, official)",
		"Apple Metal Feature Set Tables (official; family-dependent availability)",
	]);
	expect(linkReferenceSource("pkg.go.dev/slices: BinarySearch")?.url).toBe(
		"https://pkg.go.dev/slices",
	);
	expect(linkReferenceSource("libstdc++ 13 headers")).toBeNull();
});

test("titles use proper names, never title-cased slugs", () => {
	for (const [platform, label] of [
		["cuda", "CUDA"],
		["webgpu", "WebGPU"],
		["directx", "Direct3D"],
		["opencl-sycl", "SYCL"],
	])
		expect(
			sectionPageTitle("GPU Platforms", {
				family: "synchronization",
				platform,
			}),
		).toContain(`— ${label} —`);
	for (const [label, units] of [
		["AI Engineering", AI_UNITS],
		["Mobile", MOBILE_UNITS],
	] as const)
		for (const unit of units)
			expect(
				sectionPageTitle(label, { tab: "learn", unit: unit.id }, units),
			).toContain(unit.title);
});

test("dead citation identifiers are gone from the source tree", () => {
	const dead = [
		"2043556.2043563",
		"3035918.3035963",
		"14472-6_8",
		"86df7dcfd896fcaf2674f757a155a3e6",
	];
	const hits: string[] = [];
	const walk = (dir: string) => {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const path = join(dir, entry.name);
			if (entry.isDirectory()) walk(path);
			else {
				const text = readFileSync(path, "utf8");
				for (const id of dead)
					if (text.includes(id)) hits.push(`${path}: ${id}`);
			}
		}
	};
	walk("src");
	walk("scripts");
	expect(hits).toEqual([]);
});

test("hub Continue and section card return to the exact place", async ({
	page,
}) => {
	test.setTimeout(90_000);
	// The hub renders at "/" on study hosts only. Keep the browser on
	// localhost (same storage) and fetch just that document with the
	// study Host header.
	await page.route(`${ORIGIN}/`, async (route) => {
		const response = await route.fetch({
			headers: { ...route.request().headers(), host: "study.paulpan.net" },
		});
		await route.fulfill({ response });
	});
	const unit = MOBILE_UNITS[2];
	const visits: Array<[string, string]> = [
		[`/mobile?tab=learn&unit=${unit.id}`, "Mobile"],
		[`/mobile?tab=quiz&scope=${unit.id}`, "Mobile"],
		["/library?family=sorting&language=go", "Language Library"],
		["/gpu/platforms?family=synchronization&platform=hip", "GPU Platforms"],
		["/dsa/practice/dsa-ex-doubling-ledger", "Data Structures & Algorithms"],
	];
	for (const [path, label] of visits) {
		await page.goto(`${ORIGIN}${path}`);
		await expect
			.poll(() =>
				page.evaluate(() => localStorage.getItem("study:last-section")),
			)
			.not.toBeNull();
		await expect(page.locator("main h1")).toBeVisible();
		await page.goto(`${ORIGIN}/`);
		await expect(
			page.locator(".study-continue a"),
			path,
		).toHaveAttribute("href", path);
		await expect(
			page.getByRole("link", { name: `Open ${label} →` }),
		).toHaveAttribute("href", path);
	}
});

for (const width of [375, 390, 1280]) {
	test(`opened unit heading clears the sticky header at ${width}px`, async ({
		page,
	}) => {
		await page.setViewportSize({ width, height: 800 });
		const unit = MOBILE_UNITS[4];
		await page.goto(`${ORIGIN}/mobile?tab=learn&unit=${unit.id}`);
		const heading = page.locator(`#study-unit-heading-${unit.id}`);
		await expect(heading).toBeFocused({ timeout: 20_000 });
		const gap = await heading.evaluate(
			(el) =>
				el.getBoundingClientRect().top -
				document.querySelector(".site-nav")!.getBoundingClientRect().bottom,
		);
		expect(gap).toBeGreaterThanOrEqual(0);
	});
}

test("no page-level horizontal overflow at 375px", async ({ page }) => {
	test.setTimeout(90_000);
	await page.setViewportSize({ width: 375, height: 800 });
	for (const path of [
		"/library?family=bitsets-bit-operations&language=cpp",
		"/library?family=sorting&language=cpp",
		"/library?family=dynamic-arrays&language=go",
		`/mobile?tab=learn&unit=${MOBILE_UNITS[0].id}`,
		"/mobile?tab=quiz",
	]) {
		await page.goto(`${ORIGIN}${path}`);
		await page.waitForLoadState("networkidle");
		await expect(page.locator(".study-loading")).toHaveCount(0);
		const overflow = await page.evaluate(() => {
			const width = document.documentElement.clientWidth;
			const plan = document.querySelector(".study-plan select");
			return {
				page: document.documentElement.scrollWidth - width,
				plan: plan ? plan.getBoundingClientRect().right - width : 0,
			};
		});
		expect(overflow.page, path).toBeLessThanOrEqual(0);
		expect(overflow.plan, path).toBeLessThanOrEqual(0);
	}
});

test("language switch survives refresh despite ?language=", async ({ page }) => {
	await page.goto(
		`${ORIGIN}/dsa/practice/dsa-ex-doubling-ledger?language=java`,
	);
	const select = page.locator(".study-editor-toolbar select");
	await expect(select).toHaveValue("java");
	await select.selectOption("python");
	await expect(page).toHaveURL(/language=python/);
	await page.reload();
	await expect(select).toHaveValue("python");
});

test("sign-in links keep path and query, and never nest", async ({ page }) => {
	const path = `/mobile?tab=learn&unit=${MOBILE_UNITS[1].id}`;
	const expected = `/sign-in?next=${encodeURIComponent(path)}`;
	await page.goto(`${ORIGIN}${path}`);
	await expect(
		page.locator(".study-section-root > .study-callout a").first(),
	).toHaveAttribute("href", expected);
	await expect(
		page.locator(".site-nav").getByRole("link", { name: "Sign in" }),
	).toHaveAttribute("href", expected);
	for (const [route, href] of [
		[expected, expected],
		["/sign-in", "/sign-in"],
	]) {
		await page.goto(`${ORIGIN}${route}`);
		await expect(
			page.locator(".site-nav").getByRole("link", { name: "Sign in" }),
		).toHaveAttribute("href", href);
	}
});

test("cancelled Google sign-in is not called a verification failure", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/sign-in?next=%2Fmobile&error=access_denied`);
	await expect(page.locator(".study-auth-form .study-alert")).toContainText(
		"cancelled",
	);
});

test("reset clears the section's quiz sessions", async ({ page }) => {
	await page.goto(`${ORIGIN}/mobile?tab=quiz`);
	await page.locator(".study-quiz-option").first().click();
	await page.evaluate(() => {
		localStorage.setItem("study-session:gpu:quiz:all", "{}");
	});
	page.on("dialog", (dialog) => void dialog.accept());
	await page.getByRole("button", { name: /Reset this section/ }).click();
	// The remounted quiz is unanswered; other sections are untouched.
	await expect(page.locator(".study-feedback")).toHaveCount(0);
	await expect
		.poll(() =>
			page.evaluate(() => {
				const raw = localStorage.getItem("study-session:mobile:quiz:all");
				return raw ? (JSON.parse(raw) as { picked: unknown }).picked : null;
			}),
		)
		.toBeNull();
	expect(
		await page.evaluate(() =>
			localStorage.getItem("study-session:gpu:quiz:all"),
		),
	).toBe("{}");
});

test("404 has one main-content target", async ({ page }) => {
	await page.goto(`${ORIGIN}/no-such-page`);
	await expect(
		page.getByRole("heading", { name: "Page not found" }),
	).toBeVisible();
	await expect(page.locator("#main-content")).toHaveCount(1);
});

test("Open Graph tags name the page on the serving host", async ({
	request,
}) => {
	const unit = MOBILE_UNITS[0];
	for (const host of ["study.paulpan.net", "study.panpaul.com"]) {
		for (const [route, name, path] of [
			["/", "Study Hub", ""],
			[`/mobile?tab=learn&unit=${unit.id}`, unit.title, "/mobile"],
			["/library?family=sorting&language=cpp", "Sorting", "/library"],
			["/gpu/platforms", "GPU Platforms", "/gpu/platforms"],
			["/sign-in", "Sign in", "/sign-in"],
			["/privacy", "Privacy Policy", "/privacy"],
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
			});
			const html = (await res.text()).replaceAll("&amp;", "&");
			const og = (property: string) =>
				html.match(
					new RegExp(`property="og:${property}" content="([^"]*)"`),
				)?.[1] ?? "";
			expect(og("title"), route).toContain(name);
			expect(og("description"), route).not.toBe("");
			expect(og("url").replace(/\/$/, ""), route).toBe(
				`https://${host}${path}`,
			);
			expect(og("image"), route).toBe(
				`https://${host}/image/profile_picture.jpg`,
			);
		}
	}
});

test("signed-out load makes no 401 state/draft requests", async ({ page }) => {
	// Production answers get-session 200/null signed out; locally
	// auth is unconfigured (503), so stand in for production.
	await page.route("**/api/auth/get-session", (route) =>
		route.fulfill({ status: 200, contentType: "application/json", body: "null" }),
	);
	const bad: string[] = [];
	page.on("response", (res) => {
		const url = new URL(res.url());
		if (
			(url.pathname === "/api/state" || url.pathname === "/api/drafts") &&
			res.status() === 401
		)
			bad.push(url.pathname);
	});
	await page.goto(`${ORIGIN}/mobile?tab=learn&unit=${MOBILE_UNITS[0].id}`);
	await page.waitForLoadState("networkidle");
	await expect(page.locator(".study-loading")).toHaveCount(0);
	expect(bad).toEqual([]);
});

test("hub copy is auth-aware in both session states", async ({ page }) => {
	await page.route(`${ORIGIN}/`, async (route) => {
		const response = await route.fetch({
			headers: { ...route.request().headers(), host: "study.panpaul.com" },
		});
		await route.fulfill({ response });
	});
	// Signed in, session check delayed: no signed-out prompt may
	// flash while the session state is still unknown.
	await page.route("**/api/auth/get-session", async (route) => {
		await new Promise((r) => setTimeout(r, 1500));
		await route.fulfill({
			status: 200,
			contentType: "application/json",
			body: JSON.stringify({ user: { id: "u1" }, session: { id: "s1" } }),
		});
	});
	await page.goto(`${ORIGIN}/`);
	await expect(page.getByText(/Signed out, your progress/)).toHaveCount(0);
	await expect(page.getByText(/Signed out, progress stays/)).toHaveCount(0);
	await expect(
		page.getByText(/Signed in — your progress is saved to your account/),
	).toBeVisible();
	await expect(
		page.getByText(/Signed in — progress syncs to your account/),
	).toBeVisible();
	await expect(page.getByRole("link", { name: /^sign in$/i })).toHaveCount(0);
	await expect(page.getByText(/Signed out, your progress/)).toHaveCount(0);
	await expect(page.getByText(/Signed out, progress stays/)).toHaveCount(0);

	// Signed out: the prompt and its sign-in link return.
	await page.unroute("**/api/auth/get-session");
	await page.route("**/api/auth/get-session", (route) =>
		route.fulfill({ status: 200, contentType: "application/json", body: "null" }),
	);
	await page.reload();
	await expect(page.getByText(/Signed out, your progress/)).toBeVisible();
	await expect(
		page.getByRole("link", { name: /^sign in$/i }).first(),
	).toBeVisible();
});

test("gpu platform quiz options are never punctuation duplicates", async () => {
	const { GPU_PLATFORM_QUIZ } = await import(
		"../src/lib/study/gpu/platform-assessment"
	);
	const norm = (s: string) =>
		s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
	for (const q of GPU_PLATFORM_QUIZ) {
		const seen = q.options.map(norm);
		expect(new Set(seen).size, q.id).toBe(seen.length);
	}
});

test("sign-up link keeps the destination", async ({ page }) => {
	await page.goto(`${ORIGIN}/sign-in?next=%2Fdsa%3Ftab%3Dlearn`);
	await expect(
		page.getByRole("link", { name: "Create an account" }),
	).toHaveAttribute("href", "/sign-up?next=%2Fdsa%3Ftab%3Dlearn");
});
