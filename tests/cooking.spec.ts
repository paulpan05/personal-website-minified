import { expect, test } from "@playwright/test";
import {
	formatAmount,
	formatIngredientAmount,
	slugifyTitle,
	validateRecipeInput,
} from "../src/lib/cooking/recipes";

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
		// Parent link matches the host's own domain, header + footer.
		expect(
			html.split(`href="https://${parent}"`).length - 1,
			host,
		).toBeGreaterThanOrEqual(2);
		expect(html, host).not.toContain(`href="https://${other}"`);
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
