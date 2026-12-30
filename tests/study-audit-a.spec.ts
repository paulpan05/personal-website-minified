import { expect, test } from "@playwright/test";
import { safeNextPath } from "../src/lib/study/next-path";
import {
	newCardAllowance,
	validateEstimatorInput,
} from "../src/lib/study/polish-logic";
import { SECTION_REGISTRY } from "../src/lib/study/sections";

// Regression gates for audit Batch A (F-01–F-37). Each browser test
// asserts the exact old failure mode, so it fails on pre-fix code.

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";

test("safeNextPath rejects control/encoded off-site values (F-20)", () => {
	expect(safeNextPath("/dsa?tab=quiz")).toBe("/dsa?tab=quiz");
	expect(safeNextPath("/")).toBe("/");
	for (const bad of [
		"//example.com",
		"/\\example.com",
		"/\t/example.com",
		"/%09/example.com",
		"/%2fexample.com",
		"/%5cexample.com",
		"https://example.com",
		"javascript:alert(1)",
		"",
		null,
		undefined,
	]) {
		expect(safeNextPath(bad), String(bad)).toBeNull();
	}
});

test("estimator domains reject out-of-range instead of clamping (F-31)", () => {
	expect(
		validateEstimatorInput("150", "Current error rate (%)", {
			min: 0,
			max: 100,
		}).ok,
	).toBe(false);
	expect(
		validateEstimatorInput("100", "SLO target (%)", {
			min: 0,
			max: 100,
			exclusiveMin: true,
			exclusiveMax: true,
		}).ok,
	).toBe(false);
	expect(
		validateEstimatorInput("0", "Data-parallel degree", {
			min: 0,
			exclusiveMin: true,
			integer: true,
		}).ok,
	).toBe(false);
	expect(
		validateEstimatorInput("2", "Acceptance rate alpha (0–1)", {
			min: 0,
			max: 1,
		}).ok,
	).toBe(false);
	expect(validateEstimatorInput("", "Peak TFLOPS", { min: 0 }).ok).toBe(false);
	expect(validateEstimatorInput("-5", "Peak TFLOPS", { min: 0 }).ok).toBe(
		false,
	);
	expect(validateEstimatorInput("abc", "Peak TFLOPS", { min: 0 }).ok).toBe(
		false,
	);
	expect(validateEstimatorInput("0.8", "alpha", { min: 0, max: 1 })).toEqual({
		ok: true,
		value: 0.8,
	});
});

test("new-card allowance counts cards introduced today (F-21)", () => {
	expect(newCardAllowance(10, 0, 50)).toBe(10);
	expect(newCardAllowance(10, 10, 50)).toBe(0);
	expect(newCardAllowance(10, 4, 3)).toBe(3);
	expect(newCardAllowance(0, 5, 7)).toBe(7); // cap 0 = unlimited
});

test("quiz session survives reload and scope switch (F-01/F-04)", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/dsa?tab=quiz`);
	const question = page.locator(".study-quiz-question");
	await expect(question).toContainText("Question 1/");
	const firstText = await question.textContent();
	await page.locator(".study-quiz-option").first().click();
	await expect(page.locator(".study-feedback")).toBeVisible();
	// Reload must not overwrite the saved session with a fresh one.
	await page.reload();
	await expect(page.locator(".study-quiz-question")).toHaveText(
		firstText ?? "",
	);
	await expect(page.locator(".study-feedback")).toBeVisible();
	// Scope switch preserves both scopes.
	const scope = page.locator(".study-search select").first();
	const unitValue = await scope
		.locator("option")
		.nth(1)
		.getAttribute("value");
	await scope.selectOption(unitValue ?? "");
	await expect(scope).toHaveValue(unitValue ?? "");
	await expect(page.locator("h2").filter({ hasText: "Quiz —" })).not.toContainText(
		"(All units)",
	);
	await scope.selectOption("all");
	await expect(page.locator(".study-quiz-question")).toHaveText(
		firstText ?? "",
	);
	await expect(page.locator(".study-feedback")).toBeVisible();
});

test("no phone overflow on any section quiz tab (F-28)", async ({ page }) => {
	test.setTimeout(180_000);
	await page.setViewportSize({ width: 390, height: 844 });
	for (const section of SECTION_REGISTRY) {
		await page.goto(`${ORIGIN}${section.route}?tab=quiz`);
		await page.locator(".study-search select").first().waitFor();
		const { overflow, selectRight } = await page.evaluate(() => {
			const select = document.querySelector(".study-search select");
			return {
				overflow:
					document.documentElement.scrollWidth - window.innerWidth,
				selectRight: select
					? select.getBoundingClientRect().right
					: 0,
			};
		});
		expect(overflow, section.route).toBeLessThanOrEqual(1);
		expect(selectRight, section.route).toBeLessThanOrEqual(391);
	}
});

test("phone first screen has tabs and a start action (F-27)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/dsa`);
	const tabs = page.getByRole("tablist", { name: "Study sections" });
	await expect(tabs).toBeVisible();
	const box = await tabs.boundingBox();
	expect(box).not.toBeNull();
	expect((box?.y ?? 9999) + (box?.height ?? 0)).toBeLessThan(844);
	await expect(page.getByText(/Start here — read:/)).toBeVisible();
});

test("next lesson heading lands in the viewport (F-05/F-06)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/dsa?tab=learn`);
	const firstUnit = page.locator("a.study-unit-link, button.study-unit-link").first();
	await firstUnit.click();
	const heading = page.locator("[id^='study-unit-heading-']").first();
	await expect(heading).toBeVisible();
	const next = page.getByRole("button", { name: /Mark done & next/ });
	await next.scrollIntoViewIfNeeded();
	await next.click();
	await expect
		.poll(async () =>
			page.evaluate(() => {
				const el =
					document.activeElement?.id?.startsWith(
						"study-unit-heading-",
					)
						? document.activeElement
						: document.querySelector(
								"[id^='study-unit-heading-']",
							);
				if (!el) return false;
				const rect = el.getBoundingClientRect();
				return rect.top >= 0 && rect.top < window.innerHeight;
			}),
		)
		.toBe(true);
});

test("language switch swaps the untouched starter (F-11)", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/dsa/practice/dsa-ex-doubling-ledger`);
	const editor = page.getByRole("textbox", { name: /Solution editor/ });
	await expect(editor).toBeVisible();
	const language = page.locator("select").filter({ hasText: "C++" }).first();
	await language.selectOption("python");
	await expect(editor).toContainText(/def solve|import sys/);
	await language.selectOption("java");
	await expect(editor).toContainText(/class Main|public static/);
	await language.selectOption("go");
	await expect(editor).toContainText(/package main/);
	await language.selectOption("javascript");
	await expect(editor).toContainText(/function|const|let/);
	// An edited Python draft survives switching away and back.
	await language.selectOption("python");
	await editor.click();
	await page.keyboard.press("Control+A");
	await page.keyboard.type("# my python draft\nprint(1)\n");
	await language.selectOption("cpp");
	await language.selectOption("python");
	await expect(editor).toContainText("# my python draft");
});

test("signed-out draft typing never POSTs and survives reload (F-13)", async ({
	page,
}) => {
	const draftPosts: string[] = [];
	page.on("request", (request) => {
		if (
			request.method() === "POST" &&
			request.url().includes("/api/drafts")
		) {
			draftPosts.push(request.url());
		}
	});
	await page.goto(`${ORIGIN}/dsa/practice/dsa-ex-doubling-ledger`);
	const editor = page.getByRole("textbox", { name: /Solution editor/ });
	await expect(editor).toBeVisible();
	await editor.click();
	await page.keyboard.press("Control+A");
	await page.keyboard.type("// signed-out draft\nint main() {}\n");
	await page.waitForTimeout(1500);
	expect(draftPosts).toEqual([]);
	await page.reload();
	await expect(
		page.getByRole("textbox", { name: /Solution editor/ }),
	).toContainText("// signed-out draft");
});

test("signed-out judge verdict is recorded locally (F-14)", async ({
	page,
}) => {
	await page.route("**/api/judge", async (route) => {
		await route.fulfill({
			contentType: "application/json",
			body: JSON.stringify({
				mode: "submit",
				verdict: "accepted",
				testsPassed: 3,
				testsTotal: 3,
				runtimeMs: 12,
				compileOutput: "",
				results: [],
				firstFailure: null,
				saved: false,
			}),
		});
	});
	await page.goto(`${ORIGIN}/dsa/practice/dsa-ex-doubling-ledger`);
	await expect(page.getByText(/signed out/i).first()).toBeVisible();
	await page.getByRole("button", { name: /^Submit/ }).click();
	await expect(page.getByText(/accepted/i).first()).toBeVisible();
	await page.reload();
	await expect(page.getByText(/accepted/i).first()).toBeVisible();
});

test("auth error params never claim success (F-16/F-17)", async ({ page }) => {
	await page.goto(
		`${ORIGIN}/sign-in?verified=1&error=INVALID_TOKEN`,
	);
	await expect(page.getByText(/verification failed/i)).toBeVisible();
	await expect(page.getByText(/Email verified/)).toHaveCount(0);
	await page.goto(`${ORIGIN}/reset-password?error=INVALID_TOKEN`);
	await expect(page.getByText(/invalid or expired/i).first()).toBeVisible();
});

test("bare routes redirect instead of 404 (F-35)", async ({ request }) => {
	for (const [route, target] of [
		["/dsa/visualize", "/dsa/visualize/quicksort"],
		["/reliability/practice", "/reliability?tab=practice"],
	] as const) {
		const res = await request.get(`${ORIGIN}${route}`, {
			maxRedirects: 0,
		});
		expect([307, 308], route).toContain(res.status());
		expect(res.headers()["location"], route).toContain(target);
	}
});

test("visualizer share URL carries custom input and step (F-12)", async ({
	page,
}) => {
	await page.goto(
		`${ORIGIN}/dsa/visualize/binary-search?mode=learn&custom=${encodeURIComponent("3 9 27 81")}&target=27&step=2`,
	);
	await expect(page.locator("body")).toContainText(/Step 3|step 3/);
	expect(page.url()).toContain("custom=");
	expect(page.url()).toContain("target=27");
});

test("metadata failure shows error and retry, not generating (F-30)", async ({
	page,
}) => {
	await page.route("**/api/video-metadata", async (route) => {
		await route.fulfill({ status: 503, body: "down" });
	});
	await page.goto(`${ORIGIN}/library`);
	await expect(
		page.getByText(/failed to load/i).first(),
	).toBeVisible();
	await expect(page.getByRole("button", { name: "Retry" }).first()).toBeVisible();
});

test("calculator rejects impossible error rate (F-31)", async ({ page }) => {
	await page.goto(`${ORIGIN}/reliability?tab=reference`);
	const field = page.getByLabel(/Current error rate/);
	await field.fill("150");
	await expect(page.getByText(/at most 100/)).toBeVisible();
	await field.fill("0");
	await expect(page.getByText(/never exhausts/)).toBeVisible();
});
