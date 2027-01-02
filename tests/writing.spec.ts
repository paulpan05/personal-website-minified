import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
	WRITING_CONTENT_PIN,
	findWritingPiece,
	writingCrossRefSlugs,
	type WritingPiece,
} from "../src/lib/writing/series";

// Full prose ships as a static asset; read it directly in tests.
const WRITING_PIECES: WritingPiece[] = JSON.parse(
	readFileSync(
		join(process.cwd(), "public/writing-content/series.json"),
		"utf8",
	),
).pieces;

// Writing browser gate: 100% of rendered Writing surfaces
// (series index + every published piece, derived from the content
// data — never a sample, never a hardcoded count) checked for
// clipping/overflow at phone widths, plus known-bad DOM mutations
// the same checker must fail on (break-the-fix), and a real-use
// walk: index -> anchor -> back. Localhost serves every app, so
// Writing routes render here under /writing; host 404 behavior is
// covered in hosts.spec.ts.

const PUBLISHED_PIECES = WRITING_PIECES.filter(
	(p) => p.status === "published",
);
const SURFACES = [
	"/writing",
	...PUBLISHED_PIECES.map((piece) => `/writing/${piece.slug}`),
	"/writing/privacy",
	"/writing/no-such-piece",
];

/**
 * Measure clipping/overflow on the current Writing page. Returns a
 * list of failures: document horizontal overflow, the page column
 * escaping the viewport, and any text block wider than its box.
 */
async function clippingFailures(page: Page): Promise<string[]> {
	return page.evaluate(() => {
		const failures: string[] = [];
		const docOverflow =
			document.documentElement.scrollWidth - window.innerWidth;
		if (docOverflow > 1) failures.push(`document overflow ${docOverflow}px`);
		const column = document.querySelector(".writing-page");
		if (!column) {
			failures.push("writing page column missing");
			return failures;
		}
		const columnRect = column.getBoundingClientRect();
		if (columnRect.left < -1 || columnRect.right > window.innerWidth + 1) {
			failures.push("page column extends past viewport");
		}
		for (const el of column.querySelectorAll("h1, h2, h3, p, li, a")) {
			const htmlEl = el as HTMLElement;
			if (htmlEl.scrollWidth > htmlEl.clientWidth + 1) {
				failures.push(
					`text block overflow: "${(el.textContent ?? "").slice(0, 40)}"`,
				);
			}
		}
		return failures;
	});
}

test("100% of Writing surfaces pass the clipping gate at 390px and 360px", async ({
	page,
}) => {
	test.setTimeout(180_000);
	for (const width of [390, 360]) {
		await page.setViewportSize({ width, height: 844 });
		for (const route of SURFACES) {
			await page.goto(route);
			await expect(page.locator(".writing-page")).toBeVisible();
			const failures = await clippingFailures(page);
			expect(failures, `width ${width} route ${route}`).toEqual([]);
		}
	}
});

test("clipping gate fails on known-bad mutations (break-the-fix)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/writing");
	await expect(page.locator(".writing-page")).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);

	// Mutation 1: an unbroken over-long word in a piece title.
	await page.evaluate(() => {
		const title = document.querySelector(".writing-piece h3");
		if (title) {
			title.textContent = "x".repeat(240);
			(title as HTMLElement).style.whiteSpace = "nowrap";
		}
	});
	expect((await clippingFailures(page)).length).toBeGreaterThan(0);

	// Mutation 2: a fixed over-wide disclosure block (fresh page
	// so mutation 1 does not mask it).
	await page.goto("/writing");
	await expect(page.locator(".writing-page")).toBeVisible();
	await page.evaluate(() => {
		const block = document.querySelector(
			".writing-meta",
		) as HTMLElement;
		if (block) block.style.width = "900px";
	});
	expect((await clippingFailures(page)).length).toBeGreaterThan(0);
});

test("real-use walk: index -> anchor -> back, published prose, no sign-in", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/writing");
	await expect(
		page.getByRole("heading", {
			name: "How I Work With a Personal AI Agent",
		}),
	).toBeVisible();
	// No draft banner/disclosure; derived counts +
	// every piece linked, no auth.
	await expect(page.locator(".writing-banner")).toHaveCount(0);
	await expect(page.locator(".writing-disclosure")).toHaveCount(0);
	await expect(page.locator(".writing-meta").first()).toContainText(
		`${PUBLISHED_PIECES.length} pieces`,
	);
	await expect(page.locator(".writing-meta").first()).toContainText(
		"published December 30, 2026",
	);
	for (const piece of WRITING_PIECES) {
		await expect(page.getByRole("link", { name: piece.title })).toBeVisible();
	}
	await expect(page.getByRole("link", { name: "Sign in" })).toHaveCount(0);
	// Privacy exists (preview route); sign-in still does not.
	await expect(
		page.locator('a[href="/writing/privacy"]').first(),
	).toBeAttached();

	// Into the anchor via its index link.
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor piece missing from content data");
	await page.getByRole("link", { name: anchor.title }).click();
	await expect(page).toHaveURL(new RegExp(`/writing/${anchor.slug}$`));
	await expect(
		page.getByRole("heading", { name: anchor.title }),
	).toBeVisible();
	await expect(page.locator(".writing-banner")).toHaveCount(0);
	for (const section of anchor.sections) {
		if (!section.heading) continue;
		await expect(
			page.getByRole("heading", { name: section.heading, exact: true }),
		).toBeVisible();
	}
	// Full prose, not an outline: the anchor body is long-form.
	const anchorWords = (await page.locator(".writing-section").allInnerTexts())
		.join(" ")
		.split(/\s+/).length;
	expect(anchorWords).toBeGreaterThan(800);
	await expect(page.locator(".writing-disclosure")).toHaveCount(0);

	// Back to the index via the article back link (host-derived:
	// /writing on previews, never the personal homepage root).
	await page.getByRole("link", { name: /All pieces in the series/ }).click();
	await expect(page).toHaveURL(/\/writing$/);
	await expect(
		page.getByRole("heading", {
			name: "How I Work With a Personal AI Agent",
		}),
	).toBeVisible();
});

test("every published piece renders prose and all sections, no disclosure", async ({
	page,
}) => {
	for (const piece of PUBLISHED_PIECES) {
		await page.goto(`/writing/${piece.slug}`);
		await expect(page.getByRole("heading", { name: piece.title })).toBeVisible();
		await expect(page.locator(".writing-banner")).toHaveCount(0);
		await expect(page.locator(".writing-disclosure")).toHaveCount(0);
		expect(piece.sections.length).toBeGreaterThan(0);
		for (const section of piece.sections) {
			if (!section.heading) continue;
			await expect(
				page.getByRole("heading", { name: section.heading, exact: true }),
			).toBeVisible();
		}
		// Finished prose: every piece carries substantial body text
		// and no editorial flags.
		const body = (await page.locator(".writing-section").allInnerTexts()).join(
			" ",
		);
		expect(body.split(/\s+/).length, piece.slug).toBeGreaterThan(400);
		expect(body, piece.slug).not.toContain("[OWNER");
	}
});

test("in-article cross-references are links to the deep-dive pages", async ({
	page,
}) => {
	// Every structured cross-reference in the data resolves to a
	// published piece (no dead links, derived — never a fixed count).
	const allRefs = WRITING_PIECES.flatMap((piece) =>
		writingCrossRefSlugs(piece).map((slug) => ({ from: piece, slug })),
	);
	expect(allRefs.length).toBeGreaterThan(0);
	for (const { slug } of allRefs) {
		expect(findWritingPiece(slug)?.status, slug).toBe("published");
	}

	// On the anchor, each cross-reference renders as a link whose
	// text is the target title and whose href is host-derived
	// (/writing/<slug> on previews; /<slug> on writing hosts).
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor piece missing from content data");
	const anchorRefs = writingCrossRefSlugs(anchor);
	expect(anchorRefs.length).toBeGreaterThan(0);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`/writing/${anchor.slug}`);
	const crossRefs = page.locator("a.writing-cross-ref");
	await expect(crossRefs).toHaveCount(anchorRefs.length);
	for (const [index, slug] of anchorRefs.entries()) {
		const target = findWritingPiece(slug);
		if (!target) throw new Error(`cross-ref target missing: ${slug}`);
		await expect(crossRefs.nth(index)).toHaveText(target.title);
		await expect(crossRefs.nth(index)).toHaveAttribute(
			"href",
			`/writing/${slug}`,
		);
	}
	// No scaffold-era plain-text "(deep-dive: ...)" remains.
	const proseText = await page
		.locator(".writing-section p")
		.allTextContents();
	for (const text of proseText) {
		expect(text).not.toContain("(deep-dive:");
	}

	// Real-use walk: anchor -> cross-ref -> deep-dive -> back.
	const firstSlug = anchorRefs[0];
	const firstTarget = findWritingPiece(firstSlug);
	if (!firstTarget) throw new Error("first cross-ref target missing");
	await crossRefs.first().click();
	await expect(page).toHaveURL(new RegExp(`/writing/${firstSlug}$`));
	await expect(
		page.getByRole("heading", { name: firstTarget.title }),
	).toBeVisible();
	await expect(page.locator(".writing-banner")).toHaveCount(0);
	await page.goBack();
	await expect(page).toHaveURL(new RegExp(`/writing/${anchor.slug}$`));
});

test("no AI disclosure and no draft/editorial residue is reader-visible", async ({
	page,
}) => {
	for (const route of SURFACES.slice(0, 1 + PUBLISHED_PIECES.length)) {
		await page.goto(route);
		const text = await page.locator("body").innerText();
		expect(text, route).not.toMatch(/AI[- ]drafted|AI[- ]generated|not (yet )?(owner|human)[- ]reviewed|needs review/i);
		// No draft banner, flags, or editorial notes; no claim the
		// owner hand-wrote the prose.
		expect(text, route).not.toContain("Draft — owner rewrite pending");
		expect(text, route).not.toContain("Draft outline");
		expect(text, route).not.toContain("[OWNER");
		expect(text, route).not.toContain("outline packet");
		expect(text, route).not.toContain("owner to state");
		expect(text, route).not.toContain("Patterns only");
		expect(text, route).not.toContain("Context, once:");
		expect(text, route).not.toContain("I wrote this");
		expect(text, route).not.toContain("written by the owner");
	}
	// Economics context lives in the anchor's Costs section.
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor missing");
	await page.goto(`/writing/${anchor.slug}`);
	await expect(page.getByText(/These projects are non-commercial/)).toBeVisible();
});

test("terms glossary explains platform jargon with paired links", async ({
	page,
}) => {
	await page.goto("/writing");
	await expect(
		page.getByRole("heading", { name: "Terms used in this series" }),
	).toBeVisible();
	for (const term of ["Side chats", "Muse", "Etch", "BibleDevos", "DSA visualizer"]) {
		await expect(page.locator(".writing-term dt", { hasText: term }).first()).toBeVisible();
	}
	// Preview host pairs to the paulpan.net surfaces.
	await expect(
		page.locator('.writing-term dt a[href="https://etch.paulpan.net"]'),
	).toBeVisible();
	await expect(
		page.locator('.writing-term dt a[href="https://study.paulpan.net/dsa"]'),
	).toBeVisible();
	// Articles carry the same glossary behind a disclosure control.
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor missing");
	await page.goto(`/writing/${anchor.slug}`);
	await page.getByText("Terms used in this series").click();
	await expect(
		page.locator(".writing-terms-details .writing-term dt").first(),
	).toBeVisible();
});

test("article TOC, h2 ids, skip link, prev/next and related nav walk", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor missing");
	await page.goto(`/writing/${anchor.slug}`);
	// Skip link targets the main landmark.
	const skip = page.getByRole("link", { name: "Skip to content" });
	await expect(skip).toHaveAttribute("href", "#writing-main");
	await skip.focus();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/#writing-main$/);
	// Every section heading has a derived id and a TOC link to it.
	const tocLinks = page.locator(".writing-toc a");
	const headedSections = anchor.sections.filter(
		(s): s is typeof s & { heading: string } => Boolean(s.heading),
	);
	await expect(tocLinks).toHaveCount(headedSections.length);
	for (const [index, section] of headedSections.entries()) {
		const href = await tocLinks.nth(index).getAttribute("href");
		expect(href, section.heading).toMatch(/^#[a-z0-9-]+$/);
		await expect(page.locator(`h2${href}`)).toHaveText(section.heading);
	}
	await tocLinks.last().click();
	await expect(page).toHaveURL(/#[a-z0-9-]+$/);
	// Prev/next chain walks the whole series in order.
	await page.goto(`/writing/${anchor.slug}`);
	for (const piece of PUBLISHED_PIECES.slice(1)) {
		await page.getByRole("link", { name: new RegExp(`Next: ${piece.title}`) }).click();
		await expect(page).toHaveURL(new RegExp(`/writing/${piece.slug}$`));
		// Every deep-dive links back to the anchor.
		await expect(
			page.locator(".writing-piece-nav").getByRole("link", { name: anchor.title, exact: true }),
		).toBeVisible();
	}
	// Deletion page: named cross-refs are links with reader labels.
	await page.goto("/writing/deletion-on-inference");
	await expect(
		page.locator('a.writing-cross-ref[href="/writing/guardrails-experiment"]'),
	).toHaveText("the guardrails experiment");
	await expect(
		page.locator('a.writing-cross-ref[href="/writing/verification-gates"]'),
	).toHaveText("Verification Gates");
});

test("per-article metadata, privacy page, and 404 suggestions", async ({
	page,
	request,
}) => {
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor missing");
	const article = await request.get(`/writing/${anchor.slug}`);
	const html = await article.text();
	expect(html).toContain(`property="og:title" content="${anchor.title} · Writing"`);
	expect(html).toMatch(
		new RegExp(
			`rel="canonical" href="http://(localhost|127\\.0\\.0\\.1):\\d+/writing/${anchor.slug}"`,
		),
	);
	expect(html).toMatch(
		new RegExp(
			`property="og:url" content="http://(localhost|127\\.0\\.0\\.1):\\d+/writing/${anchor.slug}"`,
		),
	);
	expect(html.split('name="robots"').length - 1).toBe(1);
	expect(html).toContain("noindex");

	await page.goto("/writing/privacy");
	await expect(page.getByRole("heading", { name: "Privacy" })).toBeVisible();
	await expect(page.getByText(/no sign-in/)).toBeVisible();
	await expect(page.getByText(/bot-detection script/)).toBeVisible();
	await expect(page.getByText(/network-error-logging/)).toBeVisible();
	await expect(page.getByText(/Web Analytics beacon/)).toBeVisible();
	await expect(page.getByText(/cloudflareinsights/)).toBeVisible();

	const missing = await page.goto("/writing/no-such-piece");
	expect(missing?.status()).toBe(404);
	await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
	await expect(page.getByRole("link", { name: anchor.title })).toBeVisible();
	const missingHtml = await (await request.get("/writing/no-such-piece")).text();
	expect(missingHtml).not.toContain('rel="canonical"');
	expect(missingHtml.split('name="robots"').length - 1).toBe(1);
});

test("phone menu lists pieces, Escape closes, tap targets are 44px", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/writing");
	const toggle = page.getByRole("button", { name: /Menu/ });
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await toggle.click();
	await expect(toggle).toHaveAttribute("aria-expanded", "true");
	const menuPiece = page.locator(".writing-nav-piece").first();
	await expect(menuPiece).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(menuPiece).toBeHidden();
	// Reopen and navigate by tapping a piece row.
	await toggle.click();
	await menuPiece.click();
	await expect(page).toHaveURL(/\/writing\/[a-z-]+$/);

	// Tap targets: back link, footer links, index titles,
	// cross-references all measure at least 44px tall.
	async function heights(selector: string): Promise<number[]> {
		return page.evaluate((sel) => {
			return [...document.querySelectorAll(sel)]
				.filter((el) => (el as HTMLElement).offsetParent !== null)
				.map((el) => el.getBoundingClientRect().height);
		}, selector);
	}
	const anchor = PUBLISHED_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor missing");
	await page.goto(`/writing/${anchor.slug}`);
	for (const selector of [
		".writing-back a",
		".writing-footer .site-links a",
		".writing-toc a",
		"a.writing-cross-ref",
	]) {
		const measured = await heights(selector);
		expect(measured.length, selector).toBeGreaterThan(0);
		for (const height of measured) {
			expect(height, selector).toBeGreaterThanOrEqual(43.5);
		}
	}
	await page.goto("/writing");
	for (const height of await heights(".writing-piece h3 a")) {
		expect(height).toBeGreaterThanOrEqual(43.5);
	}
});

test("writing externalized pin agrees and raw corpus 404s", async ({ request }) => {
	expect(WRITING_CONTENT_PIN.counts.units).toBe(WRITING_PIECES.length);
	const origin = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
	const raw = await request.get(`${origin}/writing-content/series.json`);
	expect(raw.status()).toBe(404);
});
