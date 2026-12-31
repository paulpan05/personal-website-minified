import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/sitemap.xml"];

test("routes return 200", async ({ request, baseURL }) => {
	for (const route of ROUTES) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(200);
	}
});

test("no horizontal overflow at mobile width", async ({ page }) => {
	// 16 routes, each a full page load: the default 30s budget is
	// per-test, not per-route.
	test.setTimeout(120_000);
	await page.setViewportSize({ width: 390, height: 844 });
	for (const route of [
		"/",
		"/system-design",
		"/dsa",
		"/library",
		"/dsa/practice/dsa-ex-doubling-ledger",
		"/system-design/practice/pastebin",
		"/leadership",
		"/leadership/practice/design-doc-full",
		"/reliability",
		"/reliability/practice/reliability-slo-proposal",
		"/agentic-engineering",
		"/agentic-engineering/practice/agentic-what-agentic-engineering-is",
		"/agentic-platforms",
		"/agentic-platforms/practice/platforms-claude-code",
		"/distributed-deep",
		"/distributed-deep/practice/distributed-ex-paxos-simulation",
		"/gpu",
		"/gpu/practice/gpu-ex-roofline-verdict",
		"/gpu/practice/gpu-matrix-unit-design",
		"/gpu/platforms",
		"/gpu/platforms?family=device-queue-setup&platform=webgpu",
		"/gpu/platforms?family=matrix-tensor-ops&platform=webgpu",
		"/finance/compounding",
		"/quiz",
		"/gpu/platforms?family=matrix-tensor-ops&platform=vulkan",
		"/gpu/platforms?family=matrix-tensor-ops&platform=directx",
		"/gpu/platforms?family=matrix-tensor-ops&platform=triton",
		"/gpu/platforms?family=multi-device-collectives&platform=opencl-sycl",
	]) {
		await page.goto(route);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth,
		);
		expect(overflow, route).toBeLessThanOrEqual(1);
	}
});

// Content is public signed-out; only persistence requires an
// account. State/drafts/history APIs refuse signed-out access
// (401/503, never data); media and judge practice are not
// auth-blocked (locally they 503/404 for missing bindings/ids).
test("study content public, persistence gated", async ({ request, baseURL, page }) => {
	for (const [route, heading] of [
		["/system-design", "System Design"],
		["/dsa", "Data Structures"],
		["/library", "Language Library"],
		["/dsa/practice/dsa-ex-doubling-ledger", "Data Structures"],
		["/system-design/practice/pastebin", "System Design"],
		["/leadership", "Leadership"],
		["/leadership/practice/design-doc-full", "Leadership"],
		["/ai-engineering", "AI Engineering"],
		["/ai-engineering/practice/ai-ex-paged-kv-scheduler", "AI Engineering"],
		["/ai-engineering/practice/ai-eval-plan", "AI Engineering"],
		["/gpu", "GPU Systems"],
		["/gpu/platforms", "GPU Platforms"],
		["/gpu/practice/gpu-ex-roofline-verdict", "GPU Systems"],
		["/gpu/practice/gpu-matrix-unit-design", "GPU Systems"],
		["/mobile", "Mobile"],
		["/mobile/practice/mobile-ex-sync-conflict", "Mobile"],
		["/mobile/practice/mobile-platform-decision", "Mobile"],
		["/reliability", "Reliability &amp; Cost"],
		["/agentic-engineering", "Agentic Engineering"],
		["/agentic-platforms", "Agentic Platforms"],
		["/reliability/practice/reliability-slo-proposal", "Reliability &amp; Cost"],
		["/distributed-deep", "Distributed Deep"],
		["/distributed-deep/practice/distributed-ex-paxos-simulation", "Distributed Deep"],
		["/distributed-deep/practice/distributed-consensus-comparison", "Distributed Deep"],
		["/finance/compounding", "Compounding"],
		["/quiz", "Daily quiz"],
	] as const) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(200);
		expect(await res.text(), route).toContain(heading);
	}

	for (const route of [
		"/dsa/practice/no-such-exercise",
		"/system-design/practice/no-such-prompt",
		"/leadership/practice/no-such-prompt",
		"/ai-engineering/practice/no-such-item",
		"/gpu/practice/no-such-item",
		"/mobile/practice/no-such-item",
		"/reliability/practice/no-such-item",
		"/distributed-deep/practice/no-such-item",
		// Clean break: pre-refactor prompt id does not redirect.
		"/gpu/practice/gpu-tensor-core-design",
	]) {
		const res = await request.get(`${baseURL}${route}`);
		expect(res.status(), route).toBe(404);
	}

	const gone = await request.get(`${baseURL}/study`, { maxRedirects: 0 });
	expect(gone.status()).toBe(404);
	for (const route of ["/system-design", "/dsa", "/leadership", "/ai-engineering", "/gpu", "/gpu/platforms", "/mobile", "/reliability", "/agentic-engineering", "/agentic-platforms", "/distributed-deep", "/library", "/sign-in", "/api/state?section=dsa", "/api/auth/get-session", "/api/video-metadata"]) {
		const main = await request.get(`http://127.0.0.1:3100${route}`, {
			headers: { host: "paulpan.net" },
			maxRedirects: 0,
		});
		expect(main.status(), `main host ${route}`).toBe(404);
	}

	// Persistence APIs: signed-out refused, no data.
	for (const apiRoute of [
		"/api/state?section=system-design",
		"/api/state?section=dsa",
		"/api/drafts?kind=dsa-code&itemId=x&language=cpp",
		"/api/history?type=submission&id=1",
		"/api/history?type=rubric&id=1",
	]) {
		const api = await request.get(`${baseURL}${apiRoute}`);
		expect([401, 503], apiRoute).toContain(api.status());
		const body = await api.json();
		expect(body.error, apiRoute).toBeTruthy();
		expect(body.topics, apiRoute).toBeUndefined();
	}
	for (const [apiRoute, data] of [
		["/api/state", { section: "dsa", type: "setSetting", key: "dsa.plan", value: "normal" }],
		["/api/drafts", { kind: "dsa-code", itemId: "x", language: "cpp", payload: { source: "x" }, updatedAt: "2026-12-20T00:00:00Z" }],
	] as const) {
		const post = await request.post(`${baseURL}${apiRoute}`, { data });
		expect([401, 503], apiRoute).toContain(post.status());
	}

	// Public media/judge: not auth-blocked. Locally no R2/JUDGE
	// binding, so 503 (or 404 unknown id) — never 401.
	for (const apiRoute of [
		"/api/lecture/system-design/ddia-tradeoffs/short.mp4",
		"/api/library/heaps-priority-queues/cpp/short.mp4",
		"/api/gpu-platform/device-queue-setup/cuda/short.mp4",
		"/api/video-metadata",
		"/api/judge?exerciseId=whatever",
	]) {
		const api = await request.get(`${baseURL}${apiRoute}`);
		expect(api.status(), apiRoute).not.toBe(401);
	}
	const judgePost = await request.post(`${baseURL}/api/judge`, {
		data: { exerciseId: "whatever", language: "cpp", source: "int main(){}" },
	});
	expect(judgePost.status()).toBe(404);

	await page.goto("/dsa");
	await expect(page.getByRole("link", { name: "Study" }).first()).toBeVisible();
});

test("section pages link back to the study hub", async ({ request, baseURL }) => {
	for (const [route, backHref] of [
		["/system-design", "/"],
		["/dsa", "/"],
		["/library", "/"],
		["/dsa/practice/dsa-ex-doubling-ledger", "/dsa"],
		["/system-design/practice/pastebin", "/system-design"],
	] as const) {
		const html = await (await request.get(`${baseURL}${route}`)).text();
		expect(html, route).toContain(`class="study-back" href="${backHref}"`);
		expect(html, route).toContain("←");
	}
	const hub = await (await request.get("http://127.0.0.1:3100/", { headers: { host: "study.paulpan.net" } })).text();
	expect(hub).not.toContain('class="study-back"');
});
