import { expect, test, type Page } from "@playwright/test";
import { SECTION_REGISTRY } from "../src/lib/study/sections";

// Phone filter layout gate (owner screenshot, Dec 31 2026): on the
// Agentic Engineering Learn tab at phone width the MODULE label
// wrapped letter-by-letter vertically and its select overflowed the
// right edge. Root cause was shared: filter labels are inline-flex
// whose text node can shrink to one character while the select keeps
// its longest-option intrinsic width. Every Study section renders
// the same StudySection filter row, so gate all of them (plus the
// quiz scope select and code-practice filters, same label+select
// pattern) at 390px: no document horizontal overflow, no control
// escaping the viewport, no label text wrapping vertically.

const ORIGIN = "http://localhost:3100";

async function filterLayoutFailures(
	page: Page,
	selector: string,
): Promise<string[]> {
	return page.evaluate((sel) => {
		const failures: string[] = [];
		const vw = window.innerWidth;
		const docOverflow =
			document.documentElement.scrollWidth - vw;
		if (docOverflow > 1)
			failures.push(`document horizontal overflow ${docOverflow}px`);
		for (const label of document.querySelectorAll(`${sel} label`)) {
			const name = (label.textContent ?? "").trim().slice(0, 30);
			const rect = label.getBoundingClientRect();
			if (rect.right > vw + 1 || rect.left < -1)
				failures.push(
					`label "${name}" escapes viewport: left=${Math.round(rect.left)} right=${Math.round(rect.right)} vw=${vw}`,
				);
			// Vertical letter-by-letter wrap: the label's own text
			// node renders many lines tall instead of one.
			for (const node of label.childNodes) {
				if (node.nodeType !== Node.TEXT_NODE) continue;
				if (!(node.textContent ?? "").trim()) continue;
				const range = document.createRange();
				range.selectNodeContents(node);
				const textRect = range.getBoundingClientRect();
				const fontSize = parseFloat(
					getComputedStyle(label).fontSize,
				);
				if (textRect.height > fontSize * 2.2)
					failures.push(
						`label "${name}" text wraps vertically: height=${Math.round(textRect.height)}px fontSize=${fontSize}px`,
					);
			}
			for (const control of label.querySelectorAll("select, input")) {
				const c = control.getBoundingClientRect();
				if (c.right > vw + 1 || c.left < -1)
					failures.push(
						`control in label "${name}" escapes viewport: left=${Math.round(c.left)} right=${Math.round(c.right)} vw=${vw}`,
					);
			}
		}
		return failures;
	}, selector);
}

test("all Study section Learn filters fit 390px without vertical labels", async ({
	page,
}) => {
	test.setTimeout(300_000);
	await page.setViewportSize({ width: 390, height: 844 });
	const failures: string[] = [];
	for (const section of SECTION_REGISTRY) {
		await page.goto(`${ORIGIN}${section.route}?tab=learn`, { waitUntil: "domcontentloaded" });
		await page.locator(".study-filters").waitFor();
		for (const failure of await filterLayoutFailures(
			page,
			".study-filters",
		))
			failures.push(`${section.id} learn: ${failure}`);
	}
	expect(failures).toEqual([]);
});

test("all Study section quiz scope selects fit 390px", async ({
	page,
}) => {
	test.setTimeout(300_000);
	await page.setViewportSize({ width: 390, height: 844 });
	const failures: string[] = [];
	for (const section of SECTION_REGISTRY) {
		await page.goto(`${ORIGIN}${section.route}?tab=quiz`, { waitUntil: "domcontentloaded" });
		await page.locator(".study-search select").first().waitFor();
		for (const failure of await filterLayoutFailures(
			page,
			"#study-panel-quiz, .study-section",
		))
			failures.push(`${section.id} quiz: ${failure}`);
	}
	expect(failures).toEqual([]);
});

test("code practice filters fit 390px without vertical labels", async ({
	page,
}) => {
	test.setTimeout(300_000);
	await page.setViewportSize({ width: 390, height: 844 });
	const failures: string[] = [];
	let exercised = 0;
	for (const section of SECTION_REGISTRY) {
		if (!(section.practiceKinds as readonly string[]).includes("code")) continue;
		await page.goto(`${ORIGIN}${section.route}?tab=practice`, { waitUntil: "domcontentloaded" });
		const filters = page.locator(".study-practice-filters");
		await filters.waitFor({ timeout: 60_000 }).catch(() => {});
		if ((await filters.count()) === 0) continue;
		exercised += 1;
		for (const failure of await filterLayoutFailures(
			page,
			".study-practice-filters",
		))
			failures.push(`${section.id} practice: ${failure}`);
	}
	expect(exercised).toBeGreaterThan(0);
	expect(failures).toEqual([]);
});
