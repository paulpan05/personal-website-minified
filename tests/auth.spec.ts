import { expect, test } from "@playwright/test";

// Public auth surface. Locally there is no D1 binding, so auth
// endpoints answer 503 and forms must surface that as an error,
// never hang or silently succeed. Full sign-up/verify/sign-in is
// exercised against a local D1 (wrangler) before rollout; see
// docs/study.md.

test("auth pages render with working navigation", async ({ page }) => {
	await page.goto("/sign-in");
	await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
	await expect(page.getByLabel(/Email/)).toBeVisible();
	await expect(page.getByLabel(/Password/)).toBeVisible();
	await page.getByRole("link", { name: "Create an account" }).click();
	await expect(page).toHaveURL(/\/sign-up$/);
	await expect(
		page.getByRole("heading", { name: "Create account" }),
	).toBeVisible();
	await page.getByRole("main").getByRole("link", { name: "Sign in", exact: true }).click();
	await expect(page).toHaveURL(/\/sign-in$/);
	await page.getByRole("link", { name: "Forgot password?" }).click();
	await expect(page).toHaveURL(/\/forgot-password$/);
	await expect(page.getByLabel(/Email/)).toBeVisible();
});

test("sign-in failure surfaces an error, stays on page", async ({ page }) => {
	await page.goto("/sign-in");
	await page.getByLabel(/Email/).fill("nobody@example.com");
	await page.getByLabel(/Password/).fill("wrong-password-123");
	await page.getByRole("button", { name: "Sign in" }).click();
	await expect(page.locator(".study-alert")).toBeVisible();
	await expect(page).toHaveURL(/\/sign-in$/);
});

test("reset page without token explains and disables submit", async ({
	page,
}) => {
	await page.goto("/reset-password");
	await expect(page.locator(".study-alert")).toContainText("missing its token");
	await expect(
		page.getByRole("button", { name: "Reset password" }),
	).toBeDisabled();
	await page.goto("/reset-password?token=test-token");
	await expect(
		page.getByRole("button", { name: "Reset password" }),
	).toBeEnabled();
});

test("signed-out section shows content and local-progress prompt", async ({
	page,
}) => {
	await page.goto("/dsa");
	await expect(
		page.getByText(/browsing signed out/),
	).toBeVisible({ timeout: 15_000 });
	await expect(page.getByRole("tab", { name: "Learn" })).toBeVisible();
	await page.getByRole("tab", { name: "Learn" }).click();
	await expect(page).toHaveURL(/tab=learn/);
});

test("local progress persists across reload signed-out", async ({ page }) => {
	await page.goto("/dsa");
	await expect(page.getByText(/browsing signed out/)).toBeVisible({
		timeout: 15_000,
	});
	// Seed local progress the way applyLocalAction writes it, reload,
	// and confirm the hub summary reflects it.
	await page.evaluate(() => {
		window.localStorage.setItem(
			"study:local-progress:dsa",
			JSON.stringify({
				topics: [
					{
						topic_id: "complexity-amortized",
						status: "done",
						confidence: 3,
						bookmark: 0,
						note: "",
						updated_at: new Date().toISOString(),
					},
				],
				cards: [],
				quizAttempts: [],
				practiceSessions: [],
				settings: {},
				activity: [],
				submissions: [],
				rubricAttempts: [],
			}),
		);
	});
	await page.goto("/", { waitUntil: "domcontentloaded" });
	// Hub is served on study hosts; localhost root is the homepage,
	// so check the section page instead.
	await page.goto("/dsa");
	await expect(page.getByText(/1\/\d+ plan units/)).toBeVisible({
		timeout: 15_000,
	});
});

test("account page signed-out offers sign-in", async ({ page }) => {
	await page.goto("/account");
	await expect(page.getByText(/You are signed out/)).toBeVisible({
		timeout: 15_000,
	});
});

test("google button hidden until OAuth credentials configured", async ({
	page,
}) => {
	// Test server runs without GOOGLE_CLIENT_ID/SECRET: the seam
	// must keep the button (and provider) off entirely.
	await page.goto("/sign-in");
	await expect(
		page.getByRole("button", { name: "Continue with Google" }),
	).toHaveCount(0);
	await page.goto("/sign-up");
	await expect(
		page.getByRole("button", { name: "Continue with Google" }),
	).toHaveCount(0);
});

test("privacy policy is reachable and linked from auth and footer", async ({
	page,
}) => {
	await page.goto("/privacy");
	await expect(
		page.getByRole("heading", { name: "Privacy Policy", level: 1 }),
	).toBeVisible();
	await expect(
		page.getByText(/does not sell personal data/).first(),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: "personal@panpaul.com" }),
	).toBeVisible();
	await page.goto("/sign-in");
	await expect(
		page.getByRole("main").getByRole("link", { name: "Privacy Policy" }),
	).toBeVisible();
	await page.goto("/sign-up");
	await expect(
		page.getByRole("main").getByRole("link", { name: "Privacy Policy" }),
	).toBeVisible();
	await expect(
		page.locator("footer").getByRole("link", { name: "Privacy" }),
	).toBeVisible();
});
