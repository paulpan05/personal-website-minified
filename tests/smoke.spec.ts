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
	for (const route of [
		"/",
		"/system-design",
		"/dsa",
		"/library",
		"/dsa/practice/dsa-ex-doubling-ledger",
		"/system-design/practice/pastebin",
	]) {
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
		["/system-design", "System Design Study"],
		["/dsa", "Data Structures"],
		["/library", "Language Library"],
		["/dsa/practice/dsa-ex-doubling-ledger", "Data Structures"],
		["/system-design/practice/pastebin", "System Design Study"],
	] as const) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(html, route).toContain(heading);
		expect(html, route).not.toContain("Today's queue");
		expect(html, route).not.toContain("judged exercises");
		expect(html, route).not.toContain("Submit to judge");
		expect(html, route).not.toContain("Reveal rubric");
	}

	// Unknown problem ids 404 even signed out.
	for (const route of [
		"/dsa/practice/no-such-exercise",
		"/system-design/practice/no-such-prompt",
	]) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(404);
	}

	// No legacy path segment, and main hosts 404 study paths.
	const gone = await request.get(`${baseURL}/study`, { maxRedirects: 0 });
	expect(gone.status()).toBe(404);
	for (const route of ["/system-design", "/dsa", "/library", "/api/state?section=dsa"]) {
		const main = await request.get(`http://127.0.0.1:3100${route}`, {
			headers: { host: "paulpan.net" },
			maxRedirects: 0,
		});
		expect(main.status(), `main host ${route}`).toBe(404);
	}

	for (const apiRoute of [
		"/api/state?section=system-design",
		"/api/state?section=dsa",
		"/api/judge?exerciseId=whatever",
		"/api/drafts?kind=dsa-code&itemId=x&language=cpp",
		"/api/history?type=submission&id=1",
		"/api/history?type=rubric&id=1",
		"/api/lecture/system-design/ddia-tradeoffs/short.mp4",
		"/api/lecture/dsa/complexity-amortized/deep.vtt",
		"/api/library/heaps-priority-queues/cpp/short.mp4",
		"/api/library/heaps-priority-queues/rust/short.mp4",
	]) {
		const api = await request.get(`${baseURL}${apiRoute}`);
		expect([401, 503], apiRoute).toContain(api.status());
		const body = await api.json();
		expect(body.error, apiRoute).toBeTruthy();
		expect(body.topics, apiRoute).toBeUndefined();
		expect(body.referencePython, apiRoute).toBeUndefined();
	}

	for (const [apiRoute, data] of [
		["/api/state", { section: "dsa", type: "setSetting", key: "dsa.plan", value: "normal" }],
		["/api/state", { section: "system-design", type: "setSetting", key: "plan", value: "normal" }],
		["/api/judge", { exerciseId: "whatever", language: "cpp", source: "int main(){}" }],
		["/api/judge", { mode: "run", exerciseId: "whatever", language: "cpp", source: "int main(){}", stdin: "1" }],
		["/api/judge", { mode: "check", exerciseId: "whatever", language: "cpp", source: "int main(){}" }],
		["/api/drafts", { kind: "dsa-code", itemId: "x", language: "cpp", payload: { source: "x" }, updatedAt: "2026-12-20T00:00:00Z" }],
	] as const) {
		const post = await request.post(`${baseURL}${apiRoute}`, { data });
		expect([401, 503], apiRoute).toContain(post.status());
	}

	await page.goto("/dsa");
	await expect(page.getByRole("link", { name: "Study" }).first()).toBeVisible();
});

test("section pages link back to the study hub", async ({ request, baseURL }) => {
	for (const route of [
		"/system-design",
		"/dsa",
		"/library",
		"/dsa/practice/dsa-ex-doubling-ledger",
		"/system-design/practice/pastebin",
	]) {
		const html = await (await request.get(`${baseURL}${route}`)).text();
		expect(html, route).toContain('class="study-back" href="/"');
		expect(html, route).toContain("←");
	}
	const hub = await (await request.get("http://127.0.0.1:3100/", { headers: { host: "study.paulpan.net" } })).text();
	expect(hub).not.toContain('class="study-back"');
});
