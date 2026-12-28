import { expect, test, type Page } from "@playwright/test";
import {
	WRITING_PIECES,
	findWritingPiece,
	writingCrossRefSlugs,
} from "../src/lib/writing/series";

// Writing browser gate: 100% of rendered Writing surfaces
// (series index + every draft piece, derived from the content
// data — never a sample, never a hardcoded count) checked for
// clipping/overflow at phone widths, plus known-bad DOM mutations
// the same checker must fail on (break-the-fix), and a real-use
// walk: index -> anchor -> back. Localhost serves every app, so
// Writing routes render here under /writing; host 404 behavior is
// covered in hosts.spec.ts.

const DRAFT_PIECES = WRITING_PIECES.filter((p) => p.status === "draft");
const SURFACES = [
	"/writing",
	...DRAFT_PIECES.map((piece) => `/writing/${piece.slug}`),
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

	// Mutation 2: a fixed over-wide banner (fresh page so mutation
	// 1 does not mask it).
	await page.goto("/writing");
	await expect(page.locator(".writing-page")).toBeVisible();
	await page.evaluate(() => {
		const banner = document.querySelector(".writing-banner") as HTMLElement;
		if (banner) banner.style.width = "900px";
	});
	expect((await clippingFailures(page)).length).toBeGreaterThan(0);
});

test("real-use walk: index -> anchor -> back, draft-marked, no sign-in", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/writing");
	await expect(
		page.getByRole("heading", {
			name: "How I Work With a Personal AI Agent",
		}),
	).toBeVisible();
	// Draft banner + derived counts + every piece linked, no auth.
	await expect(page.locator(".writing-banner")).toContainText(
		"Draft — owner rewrite pending",
	);
	await expect(page.locator(".writing-meta").first()).toContainText(
		`${WRITING_PIECES.length} pieces planned`,
	);
	for (const piece of WRITING_PIECES) {
		await expect(page.getByRole("link", { name: piece.title })).toBeVisible();
	}
	await expect(page.getByRole("link", { name: "Sign in" })).toHaveCount(0);
	await expect(page.locator('a[href="/privacy"]')).toHaveCount(0);

	// Into the anchor via its index link.
	const anchor = DRAFT_PIECES.find((p) => p.kind === "anchor");
	if (!anchor) throw new Error("anchor piece missing from content data");
	await page.getByRole("link", { name: anchor.title }).click();
	await expect(page).toHaveURL(new RegExp(`/writing/${anchor.slug}$`));
	await expect(
		page.getByRole("heading", { name: anchor.title }),
	).toBeVisible();
	await expect(page.locator(".writing-banner")).toContainText(
		"not in the owner's voice",
	);
	for (const section of anchor.sections) {
		await expect(
			page.getByRole("heading", { name: section.heading }),
		).toBeVisible();
	}
	await expect(page.getByText(/Disclosure:/)).toBeVisible();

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

test("every draft piece renders banner, disclosure, and all sections", async ({
	page,
}) => {
	for (const piece of DRAFT_PIECES) {
		await page.goto(`/writing/${piece.slug}`);
		await expect(page.getByRole("heading", { name: piece.title })).toBeVisible();
		await expect(page.locator(".writing-banner")).toContainText(
			"Draft — owner rewrite pending",
		);
		await expect(page.getByText(/Disclosure:/)).toBeVisible();
		expect(piece.sections.length).toBeGreaterThan(0);
		for (const section of piece.sections) {
			await expect(
				page.getByRole("heading", { name: section.heading }),
			).toBeVisible();
		}
	}
});

test("in-article cross-references are links to the deep-dive pages", async ({
	page,
}) => {
	// Every structured cross-reference in the data resolves to a
	// draft piece (no dead links, derived — never a fixed count).
	const allRefs = WRITING_PIECES.flatMap((piece) =>
		writingCrossRefSlugs(piece).map((slug) => ({ from: piece, slug })),
	);
	expect(allRefs.length).toBeGreaterThan(0);
	for (const { slug } of allRefs) {
		expect(findWritingPiece(slug)?.status, slug).toBe("draft");
	}

	// On the anchor, each cross-reference renders as a link whose
	// text is the target title and whose href is host-derived
	// (/writing/<slug> on previews; /<slug> on writing hosts).
	const anchor = DRAFT_PIECES.find((p) => p.kind === "anchor");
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
	// No plain-text "(deep-dive: <Title>)" remains unlinked: the
	// titles inside cross-reference parentheses are the links.
	const bulletText = await page
		.locator(".writing-section li")
		.allTextContents();
	for (const slug of new Set(anchorRefs)) {
		const title = findWritingPiece(slug)?.title;
		const mentions = bulletText.filter((text) =>
			text.includes(`(deep-dive: ${title})`),
		).length;
		const linked = anchorRefs.filter((ref) => ref === slug).length;
		expect(mentions, slug).toBe(linked);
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
	await expect(page.locator(".writing-banner")).toContainText(
		"Draft — owner rewrite pending",
	);
	await page.goBack();
	await expect(page).toHaveURL(new RegExp(`/writing/${anchor.slug}$`));
});
