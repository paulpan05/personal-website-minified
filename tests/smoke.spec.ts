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
	for (const route of ["/", "/study", "/study/system-design", "/study/dsa"]) {
		await page.goto(route);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth,
		);
		expect(overflow, route).toBeLessThanOrEqual(1);
	}
});

// The private study hub must fail closed without Cloudflare Access
// configured: pages render the setup notice (200, no study data), and
// the APIs refuse unauthenticated reads/writes (401/503, never data).
test("study hub is private without Access", async ({ request, baseURL, page }) => {
	for (const [route, heading] of [
		["/study", "Study"],
		["/study/system-design", "System Design Study"],
		["/study/dsa", "Data Structures"],
	] as const) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(html, route).toContain(heading);
		expect(html, route).not.toContain("Today's queue");
		expect(html, route).not.toContain("judged exercises");
	}

	// Legacy URL redirects into the hub.
	const legacy = await request.get(`${baseURL}/system-design`, {
		maxRedirects: 0,
	});
	expect([307, 308]).toContain(legacy.status());
	expect(legacy.headers()["location"]).toContain("/study/system-design");

	for (const apiRoute of [
		"/api/study/state?section=system-design",
		"/api/study/state?section=dsa",
		"/api/system-design/state",
		"/api/study/judge?exerciseId=whatever",
	]) {
		const api = await request.get(`${baseURL}${apiRoute}`);
		expect([401, 503], apiRoute).toContain(api.status());
		const body = await api.json();
		expect(body.error, apiRoute).toBeTruthy();
		expect(body.topics, apiRoute).toBeUndefined();
		expect(body.referencePython, apiRoute).toBeUndefined();
	}

	for (const [apiRoute, data] of [
		["/api/study/state", { section: "dsa", type: "setSetting", key: "dsa.plan", value: "normal" }],
		["/api/system-design/state", { type: "setSetting", key: "plan", value: "normal" }],
		["/api/study/judge", { exerciseId: "whatever", language: "cpp", source: "int main(){}" }],
	] as const) {
		const post = await request.post(`${baseURL}${apiRoute}`, { data });
		expect([401, 503], apiRoute).toContain(post.status());
	}

	await page.goto("/study");
	await expect(page.getByRole("link", { name: "Study" }).first()).toBeVisible();
});
