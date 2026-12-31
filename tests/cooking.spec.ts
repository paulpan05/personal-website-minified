import { expect, test } from "@playwright/test";
import {
	formatAmount,
	formatIngredientAmount,
	slugifyTitle,
	validateRecipeInput,
} from "../src/lib/cooking/recipes";
import {
	contentLang,
	draftDecision,
	newTimer,
	pauseTimer,
	parseTimer,
	resetChecks,
	servingsInputError,
	startTimer,
	timerRemainingAt,
	timerStartDecision,
} from "../src/lib/cooking/cooking-state";


const ORIGIN = "http://127.0.0.1:3100";
const COOKING_HOSTS = ["cooking.paulpan.net", "cooking.panpaul.com"] as const;

test("recipe validation and amount formatting", () => {
	const valid = {
		title: "麻婆豆腐",
		slug: "mapo-tofu",
		description: "",
		servings: 2,
		ingredients: [{ name: "嫩豆腐", amount: 400, unit: "g", note: "" }],
		steps: [{ title: "焯水", body: "煮 1 分钟。", minutes: 1 }],
		tips: [],
		tags: ["川菜", "川菜"],
	};
	const ok = validateRecipeInput(valid);
	expect(ok.ok).toBe(true);
	if (ok.ok) expect(ok.value.tags).toEqual(["川菜"]);

	for (const bad of [
		{ ...valid, title: "  " },
		{ ...valid, slug: "Mapo Tofu" },
		{ ...valid, slug: "new" },
		{ ...valid, slug: "session" },
		{ ...valid, servings: 0 },
		{ ...valid, servings: 2.5 },
		{ ...valid, ingredients: [] },
		{
			...valid,
			ingredients: [{ name: "x", amount: -1, unit: "", note: "" }],
		},
		{ ...valid, steps: [{ title: "", body: "", minutes: null }] },
		{ ...valid, steps: [{ title: "", body: "x", minutes: -5 }] },
	]) {
		expect(validateRecipeInput(bad).ok).toBe(false);
	}

	expect(slugifyTitle("Mapo Tofu!")).toBe("mapo-tofu");
	expect(slugifyTitle("麻婆豆腐")).toBe("");
	expect(formatAmount(400, 1.5)).toBe("600");
	expect(formatAmount(90, 0.5)).toBe("45");
	expect(formatAmount(2, 0.5)).toBe("1");
	expect(formatAmount(0.5, 1)).toBe("½");
	expect(formatAmount(1, 1.5)).toBe("1½");
	expect(
		formatIngredientAmount(
			{ name: "豆瓣酱", amount: 2, unit: "勺", note: "" },
			1.5,
		),
	).toBe("3 勺");
	expect(
		formatIngredientAmount(
			{ name: "料酒", amount: null, unit: "", note: "少许" },
			2,
		),
	).toBe("");
});

test("cooking subdomains serve the hub at the root", async ({ request }) => {
	for (const host of COOKING_HOSTS) {
		const parent = host.endsWith("panpaul.com")
			? "panpaul.com"
			: "paulpan.net";
		const other = parent === "paulpan.net" ? "panpaul.com" : "paulpan.net";
		const res = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(res.status(), host).toBe(200);
		const html = await res.text();
		expect(html, host).toContain('aria-label="Cooking"');
		expect(html, host).toContain("<title>Cooking</title>");
		expect(html, host).toContain(`rel="canonical" href="https://${host}"`);
		expect(html, host).toContain('name="robots" content="noindex, nofollow"');
		expect(html, host).toContain("Add recipe");
		// Parent-domain Sites Hub link matches the host's own
		// domain, header + footer (chrome since PR #150/#151).
		expect(
			html.split(`href="https://${parent}/sites"`).length - 1,
			host,
		).toBeGreaterThanOrEqual(2);
		expect(html, host).not.toContain(`href="https://${other}`);
		expect(html, host).not.toContain('aria-label="Study"');
		// No DB binding under `next start`: graceful unavailable state,
		// never a crash or a fake empty list presented as real.
		expect(html, host).toMatch(/unavailable|No recipes yet|麻婆豆腐/);
	}
});

test("main and study hosts 404 cooking routes and APIs", async ({
	request,
}) => {
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"study.panpaul.com",
	]) {
		for (const route of [
			"/recipes",
			"/recipes/mapo-tofu",
			"/recipes/new",
			"/recipes/mapo-tofu/edit",
			"/api/recipes",
			"/api/recipes/mapo-tofu",
			"/api/recipes/session",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
});

test("cooking hosts 404 study routes and APIs", async ({ request }) => {
	for (const host of COOKING_HOSTS) {
		for (const route of [
			"/system-design",
			"/dsa",
			"/library",
			"/leadership",
			"/gpu",
			"/gpu/platforms",
			"/api/state?section=dsa",
			"/api/video-metadata",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
});

test("shared auth surface serves on cooking hosts, 404s on main", async ({
	request,
}) => {
	for (const host of COOKING_HOSTS) {
		const signIn = await request.get(`${ORIGIN}/sign-in`, {
			headers: { host },
		});
		expect(signIn.status(), host).toBe(200);
		const html = await signIn.text();
		expect(html, host).toContain("Sign in · Cooking");
		expect(html, host).toContain("add and edit recipes");
		// No COOKING_GOOGLE_* secrets in the test env: Google SSO
		// stays inert on cooking hosts (per-surface credentials).
		expect(html, host).not.toContain("Sign in with Google");
		for (const route of [
			"/sign-up",
			"/forgot-password",
			"/reset-password",
			"/verify-email",
			"/account",
			"/privacy",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${route}`).toBe(200);
		}
		const privacy = await (
			await request.get(`${ORIGIN}/privacy`, { headers: { host } })
		).text();
		expect(privacy, host).toContain("Recipe data");
		// Auth API reachable (503 locally without DB, never 404).
		const api = await request.get(`${ORIGIN}/api/auth/get-session`, {
			headers: { host },
		});
		expect(api.status(), host).not.toBe(404);
	}
	for (const route of ["/sign-in", "/account", "/privacy", "/api/auth/get-session"]) {
		const res = await request.get(`${ORIGIN}${route}`, {
			headers: { host: "paulpan.net" },
			maxRedirects: 0,
		});
		expect(res.status(), `main ${route}`).toBe(404);
	}
});

test("signed-out recipe writes fail closed; reads are public or 503", async ({
	request,
}) => {
	const host = COOKING_HOSTS[0];
	const payload = {
		title: "Test",
		slug: "test-recipe",
		description: "",
		servings: 2,
		ingredients: [{ name: "x", amount: 1, unit: "", note: "" }],
		steps: [{ title: "", body: "Cook.", minutes: null }],
		tips: [],
		tags: [],
	};
	const post = await request.post(`${ORIGIN}/api/recipes`, {
		headers: { host },
		data: payload,
	});
	expect([401, 503]).toContain(post.status());
	expect((await post.json()).error).toBeTruthy();

	const put = await request.put(`${ORIGIN}/api/recipes/test-recipe`, {
		headers: { host },
		data: payload,
	});
	expect([401, 503]).toContain(put.status());

	const del = await request.delete(`${ORIGIN}/api/recipes/test-recipe`, {
		headers: { host },
	});
	expect([401, 503]).toContain(del.status());

	const list = await request.get(`${ORIGIN}/api/recipes`, {
		headers: { host },
	});
	expect([200, 503]).toContain(list.status());
	if (list.status() === 503) {
		expect((await list.json()).error).toContain("unavailable");
	}

	const probe = await request.get(`${ORIGIN}/api/recipes/session`, {
		headers: { host },
	});
	expect(probe.status()).toBe(200);
	const probeBody = await probe.json();
	expect(probeBody.signedIn).toBe(false);
	expect(probeBody.isOwner).toBe(false);
});

test("editor route explains itself signed out, no mobile overflow", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/recipes/new");
	await expect(page.getByRole("heading", { name: "Add recipe" })).toBeVisible();
	// Locally there is no DB, so the unavailable explanation shows;
	// with a DB it is the owner sign-in explanation. Either way the
	// visitor is told why, not handed a dead form.
	await expect(page.locator("main")).toContainText(
		/owner-only|unavailable|Sign in/,
	);
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth,
	);
	expect(overflow).toBeLessThanOrEqual(1);
});

test("audit gates: timer survives navigation, exit, and reload (deadline-derived)", () => {
	const t0 = 1_700_000_000_000;
	const started = startTimer(newTimer(3, 4), t0);
	// Next then Prev 3s later: same state object, remaining derived
	// from the deadline — never reset to 4:00 (the audit defect).
	expect(timerRemainingAt(started, t0 + 3000)).toBe(237);
	// Persist + restore (reload / exit + re-enter): identical.
	const restored = parseTimer(JSON.parse(JSON.stringify(started)));
	expect(restored).not.toBeNull();
	expect(timerRemainingAt(restored!, t0 + 60_000)).toBe(180);
	// Pause freezes remaining; resume continues from it.
	const paused = pauseTimer(started, t0 + 30_000);
	expect(timerRemainingAt(paused, t0 + 999_000)).toBe(210);
	const resumed = startTimer(paused, t0 + 999_000);
	expect(timerRemainingAt(resumed, t0 + 999_000 + 10_000)).toBe(200);
	// Past the deadline reads done, not negative or reset.
	expect(timerRemainingAt(started, t0 + 999_000)).toBe(0);
	expect(parseTimer({ stepIndex: -1 })).toBeNull();
	expect(parseTimer(null)).toBeNull();
});

test("audit gates: stale draft never silently wins; servings + lang derivation", () => {
	expect(draftDecision(null, "2026-12-30T00:00:00Z")).toBe("none");
	expect(
		draftDecision({ baseUpdatedAt: "2026-12-30T00:00:00Z" }, "2026-12-30T00:00:00Z"),
	).toBe("restore");
	// Draft based on an older server copy = stale (explicit choice).
	expect(
		draftDecision({ baseUpdatedAt: "2026-12-29T00:00:00Z" }, "2026-12-30T00:00:00Z"),
	).toBe("stale");
	expect(draftDecision({ baseUpdatedAt: null }, "2026-12-30T00:00:00Z")).toBe("stale");
	expect(draftDecision({ baseUpdatedAt: null }, null)).toBe("restore");

	for (const bad of ["0", "-3", "1000", "", "2.5", "abc"]) {
		expect(servingsInputError(bad), bad).not.toBeNull();
	}
	for (const good of ["1", "2", "100"]) {
		expect(servingsInputError(good), good).toBeNull();
	}

	expect(contentLang("麻婆豆腐")).toBe("zh");
	expect(contentLang("Mapo tofu")).toBeUndefined();
	expect(contentLang("80–100 g 牛肉末")).toBe("zh");
});

test("audit gates: cooking metadata, robots, sitemap, manifest, privacy, 404", async ({
	request,
	page,
}) => {
	for (const host of COOKING_HOSTS) {
		const headers = { host };
		// Recipe canonical/og name the recipe, not the home page.
		const recipe = await (
			await request.get(`${ORIGIN}/recipes/mapo-tofu`, { headers })
		).text();
		expect(recipe, host).toContain(
			`rel="canonical" href="https://${host}/recipes/mapo-tofu"`,
		);
		expect(recipe, host).toContain('property="og:url"');
		expect(recipe, host).toContain(`/recipes/mapo-tofu"`);
		// Auth/editor canonicals are self, never home.
		for (const route of ["/sign-in", "/sign-up", "/recipes/new", "/recipes/mapo-tofu/edit"]) {
			const html = await (
				await request.get(`${ORIGIN}${route}`, { headers })
			).text();
			expect(html, `${host}${route}`).toContain(
				`rel="canonical" href="https://${host}${route}"`,
			);
		}
		// Robots: crawl allowed (so noindex is seen), no apex sitemap.
		const robots = await (
			await request.get(`${ORIGIN}/robots.txt`, { headers })
		).text();
		expect(robots, host).toContain("Allow: /");
		expect(robots, host).not.toContain("Sitemap:");
		// Sitemap on a cooking host lists nothing.
		const sitemap = await (
			await request.get(`${ORIGIN}/sitemap.xml`, { headers })
		).text();
		expect(sitemap, host).not.toContain("<loc>");
		// Manifest names the surface.
		const manifest = await (
			await request.get(`${ORIGIN}/manifest.json`, { headers })
		).json();
		expect(manifest.name, host).toBe("Cooking");
		// Privacy: noindex like the rest of cooking, accurate copy.
		const privacy = await (
			await request.get(`${ORIGIN}/privacy`, { headers })
		).text();
		expect(privacy, host).toContain('name="robots" content="noindex, nofollow"');
		expect(privacy, host).toContain("local storage");
		expect(privacy, host).not.toContain("browsing recipes stores nothing");
		// Skip link present; 404 has main + surface title + way back.
		const hub = await (await request.get(`${ORIGIN}/`, { headers })).text();
		expect(hub, host).toContain("Skip to main content");
		expect(hub, host).toContain('id="main-content"');
		const missing = await request.get(`${ORIGIN}/nope-not-a-page`, {
			headers,
			maxRedirects: 0,
		});
		expect(missing.status(), host).toBe(404);
		const missingHtml = await missing.text();
		expect(missingHtml, host).toContain("Page not found · Cooking");
		// Rendered DOM carries the main landmark + way back (the
		// not-found boundary streams in after the shell; browsers
		// cannot override Host, so render-check on localhost and
		// title/status-check per cooking host above).
		await page.goto(`${ORIGIN}/nope-not-a-page`);
		await expect(page.locator("main")).toBeVisible();
		// One skip-link target (it was duplicated on 404s).
		await expect(page.locator("#main-content")).toHaveCount(1);
		await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
	}
});

test("audit gates: opening the editor signed out writes no draft", async ({
	page,
}) => {
	for (const route of ["/recipes/new", "/recipes/mapo-tofu/edit"]) {
		await page.goto(route);
		await page.waitForTimeout(900);
		const drafts = await page.evaluate(() =>
			Object.keys(localStorage).filter((k) => k.startsWith("cooking-draft:")),
		);
		expect(drafts, route).toEqual([]);
	}
});

test("reaudit gates: reset checks scope + timer replace choice", () => {
	const t0 = 1_700_000_000_000;
	const running = startTimer(newTimer(0, 1), t0);
	const progress = {
		servings: 3,
		checkedIngredients: [0, 2],
		checkedSteps: [0],
		cookingMode: true,
		stepIndex: 1,
		timer: running,
	};
	// Reset checks: only check-offs clear; servings, mode, step,
	// and the live timer survive (incl. through persistence).
	const reset = resetChecks(progress);
	expect(reset.checkedIngredients).toEqual([]);
	expect(reset.checkedSteps).toEqual([]);
	expect(reset.servings).toBe(3);
	expect(reset.cookingMode).toBe(true);
	expect(reset.stepIndex).toBe(1);
	expect(reset.timer).toEqual(running);
	const restored = JSON.parse(JSON.stringify(reset));
	expect(restored.servings).toBe(3);
	expect(restored.stepIndex).toBe(1);
	expect(timerRemainingAt(parseTimer(restored.timer)!, t0 + 2000)).toBe(58);

	// Starting another step's timer needs an explicit choice,
	// running or paused; same-step and no-timer start directly.
	expect(timerStartDecision(running, 3)).toBe("confirm-replace");
	expect(timerStartDecision(pauseTimer(running, t0 + 5000), 3)).toBe(
		"confirm-replace",
	);
	expect(timerStartDecision(running, 0)).toBe("start");
	expect(timerStartDecision(null, 3)).toBe("start");
});

test("reaudit gates: Add demoted signed out, sign-in owner copy, privacy order, targets", async ({
	request,
	page,
}) => {
	for (const host of COOKING_HOSTS) {
		const headers = { host };
		// Sign-in qualifies owner-only above the form.
		const signIn = await (
			await request.get(`${ORIGIN}/sign-in`, { headers })
		).text();
		expect(signIn, host).toContain("Recipe editing is owner-only");
		expect(signIn.indexOf("Recipe editing is owner-only"), host).toBeLessThan(
			signIn.indexOf("<form"),
		);
		// Privacy: cooking sections before the Study Hub detour.
		const privacy = await (
			await request.get(`${ORIGIN}/privacy`, { headers })
		).text();
		expect(privacy.indexOf("Recipe data"), host).toBeGreaterThan(-1);
		expect(privacy.indexOf("<h2>Recipe data</h2>"), host).toBeLessThan(
			privacy.indexOf("<h2>Study data</h2>"),
		);
		expect(privacy.indexOf("<h2>Signed-out and browser-local data</h2>"), host).toBeLessThan(
			privacy.indexOf("<h2>Data stored for an account</h2>"),
		);
		// Beacon wording claims neither presence nor absence.
		expect(privacy, host).not.toContain(
			"injects its Web Analytics beacon into",
		);
	}
	// Signed out, Add recipe is not the filled primary (SSR class;
	// primary only once the owner session is known client-side).
	for (const host of COOKING_HOSTS) {
		const hub = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		expect(hub, host).toContain(
			'class="cooking-button" href="/recipes/new"',
		);
		expect(hub, host).not.toContain(
			'cooking-button-primary" href="/recipes/new"',
		);
	}
	// Auth/privacy targets are >=44px at phone width.
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/sign-in");
	for (const selector of [".study-back", ".study-auth-submit"]) {
		const box = await page.locator(selector).first().boundingBox();
		expect(box, selector).not.toBeNull();
		expect(box!.height, selector).toBeGreaterThanOrEqual(44);
	}
	await page.goto("/privacy");
	const email = page.locator('a[href^="mailto:"]').first();
	const emailBox = await email.boundingBox();
	expect(emailBox).not.toBeNull();
	expect(emailBox!.height).toBeGreaterThanOrEqual(44);
});
