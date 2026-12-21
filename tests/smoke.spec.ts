import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/sitemap.xml"];

test("routes return 200", async ({ request, baseURL }) => {
	for (const route of ROUTES) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(200);
	}
});

test("no horizontal overflow at mobile width", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	for (const route of ["/", "/system-design"]) {
		await page.goto(route);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth,
		);
		expect(overflow, route).toBeLessThanOrEqual(1);
	}
});

// The private study tab must fail closed without Cloudflare Access
// configured: page renders the setup notice (200, no study data), and the
// API refuses unauthenticated reads/writes (401/503, never data).
test("system design tab is private without Access", async ({ request, baseURL, page }) => {
	const res = await request.get(`${baseURL}/system-design`);
	expect(res.status()).toBe(200);
	const html = await res.text();
	expect(html).toContain("System Design Study");
	expect(html).not.toContain("Today's queue");

	const api = await request.get(`${baseURL}/api/system-design/state`);
	expect([401, 503]).toContain(api.status());
	const body = await api.json();
	expect(body.error).toBeTruthy();
	expect(body.topics).toBeUndefined();

	const post = await request.post(`${baseURL}/api/system-design/state`, {
		data: { type: "setSetting", key: "plan", value: "normal" },
	});
	expect([401, 503]).toContain(post.status());

	await page.goto("/system-design");
	await expect(page.getByRole("link", { name: "System Design" }).first()).toBeVisible();
});
