import { expect, test, type Page } from "@playwright/test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SectionUnitsDetails } from "../src/components/StudyForm/HomeUnits";

// Home-depth convergence (UI convergence): Physics / Geography /
// Earth / Literature / Apologetics / FaithTech / Biology / History
// homes are Study-style section cards — the unit list folds into a
// closed <details> per section/plan instead of expanding every
// unit down the page. Search, plan controls, and continue/start
// links stay outside the disclosure and keep working.

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";

test("SectionUnitsDetails renders a closed pill summary, empty renders nothing", () => {
	const html = renderToStaticMarkup(
		h(SectionUnitsDetails, {
			label: "Units in Mechanics",
			count: 12,
			children: h("ul", null, h("li", null, "Unit one")),
		}),
	);
	expect(html).toContain('class="sf-unit-details"');
	expect(html).not.toContain("open");
	expect(html).toContain("Units in Mechanics");
	expect(html).toContain("12 units");
	expect(html).toContain("Unit one");
	expect(
		renderToStaticMarkup(
			h(SectionUnitsDetails, {
				label: "Units in Empty",
				count: 0,
				children: "x",
			}),
		),
	).toBe("");
});

/** First disclosure starts closed, hides its unit links, opens on summary click. */
async function expectFoldedUnitList(page: Page) {
	const details = page.locator("details.sf-unit-details");
	await expect(details.first()).toBeVisible();
	expect(await details.count()).toBeGreaterThan(0);
	const openCount = await page.evaluate(
		() =>
			document.querySelectorAll("details.sf-unit-details[open]").length,
	);
	expect(openCount).toBe(0);
	const first = details.first();
	await expect(first.locator("summary")).toBeVisible();
	await expect(first.locator("summary")).toContainText(
		/\d+ (units?|modules?|topics?)/,
	);
	const firstLink = first.locator("a").first();
	await expect(firstLink).toBeHidden();
	await first.locator("summary").click();
	await expect(firstLink).toBeVisible();
}

test("physics home: section cards fold units, plan + continue outside", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/physics`);
	await expect(
		page.getByRole("button", { name: "Accelerated plan" }),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: /^(Start|Continue):/ }),
	).toBeVisible();
	await expectFoldedUnitList(page);
	await page.getByRole("button", { name: "Accelerated plan" }).click();
	await expect(page.getByText(/of \d+ units done/)).toBeVisible();
	await expect(
		page.locator("details.sf-unit-details summary").first(),
	).toBeVisible();
});

test("geography home: plan folds by section, plan toggle outside", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/geography`);
	await expect(
		page.getByRole("button", { name: "Accelerated", exact: true }),
	).toBeVisible();
	await expectFoldedUnitList(page);
	await page.getByRole("button", { name: "Accelerated", exact: true }).click();
	await expect(
		page.locator("details.sf-unit-details summary").first(),
	).toBeVisible();
	await expect(page.getByRole("heading", { name: "Sections", exact: true, level: 2 })).toBeVisible();
});

test("earth home: section cards fold units, search outside and working", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/earth-astronomy`);
	await page.getByLabel(/Search by title/).fill("plate tectonics");
	await expect(
		page.getByRole("status").filter({ hasText: "match" }),
	).toBeVisible();
	await expectFoldedUnitList(page);
});

test("literature home: section cards fold modules, plans outside", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/literature`);
	await expect(page.getByRole("heading", { name: "Plans" })).toBeVisible();
	await expectFoldedUnitList(page);
});

test("apologetics home: tracks fold topics, start-here + finder outside", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/apologetics`);
	await expect(
		page.getByRole("heading", { name: "Start here", exact: true }),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: /Find what they say/ }),
	).toBeVisible();
	await expectFoldedUnitList(page);
});

test("faithtech home: sections fold units, plan views outside and working", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/faithtech`);
	await expectFoldedUnitList(page);
	await page
		.getByRole("button", { name: /Accelerated plan \(\d+\)/ })
		.click();
	await expect(
		page.getByRole("heading", { name: "Accelerated plan" }),
	).toBeVisible();
	const details = page.locator("details.sf-unit-details");
	await expect(details.first().locator("summary")).toBeVisible();
	await details.first().locator("summary").click();
	await expect(details.first().locator("a").first()).toBeVisible();
});

test("biology home: plan preview folds, plan toggle + section cards outside", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/biology`);
	await expect(
		page.getByRole("button", { name: /Accelerated · \d+ units/ }),
	).toBeVisible();
	await expectFoldedUnitList(page);
	await page
		.getByRole("button", { name: /Accelerated · \d+ units/ })
		.click();
	await expect(
		page.locator("details.sf-unit-details summary").first(),
	).toContainText("Accelerated plan");
	await expect(page.getByRole("heading", { name: "Sections", exact: true, level: 2 })).toBeVisible();
});

test("history home: schedule + sections fold, search + plan outside and working", async ({
	page,
}) => {
	await page.goto(`${ORIGIN}/history`);
	await page.getByLabel(/Search units/).fill("empire");
	await expect(
		page.getByRole("heading", { name: /Matching units \(\d+\)/ }),
	).toBeVisible();
	await expect(page.getByLabel(/Plan/)).toBeVisible();
	await expectFoldedUnitList(page);
});
