import { expect, test } from "@playwright/test";
import {
	learnerSynthesisText,
} from "../src/lib/study/learner-text";
import { sectionPageTitle } from "../src/lib/study/page-meta";
import {
	GPU_PLATFORMS_DEF,
	LIBRARY_DEF,
	NAV_ENTRIES,
	SECTION_REGISTRY,
	unitCode,
} from "../src/lib/study/sections";

// Batch E (F-62..F-69): copy, privacy, metadata, accessibility.

test("synthesis labels strip internal unit slugs (F-69)", () => {
	expect(
		learnerSynthesisText(
			"Original synthesis for gpu-architecture-roofline: capacity-vs-bandwidth ordering derived from PMPP Ch. 5.",
		),
	).toBe(
		"Original synthesis: Capacity-vs-bandwidth ordering derived from PMPP Ch. 5.",
	);
	expect(
		learnerSynthesisText(
			"Original arithmetic synthesis for senior-behavioral-prep; follow-up standard.",
		),
	).not.toContain("senior-behavioral-prep");
	expect(learnerSynthesisText("Synthesis: MTTR decomposition.")).toBe(
		"Original synthesis: MTTR decomposition.",
	);
	expect(learnerSynthesisText("Original synthesis (honesty label).")).toBe(
		"Original synthesis: written for this unit; no single source states it directly.",
	);
});

test("one name per section; unit codes keyed (F-65)", () => {
	for (const entry of NAV_ENTRIES) {
		expect(entry.navLabel, entry.id).toBe(entry.label);
	}
	for (const entry of [...SECTION_REGISTRY, GPU_PLATFORMS_DEF, LIBRARY_DEF]) {
		expect(entry.blurb, entry.id).not.toContain("where uploaded");
		expect(entry.blurb, entry.id).not.toContain("rubric-judged");
		expect(entry.blurb, entry.id).not.toContain("surrogate");
	}
	expect(unitCode("leadership", 0)).toBe("L1");
	expect(unitCode("mobile", 5)).toBe("M6");
	expect(unitCode("reliability", 9)).toBe("R10");
	expect(unitCode("ai-engineering", 3)).toBe("AI-4");
	expect(unitCode("gpu", 1)).toBe("GPU-2");
	expect(unitCode("distributed-deep", 6)).toBe("D7");
	expect(unitCode("dsa", 0)).toBeNull();
});

test("section titles vary by tab/unit (F-66)", () => {
	expect(sectionPageTitle("Data Structures & Algorithms", {})).toBe(
		"Data Structures & Algorithms — Study Hub",
	);
	expect(
		sectionPageTitle("Data Structures & Algorithms", { tab: "quiz" }),
	).toContain("Quiz");
	expect(
		sectionPageTitle("GPU Systems", {
			tab: "learn",
			unit: "gpu-execution-model",
		}),
	).toContain("Learn");
	expect(
		sectionPageTitle("GPU Platforms", {
			family: "device-queue-setup",
			platform: "webgpu",
		}),
	).toContain("WebGPU");
});

test("privacy discloses analytics and all sections (F-62/F-63)", async ({
	request,
}) => {
	const res = await request.get("http://127.0.0.1:3100/privacy", {
		headers: { host: "study.paulpan.net" },
	});
	expect(res.status()).toBe(200);
	const html = await res.text();
	expect(html).toContain("Cloudflare Web Analytics");
	expect(html).toContain("static.cloudflareinsights.com");
	expect(html).not.toContain("does not run advertising or third-party analytics");
	expect(html).toContain("Sign in with Google");
	expect(html).not.toContain("Continue with Google");
	for (const entry of NAV_ENTRIES) {
		expect(html, entry.label).toContain(entry.label.replace("&", "&amp;"));
	}
	// Jump links to every subsection (F-67).
	for (const id of ["overview", "analytics", "retention", "changes"]) {
		expect(html).toContain(`href="#${id}"`);
		expect(html).toContain(`id="${id}"`);
	}
});

test("self-canonical, unique titles, skip link, manifest (F-65/F-66/F-67)", async ({
	request,
}) => {
	const cases: Array<[string, string]> = [
		["/dsa", "/dsa"],
		["/dsa?tab=quiz", "/dsa"],
		["/library?family=heaps-priority-queues&language=cpp", "/library"],
		["/sign-in", "/sign-in"],
		["/dsa/practice/dsa-ex-doubling-ledger", "/dsa/practice/dsa-ex-doubling-ledger"],
	];
	const titles = new Set<string>();
	for (const [route, canonicalPath] of cases) {
		const res = await request.get(`http://127.0.0.1:3100${route}`, {
			headers: { host: "study.paulpan.net" },
		});
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? "";
		expect(new URL(canonical).pathname, route).toBe(canonicalPath);
		const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
		expect(title, route).not.toBe("");
		titles.add(title);
		expect(html, route).toContain('class="skip-link" href="#main-content"');
		expect(html, route).toContain('id="main-content"');
		expect(html, route).toContain('href="/manifest-study.json"');
		// noindex is an owner decision; Batch E must not change it.
		if (!route.startsWith("/privacy")) {
			expect(html, route).toContain('name="robots" content="noindex, nofollow"');
		}
	}
	expect(titles.size).toBe(cases.length);
	const manifest = await (
		await request.get("http://127.0.0.1:3100/manifest-study.json")
	).json();
	expect(manifest.name).toBe("Study Hub");
});

test("tabs take arrow keys; quiz answer keeps focus (F-67)", async ({
	page,
}) => {
	await page.goto("/dsa?tab=quiz");
	const tabs = page.getByRole("tab");
	await expect(tabs.first()).toBeVisible();
	// Roving tabindex: only the selected tab is in the tab order.
	const tabIndexes = await tabs.evaluateAll((els) =>
		els.map((el) => (el as HTMLElement).tabIndex),
	);
	expect(tabIndexes.filter((i) => i === 0)).toHaveLength(1);
	await page.getByRole("tab", { name: /Quiz/ }).focus();
	await page.keyboard.press("ArrowRight");
	await expect(page.getByRole("tab", { name: /Practice/ })).toBeFocused();
	await expect(page).toHaveURL(/tab=practice/);
	await page.keyboard.press("ArrowLeft");
	await expect(page.getByRole("tab", { name: /Quiz/ })).toBeFocused();

	// Answering a quiz question must not drop focus to <body>.
	const option = page.locator(".study-quiz-option").first();
	await expect(option).toBeVisible();
	await option.click();
	const focused = await page.evaluate(
		() => document.activeElement?.tagName ?? "",
	);
	expect(focused).not.toBe("BODY");
	await expect(page.locator(".study-feedback")).toBeVisible();
});

test("heading order and target sizes on a section page (F-67/F-68)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/library?family=heaps-priority-queues&language=cpp");
	await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
	const levels = await page.evaluate(() =>
		Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) =>
			Number(h.tagName.slice(1)),
		),
	);
	for (let i = 1; i < levels.length; i++) {
		expect(levels[i] - levels[i - 1], `heading ${i}`).toBeLessThanOrEqual(1);
	}
	// Standalone controls are at least 44px tall; checkboxes 24px.
	const small = await page.evaluate(() => {
		const bad: string[] = [];
		for (const el of document.querySelectorAll<HTMLElement>(
			"button, select, .site-footer .site-links a",
		)) {
			const r = el.getBoundingClientRect();
			if (r.width > 0 && r.height > 0 && r.height < 44) {
				bad.push(`${el.tagName}.${el.className} ${Math.round(r.height)}px`);
			}
		}
		return bad;
	});
	expect(small).toEqual([]);
});

test("auth fields have visible borders and styled status (F-68)", async ({
	page,
}) => {
	await page.goto("/sign-in");
	const input = page.locator(".study-auth-form input").first();
	await expect(input).toBeVisible();
	const border = await input.evaluate(
		(el) => getComputedStyle(el).borderTopColor,
	);
	// $dim, not the old near-invisible $border (#d5dde8 light scheme).
	expect(border).not.toBe("rgb(213, 221, 232)");
});
