import { expect, test, type Page } from "@playwright/test";

/**
 * Rendered diagram label gate: every SVG <text> on sampled diagram
 * pages (worst-case + representative per surface) must not overlap
 * another text element in the same SVG and must not clip outside
 * the viewBox. Seeded mutation proves the checker can fail.
 * Data-level sweep of all 234 history maps: scripts/diagram-gates.mjs.
 */
const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";

const PAGES = [
	"/history/i01", // owner screenshot: Niah/Northern Vietnam overlap
	"/history/l13", // longest history place label
	"/biology/development/dev-aging-senescence", // truncated details
	"/math/linear-algebra/eigenvalues-and-eigenvectors",
	"/math/calculus-1/differentiation-applications",
	"/biology/molecular-cell/mc16-photosynthesis-light-reactions", // longest edge label
	"/biology/physiology/potassium-acid-base-renal-endocrine", // cycle n>=5
	"/math/foundations/proof-techniques-i", // 5-line flow node
];

type Box = { text: string; x: number; y: number; w: number; h: number; vbW: number; vbH: number; svg: number };

async function textBoxes(page: Page): Promise<Box[]> {
	return page.evaluate(() => {
		const out: Box[] = [];
		document.querySelectorAll("svg").forEach((svg, si) => {
			const vb = (svg as SVGSVGElement).viewBox.baseVal;
			if (!vb.width) return;
			const svgRect = svg.getBoundingClientRect();
			const sx = vb.width / svgRect.width;
			const sy = vb.height / svgRect.height;
			svg.querySelectorAll("text").forEach((el) => {
				// Client rect accounts for transforms (rotated axis
				// labels); getBBox does not.
				const r = el.getBoundingClientRect();
				if (!r.width || !r.height) return;
				out.push({
					text: (el.textContent ?? "").slice(0, 60),
					x: (r.x - svgRect.x) * sx, y: (r.y - svgRect.y) * sy,
					w: r.width * sx, h: r.height * sy,
					vbW: vb.width, vbH: vb.height, svg: si,
				});
			});
		});
		return out;
	});
}

function violations(boxes: Box[]): string[] {
	const bad: string[] = [];
	for (const b of boxes) {
		if (b.x < -1 || b.y < -1 || b.x + b.w > b.vbW + 1 || b.y + b.h > b.vbH + 1)
			bad.push(`clips viewBox: "${b.text}" [${b.x},${b.y} ${b.w}x${b.h}] vs ${b.vbW}x${b.vbH}`);
	}
	for (let i = 0; i < boxes.length; i++)
		for (let j = i + 1; j < boxes.length; j++) {
			const a = boxes[i], b = boxes[j];
			if (a.svg !== b.svg) continue;
			const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
			const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
			// Require meaningful intersection, not 1px antialias touch.
			if (ox > 2 && oy > 2) bad.push(`overlap: "${a.text}" / "${b.text}" (${Math.round(ox)}x${Math.round(oy)})`);
		}
	return bad;
}

for (const path of PAGES) {
	for (const width of [1280, 390]) {
		test(`diagram labels no overlap/clip ${path} @${width}`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(`${ORIGIN}${path}`);
			await page.waitForTimeout(600);
			const boxes = await textBoxes(page);
			expect(boxes.length, `${path} should render diagram text`).toBeGreaterThan(0);
			expect(violations(boxes), path).toEqual([]);
		});
	}
}

test("seeded overlapping labels are detected (mutation)", async ({ page }) => {
	await page.goto(`${ORIGIN}/history/i01`);
	await page.evaluate(() => {
		const svg = document.querySelector("svg.history-map-svg")!;
		const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
		t.setAttribute("x", "54");
		t.setAttribute("y", "39");
		t.setAttribute("class", "history-map-label");
		t.textContent = "Northern Vietnam rockshelters seeded overlap";
		svg.appendChild(t);
	});
	const boxes = await textBoxes(page);
	expect(violations(boxes).length).toBeGreaterThan(0);
});
