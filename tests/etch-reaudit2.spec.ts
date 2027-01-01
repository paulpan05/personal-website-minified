import { expect, test, type Page } from "@playwright/test";
import { lessonPath } from "../src/lib/big-ideas/tracks";
import {
	BIG_IDEAS_FULL_LESSONS as BIG_IDEAS_LESSONS,
	BIG_IDEAS_FULL_TRACKS as BIG_IDEAS_TRACKS,
} from "./etch-content";
import {
	entryKey,
	questionKey,
	resolveQuizRun,
	type QuizEntry,
	type StoredQuizRun,
} from "../src/lib/big-ideas/quiz-run";
import { diagramAccessibleLabel, formatValue } from "../src/components/Etch/Diagram";

// Etch Codex re-audit residuals (Dec 30, 2026): one executable
// gate per defect class, each with a break-the-fix mutation the
// same checker must fail on. Inventory is registry-derived.

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const ETCH_HOSTS = ["etch.paulpan.net", "etch.panpaul.com"];
const TODAY = "2026-12-30";

function entriesFor(lessonIds: string[]): QuizEntry[] {
	return lessonIds.flatMap((id) => {
		const lesson = BIG_IDEAS_LESSONS.find((l) => l.id === id)!;
		return lesson.quiz.map((item) => ({ lesson, item }));
	});
}

test("R1/R9: daily snapshot survives a changed pool; bare-id collision cannot inherit picks", () => {
	// Namespaced identity is unique across the whole registry even
	// though bare ids repeat (168 distinct bare / 243 questions).
	const keys = BIG_IDEAS_LESSONS.flatMap((l) =>
		l.quiz.map((q) => questionKey(l.id, q.id)),
	);
	expect(new Set(keys).size).toBe(keys.length);
	const bare = BIG_IDEAS_LESSONS.flatMap((l) => l.quiz.map((q) => q.id));
	expect(new Set(bare).size).toBeLessThan(bare.length);

	// Changed-pool trial (pure): snapshot from pool A, recomputed
	// draw from pool B is a different question set; the snapshot,
	// position and picks must win.
	const snapshot = entriesFor(["asset-classes"]).slice(0, 4);
	const changedDraw = entriesFor(["efficient-markets"]).slice(0, 4);
	expect(changedDraw.map(entryKey)).not.toEqual(snapshot.map(entryKey));
	const saved: StoredQuizRun = {
		day: TODAY,
		itemKeys: snapshot.map(entryKey),
		position: 1,
		picks: [0, null, null, null],
		score: 0,
		recorded: false,
	};
	const resolved = resolveQuizRun({
		scope: "daily",
		lesson: undefined,
		draw: changedDraw,
		saved,
		today: TODAY,
		registry: BIG_IDEAS_LESSONS,
	});
	expect(resolved.restored).toBe(true);
	expect(resolved.items.map(entryKey)).toEqual(snapshot.map(entryKey));
	expect(resolved.position).toBe(1);
	expect(resolved.picks).toEqual([0, null, null, null]);

	// Completed same-day attempt also survives the pool change.
	const completed = resolveQuizRun({
		scope: "daily",
		lesson: undefined,
		draw: changedDraw,
		saved: { ...saved, position: 4, picks: [0, 1, 2, 0], recorded: true },
		today: TODAY,
		registry: BIG_IDEAS_LESSONS,
	});
	expect(completed.items.map(entryKey)).toEqual(snapshot.map(entryKey));
	expect(completed.position).toBe(4);
	expect(completed.recorded).toBe(true);

	// Collision: two lessons sharing bare id q1. A legacy bare-id
	// daily snapshot whose sequence matches a *different* lesson's
	// q1.. draw must not be adopted once the pool changed; the old
	// bare-id restore rule (mutation fixture) would adopt it.
	const science = BIG_IDEAS_LESSONS.find(
		(l) => l.trackId === "science" && l.quiz.some((q) => q.id === "q1"),
	)!;
	const computing = BIG_IDEAS_LESSONS.find(
		(l) =>
			l.trackId === "internet-computing" &&
			l.quiz.some((q) => q.id === "q1"),
	)!;
	const legacy: StoredQuizRun = {
		day: TODAY,
		itemIds: science.quiz.slice(0, 4).map((q) => q.id),
		position: 1,
		picks: [2, null, null, null],
		score: 0,
		recorded: false,
	};
	const computingDraw = computing.quiz
		.slice(0, 4)
		.map((item) => ({ lesson: computing, item }));
	// Old rule: bare sequence equality => restore (wrong questions).
	const oldRuleRestores =
		legacy.itemIds!.length === computingDraw.length &&
		legacy.itemIds!.every((id, i) => id === computingDraw[i].item.id);
	expect(oldRuleRestores).toBe(true);
	const migrated = resolveQuizRun({
		scope: "daily",
		lesson: undefined,
		draw: computingDraw,
		saved: legacy,
		today: TODAY,
		registry: BIG_IDEAS_LESSONS,
	});
	// Reused bare ids prove nothing about origin: even an exact
	// sequence match against a different lesson's draw must be
	// rejected, picks not inherited (Codex re-audit Dec 31, 2026
	// reproduced misgrading through this fallback).
	const changedLegacy = resolveQuizRun({
		scope: "daily",
		lesson: undefined,
		draw: [...computingDraw].reverse(),
		saved: legacy,
		today: TODAY,
		registry: BIG_IDEAS_LESSONS,
	});
	expect(changedLegacy.restored).toBe(false);
	expect(changedLegacy.picks.every((p) => p === null)).toBe(true);
	expect(migrated.restored).toBe(false);
	expect(migrated.picks.every((p) => p === null)).toBe(true);
	expect(migrated.position).toBe(0);

	// A v2 snapshot naming the science q1 resolves to science,
	// never to the computing q1.
	const v2 = resolveQuizRun({
		scope: "daily",
		lesson: undefined,
		draw: computingDraw,
		saved: {
			day: TODAY,
			itemKeys: [questionKey(science.id, "q1")],
			position: 0,
			picks: [1],
			score: 0,
			recorded: false,
		},
		today: TODAY,
		registry: BIG_IDEAS_LESSONS,
	});
	expect(v2.items[0].lesson.id).toBe(science.id);
});

async function seedDone(page: Page, lessonIds: string[]): Promise<void> {
	await page.goto("/etch");
	await page.evaluate((ids) => {
		window.localStorage.setItem(
			"study:local-progress:big-ideas",
			JSON.stringify({
				topics: ids.map((id) => ({
					topic_id: id,
					status: "done",
					confidence: 0,
					bookmark: 0,
					note: "",
					updated_at: new Date().toISOString(),
				})),
				cards: [],
				quizAttempts: [],
				practiceSessions: [],
				settings: {},
				activity: [],
				submissions: [],
				rubricAttempts: [],
			}),
		);
	}, lessonIds);
}

test("R1: browser changed-pool trial preserves daily questions, position and result", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await seedDone(page, ["asset-classes"]);
	await page.goto("/quiz");
	await expect(page.getByText("Question 1 of")).toBeVisible();
	await page.locator(".etch-option:not([disabled])").first().click();
	await expect(page.locator(".etch-explanation")).toBeVisible();
	await page.getByRole("button", { name: /Next question|See result/ }).click();
	await expect(page.getByText("Question 2 of")).toBeVisible();
	const q2Key = await page.locator("[data-quiz-id]").getAttribute("data-quiz-id");
	expect(q2Key).toContain(":");
	const snapshotBefore = await page.evaluate(() =>
		window.localStorage.getItem("etch:quiz-run:v1:daily"),
	);
	expect(JSON.parse(snapshotBefore!).itemKeys).toHaveLength(4);

	// Complete another lesson (changes the eligible pool), return.
	const efficient = BIG_IDEAS_LESSONS.find((l) => l.id === "efficient-markets")!;
	await page.goto(`${lessonPath(efficient)}?card=${efficient.cards.length}`);
	await page.getByRole("button", { name: "Finish →" }).click();
	await expect(page.getByText("Lesson complete", { exact: true })).toBeVisible();
	await page.goto("/quiz");
	await expect(page.getByText("Question 2 of")).toBeVisible();
	expect(
		await page.locator("[data-quiz-id]").getAttribute("data-quiz-id"),
	).toBe(q2Key);
	const snapshotAfter = await page.evaluate(() =>
		window.localStorage.getItem("etch:quiz-run:v1:daily"),
	);
	expect(JSON.parse(snapshotAfter!).itemKeys).toEqual(
		JSON.parse(snapshotBefore!).itemKeys,
	);
	expect(JSON.parse(snapshotAfter!).picks[0]).toBe(0);

	// Finish the quiz; completing yet another lesson must not
	// replace the completed same-day result.
	for (let q = 0; q < 8; q++) {
		if (await page.getByText("Daily quiz complete").isVisible()) break;
		const options = page.locator(".etch-option:not([disabled])");
		if ((await options.count()) === 0) break;
		await options.first().click();
		await page.getByRole("button", { name: /Next question|See result/ }).click();
	}
	await expect(page.getByText("Daily quiz complete")).toBeVisible();
	const scoreText = await page.locator(".etch-card h2").first().textContent();
	const compounding = BIG_IDEAS_LESSONS.find((l) => l.id === "compounding")!;
	await page.goto(`${lessonPath(compounding)}?card=${compounding.cards.length}`);
	await page.getByRole("button", { name: "Finish →" }).click();
	await expect(page.getByText("Lesson complete", { exact: true })).toBeVisible();
	await page.goto("/quiz");
	await expect(page.getByText("Daily quiz complete")).toBeVisible();
	expect(await page.locator(".etch-card h2").first().textContent()).toBe(
		scoreText,
	);
});

test("R2: every lesson quiz title/canonical names its lesson; daily keeps its own", async ({
	request,
}) => {
	for (const host of ETCH_HOSTS) {
		for (const lesson of BIG_IDEAS_LESSONS) {
			const res = await request.get(`${ORIGIN}/quiz?lesson=${lesson.id}`, {
				headers: { host },
			});
			expect(res.status(), `${host} ${lesson.id}`).toBe(200);
			const html = await res.text();
			const escapedTitle = lesson.title
				.replace(/&/g, "&amp;")
				.replace(/'/g, "&#x27;");
			expect(html, `${host} ${lesson.id} title`).toContain(
				`<title>${escapedTitle} quiz · Etch</title>`,
			);
			expect(html, `${host} ${lesson.id} canonical`).toContain(
				`rel="canonical" href="https://${host}/quiz?lesson=${lesson.id}"`,
			);
		}
		const daily = await (
			await request.get(`${ORIGIN}/quiz`, { headers: { host } })
		).text();
		expect(daily, `${host} daily title`).toContain(
			"<title>Daily quiz · Etch</title>",
		);
		expect(daily, `${host} daily canonical`).toContain(
			`rel="canonical" href="https://${host}/quiz"`,
		);
	}
});

async function startActionBottom(page: Page): Promise<number> {
	return page.evaluate(() => {
		const links = [...document.querySelectorAll("a.etch-button")].filter(
			(a) =>
				/^(Start lesson|Resume lesson|Review lesson)$/.test(
					a.textContent?.trim() ?? "",
				),
		);
		if (links.length === 0) return Number.POSITIVE_INFINITY;
		return Math.min(...links.map((a) => a.getBoundingClientRect().bottom));
	});
}

test("R3: home explicit start action above the fold, phone and desktop", async ({
	page,
}) => {
	for (const viewport of [
		{ width: 390, height: 844 },
		{ width: 1280, height: 800 },
	]) {
		await page.setViewportSize(viewport);
		await page.goto("/etch");
		await expect(page.locator(".etch-header")).toBeVisible();
		const bottom = await startActionBottom(page);
		expect(
			bottom,
			`${viewport.width}x${viewport.height} start bottom ${bottom}`,
		).toBeLessThanOrEqual(viewport.height);
		// Lesson quiz button beside it is above the fold too.
		const quizBottom = await page.evaluate(() => {
			const links = [...document.querySelectorAll("a.etch-button")].filter(
				(a) => a.textContent?.trim() === "Lesson quiz",
			);
			return Math.min(
				...links.map((a) => a.getBoundingClientRect().bottom),
			);
		});
		expect(quizBottom).toBeLessThanOrEqual(viewport.height);
		// Mutation: a tall spacer before the start section (the old
		// locked-quiz-first layout's effect) must fail the checker.
		await page.evaluate(() => {
			const spacer = document.createElement("div");
			spacer.style.height = "700px";
			const main = document.querySelector("main.etch-page")!;
			main.insertBefore(spacer, main.children[1]);
		});
		expect(await startActionBottom(page)).toBeGreaterThan(viewport.height);
	}
});

/** Next/Finish fully inside the viewport at scroll 0 + min label px. */
async function cardGeometryFailures(
	page: Page,
	viewportHeight: number,
	minLabelPx: number,
): Promise<string[]> {
	return page.evaluate(
		({ viewportHeight, minLabelPx }) => {
			const failures: string[] = [];
			window.scrollTo(0, 0);
			const controls = document.querySelector(".etch-controls");
			const next = [...(controls?.querySelectorAll("button") ?? [])].find(
				(b) => /Next|Finish/.test(b.textContent ?? ""),
			);
			if (!next) {
				failures.push("no Next/Finish button");
			} else {
				const rect = next.getBoundingClientRect();
				if (rect.top < -1 || rect.bottom > viewportHeight + 1) {
					failures.push(
						`Next rect ${rect.top.toFixed(0)}..${rect.bottom.toFixed(0)} outside viewport height ${viewportHeight}`,
					);
				}
			}
			for (const svg of document.querySelectorAll("svg.bi-diagram")) {
				const viewBox = (svg as SVGSVGElement).viewBox.baseVal;
				const scale = svg.getBoundingClientRect().width / viewBox.width;
				for (const text of svg.querySelectorAll("text")) {
					const rendered =
						parseFloat(getComputedStyle(text).fontSize) * scale;
					if (rendered < minLabelPx) {
						failures.push(
							`diagram label "${text.textContent}" rendered ${rendered.toFixed(1)}px < ${minLabelPx}px`,
						);
					}
				}
			}
			return failures;
		},
		{ viewportHeight, minLabelPx },
	);
}

for (const track of BIG_IDEAS_TRACKS) {
	test(`R4/R7: 100% of ${track.id} cards Next visible + label size, phone and desktop`, async ({
		page,
	}) => {
		const cards = track.lessons.reduce((n, l) => n + l.cards.length, 0);
		test.setTimeout(Math.max(180_000, cards * 6_000));
		for (const viewport of [
			{ width: 390, height: 844 },
			{ width: 1280, height: 800 },
		]) {
			await page.setViewportSize(viewport);
			for (const lesson of track.lessons) {
				for (let card = 1; card <= lesson.cards.length; card++) {
					await page.goto(`${lessonPath(lesson)}?card=${card}`);
					await expect(page.locator(".etch-player")).toBeVisible();
					const failures = await cardGeometryFailures(
						page,
						viewport.height,
						12,
					);
					expect(
						failures,
						`${viewport.width}x${viewport.height} ${lessonPath(lesson)} card ${card}`,
					).toEqual([]);
				}
			}
		}
	});
}

test("R4/R7 mutation: unsticky controls and shrunk labels fail the geometry checker", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	// relativity card 6 was entirely below the fold pre-fix.
	await page.goto("/science/relativity?card=6");
	await expect(page.locator(".etch-player")).toBeVisible();
	expect(await cardGeometryFailures(page, 844, 12)).toEqual([]);
	await page.evaluate(() => {
		const controls = document.querySelector(
			".etch-controls",
		) as HTMLElement;
		controls.style.position = "static";
	});
	const unsticky = await cardGeometryFailures(page, 844, 12);
	expect(unsticky.some((f) => f.includes("Next rect"))).toBe(true);
	// Shrunk diagram label mutation.
	await page.goto("/science/relativity?card=6");
	await expect(page.locator(".etch-player")).toBeVisible();
	await page.evaluate(() => {
		const text = document.querySelector(
			"svg.bi-diagram text",
		) as SVGTextElement;
		text.style.fontSize = "9px";
	});
	const shrunk = await cardGeometryFailures(page, 844, 12);
	expect(shrunk.some((f) => f.includes("rendered"))).toBe(true);
	// Sticky controls must not permanently cover the citation:
	// scrolled to the bottom, citation sits above the controls.
	await page.goto("/science/relativity?card=6");
	await expect(page.locator(".etch-player")).toBeVisible();
	await page.evaluate(() =>
		window.scrollTo(0, document.documentElement.scrollHeight),
	);
	await page.waitForTimeout(100);
	const overlap = await page.evaluate(() => {
		const citation = document
			.querySelector(".etch-citation")!
			.getBoundingClientRect();
		const controls = document
			.querySelector(".etch-controls")!
			.getBoundingClientRect();
		return citation.bottom - controls.top;
	});
	expect(overlap).toBeLessThanOrEqual(1);
});

function headingSkipFailures(html: string): string[] {
	const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) =>
		Number(m[1]),
	);
	const failures: string[] = [];
	for (let i = 1; i < levels.length; i++) {
		if (levels[i] > levels[i - 1] + 1) {
			failures.push(`h${levels[i - 1]} -> h${levels[i]}`);
		}
	}
	return failures;
}

function skipLinkFailures(html: string): string[] {
	const failures: string[] = [];
	const skipIndex = html.indexOf('class="skip-link"');
	if (skipIndex === -1) return ["no skip link"];
	const navIndex = html.indexOf("<nav");
	if (navIndex !== -1 && skipIndex > navIndex) {
		failures.push("skip link after header nav");
	}
	if (!html.includes('href="#main-content"')) {
		failures.push("skip link does not target #main-content");
	}
	if (!html.includes('id="main-content"')) {
		failures.push("no #main-content target");
	}
	if ((html.match(/href="#main-content"/g) ?? []).length !== 1) {
		failures.push("skip link count != 1");
	}
	if ((html.match(/id="main-content"/g) ?? []).length !== 1) {
		failures.push("main-content id count != 1");
	}
	return failures;
}

test("R5: skip link first + heading order across the Etch route inventory", async ({
	request,
}) => {
	const host = ETCH_HOSTS[0];
	const routes = [
		"/",
		"/quiz",
		"/privacy",
		"/sign-in",
		"/sign-up",
		"/forgot-password",
		"/verify-email",
		"/account",
		...BIG_IDEAS_TRACKS.map((t) => `/${t.id}`),
		...BIG_IDEAS_LESSONS.map((l) => lessonPath(l)),
		...BIG_IDEAS_LESSONS.map((l) => `/quiz?lesson=${l.id}`),
	];
	for (const route of routes) {
		const res = await request.get(`${ORIGIN}${route}`, {
			headers: { host },
		});
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(skipLinkFailures(html), `${route} skip`).toEqual([]);
		expect(headingSkipFailures(html), `${route} headings`).toEqual([]);
	}
	// Mutations: skip link inside main after nav, and H1->H3.
	expect(
		skipLinkFailures(
			'<nav></nav><main id="main-content"><a class="skip-link" href="#main-content">Skip</a></main>',
		).length,
	).toBeGreaterThan(0);
	expect(skipLinkFailures("<main id=\"main-content\"></main>").length).toBeGreaterThan(0);
	expect(headingSkipFailures("<h1>A</h1><h3>B</h3>").length).toBeGreaterThan(0);
	expect(headingSkipFailures("<h1>A</h1><h2>B</h2><h3>C</h3>")).toEqual([]);
});

test("R6/R10: save/sync + streak + analytics copy matches behavior", async ({
	page,
	request,
}) => {
	const host = ETCH_HOSTS[0];
	const home = await (
		await request.get(`${ORIGIN}/`, { headers: { host } })
	).text();
	expect(home).toContain("Progress saves in this browser as you go");
	expect(home).toContain("sign in only to");
	expect(home).not.toContain("sign in only\n          to save and sync");
	const signIn = await (
		await request.get(`${ORIGIN}/sign-in`, { headers: { host } })
	).text();
	expect(signIn).toContain("already saves in this browser signed out");
	expect(signIn).toContain("sync it across devices and hosts");
	expect(signIn).not.toContain("Sign in to save and sync your Etch progress");
	const privacy = await (
		await request.get(`${ORIGIN}/privacy`, { headers: { host } })
	).text();
	expect(privacy).toContain("save in this browser signed out");
	expect(privacy).toContain("only needed to sync");
	// Analytics: qualified disclosure tied to verified state (no
	// beacon marker in live HTML Dec 30, 2026; NEL headers and
	// possible challenge scripts disclosed, no blanket denial).
	expect(privacy).toContain("if enabled for the zone, its Web Analytics beacon");
	expect(privacy).toContain("Cloudflare may add its Web Analytics beacon");
	expect(privacy).toContain("network-error-reporting headers");
	expect(privacy).not.toContain(
		"injects its Web Analytics beacon into\n            pages at the edge;",
	);
	expect(privacy).not.toContain("third-party analytics");

	// Streak definition is shown with the streak; opening a lesson
	// alone creates no streak (logic gate also in big-ideas-ui F12).
	await page.setViewportSize({ width: 390, height: 844 });
	await seedDone(page, ["compounding"]);
	await page.goto("/etch");
	await expect(page.getByText(/1-day streak — counts days/)).toBeVisible();
	await expect(page.getByText(/merely opening a lesson does not count/)).toBeVisible();
});

test("R7: accessible labels include displayed numbers; flagged jargon glossed", () => {
	const numericTokens = (text: string) =>
		(text.match(/-?\d[\d,]*\.?\d*/g) ?? []).map((t) =>
			t.replace(/,/g, "").replace(/\.$/, ""),
		);
	let checked = 0;
	for (const lesson of BIG_IDEAS_LESSONS) {
		for (const card of lesson.cards) {
			const spec = card.visual;
			const displayed: string[] = [];
			if (spec.kind === "timeline") {
				// Axis ticks are displayed numbers too (re-audit3).
				displayed.push("0", String(spec.xMax / 2), String(spec.xMax));
				for (const row of spec.rows) {
					displayed.push(row.outcome);
					for (const span of row.spans) displayed.push(span.label);
				}
			} else if (spec.kind === "bars") {
				for (const bar of spec.bars)
					displayed.push(formatValue(bar.value, spec.valueFormat));
			} else if (spec.kind === "stack") {
				for (const bar of spec.bars)
					displayed.push(
						formatValue(
							bar.segments.reduce((s, x) => s + x.value, 0),
							spec.valueFormat,
						),
					);
			} else if (spec.kind === "curve") {
				for (const series of spec.series)
					displayed.push(
						formatValue(
							series.points[series.points.length - 1][1],
							spec.yFormat,
						),
					);
			}
			const label = diagramAccessibleLabel(spec);
			const labelTokens = new Set(numericTokens(label));
			for (const shown of displayed) {
				for (const token of numericTokens(shown)) {
					checked += 1;
					expect(
						labelTokens.has(token),
						`${lesson.id}/${card.id} displayed "${shown}" token ${token} missing from accessible label`,
					).toBe(true);
				}
			}
		}
	}
	expect(checked).toBeGreaterThan(0);
	// Mutation: authored label alone (pre-fix rendering) misses a
	// displayed value on a fabricated spec; the derived label has it.
	const fabricated = {
		kind: "timeline" as const,
		ariaLabel: "Timeline of city growth measured over a century.",
		xMax: 100,
		xLabel: "Years",
		rows: [
			{
				label: "Growth",
				spans: [{ from: 0, to: 100, tone: "amber" as const, label: "measured" }],
				outcome: "+60%",
			},
		],
	};
	expect(numericTokens(fabricated.ariaLabel)).not.toContain("60");
	expect(numericTokens(diagramAccessibleLabel(fabricated))).toContain("60");
	// Flagged examples fixed in content itself.
	const printing = BIG_IDEAS_LESSONS.find((l) => l.id === "printing-press")!;
	expect(printing.cards[0].visual.ariaLabel).toContain("+60%");
	const relativity = BIG_IDEAS_LESSONS.find((l) => l.id === "relativity")!;
	const mercury = relativity.cards.find((c) => c.id === "eclipse-mercury")!;
	expect(mercury.text).toContain("perihelion precession");
	expect(mercury.text).toMatch(/slow swivel of its orbit/);
});

test("R8: code-side robots identical on both Etch hosts (asymmetry is dashboard-managed)", async ({
	request,
}) => {
	const bodies: string[] = [];
	for (const host of ETCH_HOSTS) {
		const robots = await (
			await request.get(`${ORIGIN}/robots.txt`, { headers: { host } })
		).text();
		bodies.push(robots);
		expect(robots, host).toContain("Allow: /");
		expect(robots, host).not.toContain("Content-Signal");
		expect(robots, host).not.toContain("Sitemap:");
	}
	expect(bodies[0]).toBe(bodies[1]);
});

test("R11: one skip link + one main-content id; timeline ticks labelled; privacy spacing", async ({
	request,
	page,
}) => {
	// Client-rendered lesson/quiz mains carried duplicate ids the
	// SSR count missed (Codex re-audit4): check after hydration.
	for (const path of ["/etch", "/history/printing-press", "/quiz"]) {
		await page.goto(path);
		await page.waitForLoadState("networkidle").catch(() => {});
		const counts = await page.evaluate(() => ({
			links: document.querySelectorAll('a[href="#main-content"]').length,
			ids: document.querySelectorAll("#main-content").length,
		}));
		expect(counts, `rendered ${path}`).toEqual({ links: 1, ids: 1 });
	}
	for (const host of ETCH_HOSTS) {
		for (const path of ["/", "/privacy", "/sign-in", "/finance", "/history/printing-press"]) {
			const res = await request.get(`${ORIGIN}${path}`, { headers: { host } });
			expect(res.status(), `${host}${path}`).toBe(200);
			const html = await res.text();
			expect(
				(html.match(/href="#main-content"/g) ?? []).length,
				`${host}${path} skip links`,
			).toBe(1);
			expect(
				(html.match(/id="main-content"/g) ?? []).length,
				`${host}${path} main-content ids`,
			).toBe(1);
			expect(html, `${host}${path} anddoes`).not.toContain("anddoes");
		}
	}
	// Mutation fixture: the pre-fix duplicate markup fails the count.
	const dup = '<a href="#main-content">a</a><a href="#main-content">b</a><div id="main-content"></div><main id="main-content"></main>';
	expect((dup.match(/href="#main-content"/g) ?? []).length).not.toBe(1);
	expect((dup.match(/id="main-content"/g) ?? []).length).not.toBe(1);
});
