import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MathDiagram } from "../src/components/Math/MathDiagram";
import {
	mathQuizLoadValue,
	mathQuizSaveValue,
} from "../src/components/Math/MathInteractive";
import { formatTick, validateDiagramData } from "../src/lib/math/diagram";
import {
	MATH_ABSENCE_PATTERN,
	mathContentErrors,
	quizCueing,
	quizCueingErrors,
	visibleRawTexErrors,
} from "../src/lib/math/gates";
import {
	addMathSidecar,
	EMPTY_MATH_VIDEO_METADATA,
	normalizeMathVideoMetadata,
	parseMathLectureKey,
	parseMathMetadataKey,
} from "../src/lib/math/lecture";
import {
	MATH_CONTENT_PIN,
	MATH_GLOBAL_PATHS,
	MATH_SECTIONS,
	mathCounts,
	mathPathPrerequisiteSections,
	mathPathSections,
} from "../src/lib/math/registry";
import {
	firstSentence,
	plainMathText,
	renderMathText,
	renderRichText,
	renderTex,
} from "../src/lib/math/render-math";
import type { MathSection } from "../src/lib/math/types";
import {
	isAuthServingHost,
	isMathHost,
	isMathServingHost,
	mainSiteForHost,
	mathHostForMainHost,
	mathSectionHref,
	mathUnitHref,
	surfaceForHost,
} from "../src/lib/study/hosts";
import { googleCredentialsForHost } from "../src/lib/study/google-credentials";
import { publicSurfacesForHost } from "../src/lib/surfaces";

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";

// Full sections read synchronously from content files (test-only;
// app code loads them lazy per section via unit-data.ts).
const FULL_SECTIONS: MathSection[] = (() => {
	const byId = new Map<string, MathSection>();
	for (const name of readdirSync(join(process.cwd(), "public/math-content")).sort()) {
		const file = JSON.parse(readFileSync(join(process.cwd(), "public/math-content", name), "utf8"));
		const existing = byId.get(file.section.id);
		if (!existing) {
			byId.set(file.section.id, { ...file.section, sources: [...file.sources], units: [...file.units] });
		} else {
			const known = new Set(existing.sources.map((s: { id: string }) => s.id));
			for (const s of file.sources) if (!known.has(s.id)) existing.sources.push(s);
			existing.units.push(...file.units);
		}
	}
	return [...byId.values()].sort((a, b) => a.number - b.number);
})();

test("registry: sections/units derived, ids unique, plans present", () => {
	const counts = mathCounts();
	expect(counts.sections).toBe(MATH_SECTIONS.length);
	expect(counts.units).toBe(
		MATH_SECTIONS.reduce((n, s) => n + s.units.length, 0),
	);
	expect(counts.units).toBeGreaterThan(0);
	expect(counts.acceleratedUnits).toBeGreaterThan(0);
	expect(counts.acceleratedUnits).toBeLessThan(counts.units);
	const ids = MATH_SECTIONS.flatMap((s) => s.units.map((u) => u.id));
	expect(new Set(ids).size).toBe(ids.length);
	for (const section of MATH_SECTIONS) {
		expect(section.normalWeeks).toBeGreaterThan(0);
		expect(section.acceleratedWeeks).toBeGreaterThan(0);
		expect(section.units.length).toBeGreaterThan(0);
	}
});

test("content gates pass: citations, diagrams, KaTeX strict, absence", () => {
	expect(mathContentErrors(FULL_SECTIONS)).toEqual([]);
});

test("quiz cueing at chance", () => {
	const cueing = quizCueing(FULL_SECTIONS);
	expect(cueing.total).toBeGreaterThan(0);
	expect(quizCueingErrors(FULL_SECTIONS)).toEqual([]);
});

test("known-bad fixtures fail every gate class", () => {
	const clone = (): MathSection[] =>
		JSON.parse(JSON.stringify(FULL_SECTIONS)) as MathSection[];

	// Unresolved citation.
	const badCite = clone();
	badCite[0].units[0].cards[0].sourceRefs = [
		{ source: "no-such-source", locator: "ch. 1" },
	];
	expect(mathContentErrors(badCite).join("\n")).toContain("unresolved source");

	// Missing locator.
	const badLocator = clone();
	badLocator[0].units[0].quiz[0].sourceRefs = [
		{ source: badLocator[0].sources[0].id, locator: "" },
	];
	expect(mathContentErrors(badLocator).join("\n")).toContain("missing locator");

	// Unsupported TeX command (KaTeX strict).
	const badTex = clone();
	badTex[0].units[0].entry += " $\\definitelynotacommand{x}$";
	expect(mathContentErrors(badTex).join("\n")).toContain("KaTeX strict failed");

	// Banned disclosure wording.
	const badWording = clone();
	badWording[0].units[0].entry += " needs-review";
	expect(mathContentErrors(badWording).join("\n")).toContain(
		"banned disclosure wording",
	);

	// Unknown diagram shape.
	expect(validateDiagramData("sankey", { nodes: [] }).length).toBeGreaterThan(0);
	expect(
		validateDiagramData("plot", { fn: "x; process.exit()" }).length,
	).toBeGreaterThan(0);
	expect(
		validateDiagramData("geometry", {
			points: { A: [0, 0] },
			segments: [["A", "B"]],
		}).length,
	).toBeGreaterThan(0);
	expect(
		validateDiagramData("table", { headers: ["a"], rows: [["x", "y"]] })
			.length,
	).toBeGreaterThan(0);
	expect(
		validateDiagramData("flow", { nodes: ["a"], edges: [["a", "b"]] }).length,
	).toBeGreaterThan(0);
	expect(validateDiagramData("tree", { children: [] }).length).toBeGreaterThan(0);

	// Quiz cueing: longest always correct + one position.
	const badQuiz = clone();
	for (const section of badQuiz) {
		for (const unit of section.units) {
			for (const item of unit.quiz) {
				item.options = ["a much longer correct option than the rest", "b", "c", "d"];
				item.answer = 0;
			}
		}
	}
	expect(quizCueingErrors(badQuiz).length).toBeGreaterThan(0);
});

test("KaTeX rendering: htmlAndMathml, strict, no raw TeX", () => {
	const html = renderMathText("Euler: $e^{i\\pi}+1=0$ and $$\\int_0^1 x\\,dx$$");
	expect(html).toContain("<math");
	expect(html).toContain("katex");
	expect(html).not.toContain("$");
	expect(() => renderTex("\\nope{x}", false)).toThrow();
	expect(() => renderMathText("unmatched $x")).toThrow();
	expect(renderMathText("<script>")).not.toContain("<script>");
});

test("absence gate: math data/UI sources carry no banned wording", () => {
	const roots = ["src/lib/math", "src/components/Math", "src/app/math"];
	for (const root of roots) {
		const walk = (dir: string): string[] =>
			readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
				entry.isDirectory()
					? walk(join(dir, entry.name))
					: [join(dir, entry.name)],
			);
		for (const file of walk(root)) {
			const text = readFileSync(file, "utf8");
			// gates.ts defines the pattern itself; content/UI must be clean.
			if (file.endsWith("gates.ts")) continue;
			expect(MATH_ABSENCE_PATTERN.test(text), file).toBe(false);
		}
	}
});

test("host mapping: math hosts, pairing, auth, google inert", () => {
	expect(isMathHost("math.paulpan.net")).toBe(true);
	expect(isMathHost("math.panpaul.com")).toBe(true);
	expect(isMathHost("paulpan.net")).toBe(false);
	expect(isMathServingHost("study.paulpan.net")).toBe(false);
	expect(isMathServingHost("localhost:3100")).toBe(true);
	expect(isAuthServingHost("math.paulpan.net")).toBe(true);
	expect(surfaceForHost("math.panpaul.com")).toBe("math");
	expect(mathHostForMainHost("paulpan.net")).toBe("math.paulpan.net");
	expect(mathHostForMainHost("panpaul.com")).toBe("math.panpaul.com");
	expect(mainSiteForHost("math.panpaul.com").mathHref).toBe(
		"https://math.panpaul.com",
	);
	expect(mainSiteForHost("paulpan.net").mathHref).toBe(
		"https://math.paulpan.net",
	);
	expect(mathSectionHref("math.paulpan.net", "foundations")).toBe(
		"/foundations",
	);
	expect(mathUnitHref("localhost:3100", "foundations", "logic")).toBe(
		"/math/foundations/logic",
	);
	// Google SSO inert until BOTH MATH_GOOGLE_* are set; other
	// surfaces' credentials never enable math.
	expect(googleCredentialsForHost("math.paulpan.net", {})).toBeNull();
	expect(
		googleCredentialsForHost("math.paulpan.net", {
			MATH_GOOGLE_CLIENT_ID: "id",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("math.paulpan.net", {
			GOOGLE_CLIENT_ID: "id",
			GOOGLE_CLIENT_SECRET: "secret",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("math.paulpan.net", {
			MATH_GOOGLE_CLIENT_ID: "id",
			MATH_GOOGLE_CLIENT_SECRET: "secret",
		}),
	).toEqual({ clientId: "id", clientSecret: "secret" });
	// Sites Hub listing is domain-paired.
	for (const domain of ["paulpan.net", "panpaul.com"]) {
		const math = publicSurfacesForHost(domain).find((s) => s.label === "Math");
		expect(math?.href).toBe(`https://math.${domain}`);
	}
});

test("lecture serving logic: key whitelist + metadata aggregation", () => {
	const section = MATH_SECTIONS[0];
	const unit = section.units[0];
	expect(parseMathLectureKey(section.id, unit.id, "short.mp4")?.key).toBe(
		`math/${section.id}/${unit.id}/short.mp4`,
	);
	expect(parseMathLectureKey(section.id, unit.id, "deep-transcript.md")).not.toBeNull();
	expect(parseMathLectureKey(section.id, unit.id, "metadata.json")).toBeNull();
	expect(parseMathLectureKey("nope", unit.id, "short.mp4")).toBeNull();
	expect(parseMathLectureKey(section.id, "nope", "short.mp4")).toBeNull();
	expect(parseMathLectureKey(section.id, "../etc", "short.mp4")).toBeNull();

	const location = parseMathMetadataKey(
		`math/${section.id}/${unit.id}/metadata.json`,
	);
	expect(location).toEqual({
		section: section.id,
		unitId: unit.id,
		key: `math/${section.id}/${unit.id}/metadata.json`,
	});
	expect(parseMathMetadataKey("lectures/dsa/x/metadata.json")).toBeNull();

	const metadata = {
		...EMPTY_MATH_VIDEO_METADATA,
		math: {} as typeof EMPTY_MATH_VIDEO_METADATA.math,
	};
	expect(
		addMathSidecar(metadata, location!, {
			version: 1,
			kind: "lecture",
			tiers: {
				short: {
					durationSec: 420,
					sizeBytes: 123,
					chapters: [{ atSec: 0, title: "Start" }],
				},
				deep: { durationSec: 0 },
			},
		}),
	).toBe(true);
	expect(metadata.math[section.id][unit.id].short?.durationSec).toBe(420);
	expect(metadata.math[section.id][unit.id].deep).toBeUndefined();
	// Garbage in, empty out.
	expect(normalizeMathVideoMetadata("junk").math).toEqual({});
	expect(normalizeMathVideoMetadata(null).math).toEqual({});
});

test("host guards: math pages serve only on math/dev hosts", async ({
	request,
}) => {
	const section = MATH_SECTIONS[0];
	const unit = section.units[0];
	// Math host: hub, section, unit.
	for (const path of ["/", `/${section.id}`, `/${section.id}/${unit.id}`]) {
		const res = await request.get(`${ORIGIN}${path}`, {
			headers: { host: "math.paulpan.net" },
		});
		expect(res.status(), `math host ${path}`).toBe(200);
	}
	// Preview paths 404 on the math host (no duplicate pages).
	const preview = await request.get(`${ORIGIN}/math`, {
		headers: { host: "math.paulpan.net" },
	});
	expect(preview.status()).toBe(404);
	// Other hosts 404 math paths.
	for (const host of ["paulpan.net", "study.paulpan.net", "etch.paulpan.net"]) {
		for (const path of ["/math", `/${section.id}`, `/${section.id}/${unit.id}`]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${path}`).toBe(404);
		}
	}
	// Math host 404s other apps' paths.
	for (const path of ["/system-design", "/recipes", "/apologetics", "/writing", "/sites"]) {
		const res = await request.get(`${ORIGIN}${path}`, {
			headers: { host: "math.panpaul.com" },
			maxRedirects: 0,
		});
		expect(res.status(), `math host ${path}`).toBe(404);
	}
	// Dev preview paths serve.
	for (const path of ["/math", `/math/${section.id}`, `/math/${section.id}/${unit.id}`]) {
		const res = await request.get(`${ORIGIN}${path}`);
		expect(res.status(), `preview ${path}`).toBe(200);
	}
});

test("quiz storage bridge: legacy submitted shape round-trips", () => {
	// Legacy in-progress draft resumes at the first open question.
	expect(
		JSON.parse(
			mathQuizLoadValue(
				JSON.stringify({ answers: [1, null], submitted: false, recorded: false }),
				2,
			)!,
		),
	).toEqual({ answers: [1, null], position: 1, recorded: false });
	// All answered but never submitted: resume on the last question,
	// do not auto-finish/record on open.
	expect(
		JSON.parse(
			mathQuizLoadValue(
				JSON.stringify({ answers: [1, 0], submitted: false, recorded: false }),
				2,
			)!,
		),
	).toEqual({ answers: [1, 0], position: 1, recorded: false });
	// Legacy submitted draft restores as the finished position.
	expect(
		JSON.parse(
			mathQuizLoadValue(
				JSON.stringify({ answers: [1, 0], submitted: true, recorded: true }),
				2,
			)!,
		),
	).toEqual({ answers: [1, 0], position: 2, recorded: true });
	// New writes keep the legacy submitted flag alongside position.
	expect(
		JSON.parse(
			mathQuizSaveValue(
				JSON.stringify({ answers: [1, 0], position: 2, recorded: true }),
				2,
			),
		),
	).toEqual({ answers: [1, 0], submitted: true, recorded: true, position: 2 });
	expect(mathQuizLoadValue(null, 2)).toBeNull();
	expect(mathQuizLoadValue("not json", 2)).toBe("not json");
});

test("rendered unit: math typeset, no raw TeX, noindex, quiz persists", async ({
	page,
}) => {
	const section = MATH_SECTIONS[0];
	const unit = section.units[0];
	await page.goto(`${ORIGIN}/math/${section.id}/${unit.id}`);
	await expect(page.locator("h1")).toContainText(unit.title);
	const robots = await page
		.locator('meta[name="robots"]')
		.getAttribute("content");
	expect(robots).toContain("noindex");
	// KaTeX rendered (MathML present), no $ delimiters in visible text.
	expect(await page.locator(".katex").count()).toBeGreaterThan(0);
	const text = await page.locator("main").innerText();
	expect(text).not.toContain("$\\");
	// No lecture metadata uploaded yet: no broken empty player.
	expect(await page.locator("video").count()).toBe(0);
	// Unit shell: Learn / Cards / Quiz / Practice shared tabs,
	// lecture inside Learn (no separate Lecture tab).
	await expect(page.getByRole("tab", { name: /^Learn$/ })).toHaveAttribute(
		"aria-selected",
		"true",
	);
	await expect(page.getByRole("tab", { name: /^Cards \(\d+\)$/ })).toBeVisible();
	await expect(page.getByRole("tab", { name: /^Quiz \(\d+\)$/ })).toBeVisible();
	await expect(
		page.getByRole("tab", { name: /^Practice \(\d+\)$/ }),
	).toBeVisible();
	await expect(page.getByRole("tab", { name: /Lecture/ })).toHaveCount(0);
	// Quiz answer survives refresh under the legacy storage key/shape.
	await page.getByRole("tab", { name: /^Quiz / }).click();
	await page.locator(".sf-quiz-option").first().click();
	await expect(page.locator(".sf-quiz-option").first()).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	const draft = await page.evaluate(
		(key) => JSON.parse(window.localStorage.getItem(key) ?? "null"),
		`math:quiz:${section.id}:${unit.id}`,
	);
	expect(draft.submitted).toBe(false);
	expect(draft.position).toBe(0);
	expect(typeof draft.answers[0]).toBe("number");
	await page.reload();
	await page.getByRole("tab", { name: /^Quiz / }).click();
	await expect(page.locator(".sf-quiz-option").first()).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	// Shared flashcard deck reveals the back + grade pills.
	await page.getByRole("tab", { name: /^Cards / }).click();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	await expect(page.getByRole("button", { name: "Again" })).toBeVisible();
	await expect(page.getByRole("button", { name: "Known" })).toBeVisible();
});

test("390px: hub and unit have no page-level horizontal overflow", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	const section = MATH_SECTIONS[0];
	const unit = section.units[0];
	for (const path of ["/math", `/math/${section.id}/${unit.id}`]) {
		await page.goto(`${ORIGIN}${path}`);
		const overflow = await page.evaluate(
			() =>
				document.documentElement.scrollWidth -
				document.documentElement.clientWidth,
		);
		expect(overflow, path).toBeLessThanOrEqual(0);
	}
});

test("media token + metadata APIs are math-host scoped", async ({ request }) => {
	const section = MATH_SECTIONS[0];
	const unit = section.units[0];
	const scope = `math:${section.id}:${unit.id}`;
	// Main host cannot mint math tokens.
	const blocked = await request.get(
		`${ORIGIN}/api/media-token?scope=${encodeURIComponent(scope)}`,
		{ headers: { host: "paulpan.net" } },
	);
	expect(blocked.status()).toBe(404);
	// Unknown unit scope 404s even on the math host.
	const unknown = await request.get(
		`${ORIGIN}/api/media-token?scope=${encodeURIComponent(`math:${section.id}:nope`)}`,
		{ headers: { host: "math.paulpan.net" } },
	);
	expect(unknown.status()).toBe(404);
	// Lecture file without a token fails closed (403) or 503 without
	// signing secret/R2 locally — never 200.
	const media = await request.get(
		`${ORIGIN}/api/math-lecture/${section.id}/${unit.id}/short.mp4`,
		{ headers: { host: "math.paulpan.net" } },
	);
	expect([403, 503]).toContain(media.status());
	// Metadata aggregate on math host: shape present (503 without R2).
	const metadata = await request.get(`${ORIGIN}/api/video-metadata`, {
		headers: { host: "math.paulpan.net" },
	});
	expect([200, 503]).toContain(metadata.status());
	const body = (await metadata.json()) as { math?: unknown };
	expect(body.math).toBeDefined();
	// State API: math section is surface-scoped (401 signed out, not 404,
	// on math host; 404 on study host).
	const stateMath = await request.get(`${ORIGIN}/api/state?section=math`, {
		headers: { host: "math.paulpan.net" },
	});
	expect(stateMath.status()).not.toBe(404);
	const stateStudy = await request.get(`${ORIGIN}/api/state?section=math`, {
		headers: { host: "study.paulpan.net" },
	});
	expect(stateStudy.status()).toBe(404);
});

test("rich solutions: fenced/model code blocks, inline code, bold, paragraphs", () => {
	const fenced = renderRichText(
		"Intro $x$.\n\n```python\ndef f(x):\n    if x:\n        return 1\n```\nOutput: `P(X >= 8) = 0.1018` and **done**; $V^{**}$ stays math.",
	);
	// Code renders as a pre/code block, indentation preserved, no fences.
	expect(fenced).toContain("<pre><code>def f(x):\n    if x:\n        return 1</code></pre>");
	expect(fenced).not.toContain("```");
	expect(fenced).toContain("<code>P(X &gt;= 8) = 0.1018</code>");
	expect(fenced).toContain("<strong>done</strong>");
	// ** inside math is TeX, not bold markup.
	expect(fenced).toContain("katex");
	expect(fenced).not.toContain("<strong></strong>");
	// Unfenced "Model code:" blocks (calculus-2 style) also become code.
	const model = renderRichText(
		"Text.\nModel code:\nfor i in range(3):\n    print(i)\nExpected output: 0 1 2.",
	);
	expect(model).toContain("<pre><code>for i in range(3):\n    print(i)</code></pre>");
	expect(model).toContain("<p>Expected output: 0 1 2.</p>");
	// Lists and paragraph breaks.
	const listed = renderRichText("First.\n\n- one $a$\n- two\n\nSecond.");
	expect(listed).toContain("<ul><li>one ");
	expect(listed).toContain("<p>Second.</p>");
	// Every fenced/model-code solution in the registry renders
	// without visible fences.
	for (const section of FULL_SECTIONS) {
		for (const unit of section.units) {
			for (const item of unit.practice) {
				const html = renderRichText(item.solution);
				expect(html, `${section.id}/${unit.id}`).not.toContain("```");
				expect(visibleRawTexErrors(html), `${section.id}/${unit.id}`).toEqual([]);
			}
		}
	}
});

test("raw-TeX gate: known-bad fixtures fail, rendered math passes", () => {
	// Plain $...$ in visible text is raw TeX.
	expect(visibleRawTexErrors("<p>Vectors in $\\mathbb{R}^n$</p>").length).toBeGreaterThan(0);
	expect(visibleRawTexErrors("<h1>The $n$-th roots</h1>").length).toBeGreaterThan(0);
	// KaTeX output (MathML annotation carries the TeX source) passes.
	expect(visibleRawTexErrors(renderMathText("Vectors in $\\mathbb{R}^n$"))).toEqual([]);
	// Literal $ in code and in script payloads is not visible TeX.
	expect(visibleRawTexErrors("<pre><code>$x$</code></pre>")).toEqual([]);
	expect(
		visibleRawTexErrors('<script>self.__next_f.push("$y$")</script><p>ok</p>'),
	).toEqual([]);
	// Content gate: bad TeX in a source-note synthesis fails.
	const clone = (): MathSection[] =>
		JSON.parse(JSON.stringify(FULL_SECTIONS)) as MathSection[];
	const badSynthesis = clone();
	badSynthesis[0].units[0].cards[0].sourceRefs = [
		{ synthesis: "Extension to $\\definitelynotacommand{x}$ here." },
	];
	expect(mathContentErrors(badSynthesis).join("\n")).toContain("KaTeX strict failed");
	// Content gate: TeX delimiters in an SVG diagram label fail.
	const badLabel = clone();
	let labelled = false;
	for (const section of badLabel) {
		for (const unit of section.units) {
			for (const block of unit.blocks) {
				if (block.type === "diagram" && block.kind === "flow" && !labelled) {
					(block.data as { nodes: string[] }).nodes[0] = "$x$ node";
					labelled = true;
				}
			}
		}
	}
	expect(labelled).toBe(true);
	expect(mathContentErrors(badLabel).join("\n")).toContain("would render raw");
	// Plain-text flattening for metadata never leaks delimiters.
	expect(plainMathText("Vectors in $\\mathbb{R}^n$")).toBe("Vectors in R^n");
	expect(plainMathText("$(\\sqrt{a}-\\sqrt{b})^2\\ge0$")).not.toContain("$");
	expect(firstSentence("The numbers $1,2,3,\\ldots$ until done. Next.")).toBe(
		"The numbers $1,2,3,\\ldots$ until done.",
	);
});

test("diagram ticks and open-circle annotations", () => {
	// Floating-point artifact at zero labels as 0, never 2.2e-15.
	expect(formatTick(2.2e-15, 2.2)).toBe("0");
	expect(formatTick(-1e-12, 0.5)).toBe("0");
	expect(formatTick(0.004, 0.004)).toBe("0.004");
	expect(formatTick(-2.2, 1.1)).toBe("-2.2");
	// Open-circle annotation validates; unknown types fail the gate.
	expect(
		validateDiagramData("plot", {
			fn: "(x^2-4)/(x^2-x-2)",
			annotations: [{ type: "open-circle", x: 2, y: 4 / 3, label: "hole" }],
		}),
	).toEqual([]);
	expect(
		validateDiagramData("plot", {
			fn: "x",
			annotations: [{ type: "dot", x: 1, y: 1 }],
		}).length,
	).toBeGreaterThan(0);
	expect(
		validateDiagramData("plot", {
			fn: "x",
			annotations: [{ type: "open-circle", x: "2", y: 1 }],
		}).length,
	).toBeGreaterThan(0);
	// Renderer draws the hollow marker + label at data coords
	// (hole at (2, 4/3) in the polynomials unit).
	const html = renderToStaticMarkup(
		createElement(MathDiagram, {
			block: {
				type: "diagram",
				kind: "plot",
				caption: "Hole at $x=2$.",
				data: {
					fn: "(x^2-4)/(x^2-x-2)",
					xMin: -3,
					xMax: 4,
					annotations: [
						{ type: "open-circle", x: 2, y: 4 / 3, label: "hole" },
					],
				},
			},
		}),
	);
	expect(html).toContain("math-open-circle");
	expect(html).toContain("hole");
	expect(visibleRawTexErrors(html)).toEqual([]);
});

test("hub paths disclose derived outside prerequisites", () => {
	for (const path of MATH_GLOBAL_PATHS) {
		const inPath = new Set(mathPathSections(path).map((s) => s.id));
		for (const section of mathPathPrerequisiteSections(path)) {
			expect(inPath.has(section.id), `${path.id} -> ${section.id}`).toBe(false);
		}
	}
	const engineer = MATH_GLOBAL_PATHS.find((p) => p.id === "engineer-ml")!;
	expect(
		mathPathPrerequisiteSections(engineer).map((s) => s.id),
	).toContain("calculus-1");
	const applied = MATH_GLOBAL_PATHS.find((p) => p.id === "applied")!;
	expect(mathPathPrerequisiteSections(applied).map((s) => s.id)).toContain(
		"calculus-1",
	);
});

test("rendered pages: no visible raw TeX on hub/section/unit sample", async ({
	page,
}) => {
	// Sample covers each formerly-raw class: section entry blurbs,
	// block titles, source-note synthesis/locators, code notes.
	const paths = [
		"/math",
		"/math/foundations",
		"/math/algebra-functions",
		"/math/calculus-2",
		"/math/discrete",
		"/math/probability",
		"/math/algebra-functions/vectors-and-geometry-in-r-n",
		"/math/algebra-functions/complex-numbers-i-polar-form",
		"/math/algebra-functions/sequences-and-limits-intuitive",
		"/math/calculus-2/line-integrals",
		"/math/discrete/counting-principles",
		"/math/probability/laws-of-large-numbers",
	];
	for (const path of paths) {
		await page.goto(`${ORIGIN}${path}`);
		const html = await page.content();
		expect(visibleRawTexErrors(html), path).toEqual([]);
	}
	// Code-note label reads as reader copy, not an internal note.
	await page.goto(`${ORIGIN}/math/foundations/proof-techniques-i`);
	const text = await page.locator("main").innerText();
	expect(text).not.toContain("Code note:");
	expect(text).not.toContain("n/a:");
	expect(text).toContain("No code exercise:");
});

test("rendered solution: code block with indentation, no fences", async ({
	page,
}) => {
	// First unit (registry order) whose solution fences indented code.
	let target: { section: string; unit: string; index: number } | null = null;
	for (const section of FULL_SECTIONS) {
		for (const unit of section.units) {
			const index = unit.practice.findIndex(
				(item) => item.solution.includes("```") && /\n {4,}\S/.test(item.solution),
			);
			if (index >= 0 && !target) {
				target = { section: section.id, unit: unit.id, index };
			}
		}
	}
	expect(target).not.toBeNull();
	await page.goto(`${ORIGIN}/math/${target!.section}/${target!.unit}`);
	// Multi-item PracticePanel: attempt first, then reveal the model.
	await page.getByRole("tab", { name: /^Practice / }).click();
	await page
		.locator(".sf-textarea")
		.nth(target!.index)
		.fill("My attempt at this problem.");
	await page
		.getByRole("button", { name: "Show model solution" })
		.nth(target!.index)
		.click();
	const code = page.locator(".math-solution-code pre code").first();
	await expect(code).toBeVisible();
	const codeText = await code.innerText();
	expect(codeText).toMatch(/\n {4,}\S/);
	const mainText = await page.locator("main").innerText();
	expect(mainText).not.toContain("```");
});

test("privacy on math hosts is noindex like hub/units", async ({ request }) => {
	const res = await request.get(`${ORIGIN}/privacy`, {
		headers: { host: "math.paulpan.net" },
	});
	expect(res.status()).toBe(200);
	const body = await res.text();
	expect(body).toContain("noindex");
	expect(body).not.toContain('content="index, follow"');
});

test("390px: diagram labels legible, tick artifact gone", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/math/linear-algebra/eigenvalues-and-eigenvectors`);
	const effective = await page.evaluate(() => {
		const svg = document.querySelector(".math-diagram svg");
		const label = document.querySelector(".math-svg-label");
		if (!svg || !label) return 0;
		const viewBoxWidth = (svg as SVGSVGElement).viewBox.baseVal.width;
		const fontSize = parseFloat(getComputedStyle(label).fontSize);
		return (fontSize * svg.getBoundingClientRect().width) / viewBoxWidth;
	});
	expect(effective).toBeGreaterThanOrEqual(10);
	await page.goto(`${ORIGIN}/math/calculus-1/differentiation-applications`);
	const labels = await page.evaluate(() =>
		Array.from(document.querySelectorAll(".math-svg-label")).map(
			(el) => el.textContent ?? "",
		),
	);
	expect(labels.join(" ")).not.toContain("e-15");
	expect(labels).toContain("0");
});

test("math externalized pin agrees and raw corpus 404s", async ({ request }) => {
	expect(MATH_CONTENT_PIN.counts.units).toBe(mathCounts().units);
	expect(MATH_CONTENT_PIN.counts.cards).toBe(mathCounts().cards);
	expect(MATH_CONTENT_PIN.counts.quiz).toBe(mathCounts().quiz);
	const raw = await request.get(`${ORIGIN}/math-content/foundations-a.json`);
	expect(raw.status()).toBe(404);
});
