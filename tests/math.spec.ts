import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { validateDiagramData } from "../src/lib/math/diagram";
import {
	MATH_ABSENCE_PATTERN,
	mathContentErrors,
	quizCueing,
	quizCueingErrors,
} from "../src/lib/math/gates";
import {
	addMathSidecar,
	EMPTY_MATH_VIDEO_METADATA,
	normalizeMathVideoMetadata,
	parseMathLectureKey,
	parseMathMetadataKey,
} from "../src/lib/math/lecture";
import {
	MATH_SECTIONS,
	mathCounts,
} from "../src/lib/math/registry";
import { renderMathText, renderTex } from "../src/lib/math/render-math";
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
	expect(mathContentErrors(MATH_SECTIONS)).toEqual([]);
});

test("quiz cueing at chance", () => {
	const cueing = quizCueing(MATH_SECTIONS);
	expect(cueing.total).toBeGreaterThan(0);
	expect(quizCueingErrors(MATH_SECTIONS)).toEqual([]);
});

test("known-bad fixtures fail every gate class", () => {
	const clone = (): MathSection[] =>
		JSON.parse(JSON.stringify(MATH_SECTIONS)) as MathSection[];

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
	// Quiz answer survives refresh.
	const firstOption = page.locator(".math-quiz-option input").first();
	await firstOption.check();
	await page.reload();
	await expect(page.locator(".math-quiz-option input").first()).toBeChecked();
	// Card flip reveals the back.
	await page.locator(".math-flashcard").click();
	await expect(page.locator(".math-flashcard")).toContainText("Back — tap to flip");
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
