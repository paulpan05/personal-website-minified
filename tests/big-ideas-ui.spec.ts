import { expect, test, type Page } from "@playwright/test";
import { COMPOUNDING_LESSON } from "./etch-content";
import { lessonPath } from "../src/lib/big-ideas/tracks";
import {
	BIG_IDEAS_FULL_LESSONS as BIG_IDEAS_LESSONS,
	BIG_IDEAS_FULL_TRACKS as BIG_IDEAS_TRACKS,
} from "./etch-content";

// Etch Phase 0 browser gate: 100% of lesson cards (never a sample)
// checked for clipping/overflow at phone widths, plus a known-bad
// DOM mutation the same checker must fail on (break-the-fix), and a
// signed-out real-use walk: home -> lesson -> resume -> daily quiz.
// Localhost serves every app, so Etch routes render here; host
// 404 behavior is covered in hosts.spec.ts.

const LESSON_PATH = "/finance/compounding";

/**
 * Measure clipping/overflow on the current card. Returns a list of
 * failures: document horizontal overflow, any SVG element whose
 * rendered bounding box escapes its viewBox, and any card text
 * block wider than the card.
 */
async function clippingFailures(page: Page): Promise<string[]> {
	return page.evaluate(() => {
		const failures: string[] = [];
		const docOverflow =
			document.documentElement.scrollWidth - window.innerWidth;
		if (docOverflow > 1) failures.push(`document overflow ${docOverflow}px`);
		for (const svg of document.querySelectorAll("svg.bi-diagram")) {
			const viewBox = (svg as SVGSVGElement).viewBox.baseVal;
			for (const el of svg.querySelectorAll("text, rect, path, circle, line")) {
				const box = (el as SVGGraphicsElement).getBBox();
				const tol = 1.5;
				if (
					box.x < viewBox.x - tol ||
					box.y < viewBox.y - tol ||
					box.x + box.width > viewBox.x + viewBox.width + tol ||
					box.y + box.height > viewBox.y + viewBox.height + tol
				) {
					failures.push(
						`svg ${el.tagName} "${el.textContent ?? ""}" bbox ` +
							`${box.x.toFixed(1)},${box.y.toFixed(1)} ${box.width.toFixed(1)}x${box.height.toFixed(1)} ` +
							`escapes viewBox ${viewBox.width}x${viewBox.height}`,
					);
				}
			}
		}
		// Label-vs-box: argument premise/conclusion text and timeline
		// span labels must sit inside their own rect with padding.
		// The viewBox check above cannot see this — a label can
		// overflow its box while staying inside the SVG (Dec 28
		// live tap-through: "Each side trusts wrong key" crossed
		// both box borders at 540px and the gate passed).
		for (const svg of document.querySelectorAll("svg.bi-diagram")) {
			const pairs: Array<[Element, Element, number]> = [];
			for (const text of svg.querySelectorAll(".bi-arg-text")) {
				// Premise text shares a <g> with its rect; conclusion
				// text directly follows its rect in the SVG root.
				const prev = text.previousElementSibling;
				const rect =
					prev?.tagName === "rect"
						? prev
						: text.parentElement?.querySelector("rect.bi-arg-box");
				if (rect) pairs.push([text, rect, 4]);
			}
			for (const text of svg.querySelectorAll(".bi-span-label")) {
				if (!text.textContent?.trim()) continue;
				const rect = text.previousElementSibling;
				if (rect) pairs.push([text, rect, 2]);
			}
			for (const [text, rect, pad] of pairs) {
				const t = (text as SVGGraphicsElement).getBBox();
				const r = (rect as SVGGraphicsElement).getBBox();
				if (
					t.x < r.x + pad ||
					t.y < r.y + 1 ||
					t.x + t.width > r.x + r.width - pad ||
					t.y + t.height > r.y + r.height - 1
				) {
					failures.push(
						`label "${text.textContent ?? ""}" bbox ` +
							`${t.x.toFixed(1)},${t.y.toFixed(1)} ${t.width.toFixed(1)}x${t.height.toFixed(1)} ` +
							`overflows its box ${r.x.toFixed(1)},${r.y.toFixed(1)} ` +
							`${r.width.toFixed(1)}x${r.height.toFixed(1)} (pad ${pad})`,
					);
				}
			}
		}
		const card = document.querySelector(".etch-player");
		if (card) {
			const cardRect = card.getBoundingClientRect();
			if (cardRect.left < -1 || cardRect.right > window.innerWidth + 1) {
				failures.push("card extends past viewport");
			}
			for (const el of card.querySelectorAll("h1, p, li")) {
				if ((el as HTMLElement).scrollWidth > (el as HTMLElement).clientWidth + 1) {
					failures.push(
						`text block overflow: "${(el.textContent ?? "").slice(0, 40)}"`,
					);
				}
			}
		}
		return failures;
	});
}

// Every card of every lesson in every track (registry-derived,
// never a sample), plus each lesson's end screen. Split per
// track x width so Playwright parallelizes and each timeout
// scales with that track's derived card count.
for (const track of BIG_IDEAS_TRACKS) {
	for (const width of [390, 360]) {
		test(`100% of ${track.id} cards pass clipping gate at ${width}px`, async ({ page }) => {
			const cards = track.lessons.reduce((n, l) => n + l.cards.length + 1, 0);
			test.setTimeout(Math.max(120_000, cards * 4_000));
			await page.setViewportSize({ width, height: 844 });
			for (const lesson of track.lessons) {
				for (let card = 1; card <= lesson.cards.length + 1; card++) {
					await page.goto(`${lessonPath(lesson)}?card=${card}`);
					await expect(page.locator(".etch-player")).toBeVisible();
					const failures = await clippingFailures(page);
					expect(
						failures,
						`width ${width} ${lessonPath(lesson)} card ${card}`,
					).toEqual([]);
				}
			}
		});
	}
}

test("home and track index list every registry lesson", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/etch");
	await expect(page.locator(".etch-header")).toBeVisible();
	for (const track of BIG_IDEAS_TRACKS) {
		await expect(
			page.getByRole("heading", { name: track.title }),
		).toBeVisible();
		// Track index route lists the same lessons.
		await page.goto(`/${track.id}`);
		await expect(
			page.getByRole("heading", { name: track.title, exact: true }),
		).toBeVisible();
		for (const lesson of track.lessons) {
			await expect(
				page.locator(`a[href="${lessonPath(lesson)}"]`).first(),
			).toBeVisible();
		}
		await page.goto("/etch");
	}
	for (const lesson of BIG_IDEAS_LESSONS) {
		await expect(
			page.locator(`a[href="${lessonPath(lesson)}"]`).first(),
		).toBeVisible();
	}
});

test("clipping gate fails on known-bad mutations (break-the-fix)", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${LESSON_PATH}?card=4`);
	await expect(page.locator(".etch-player")).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);

	// Mutation 1: an over-long SVG bar label must be caught.
	await page.evaluate(() => {
		const label = document.querySelector("svg.bi-diagram .bi-bar-label");
		if (label) label.textContent = "An extremely long bar label that must clip";
	});
	expect((await clippingFailures(page)).length).toBeGreaterThan(0);

	// Mutation 2: an unbroken over-long word in card text must be caught
	// (fresh page so mutation 1 does not mask it).
	await page.goto(`${LESSON_PATH}?card=4`);
	await expect(page.locator(".etch-player")).toBeVisible();
	await page.evaluate(() => {
		const text = document.querySelector(".etch-card-text") as HTMLElement | null;
		if (text) {
			text.textContent = "x".repeat(240);
			text.style.whiteSpace = "nowrap";
		}
	});
	expect((await clippingFailures(page)).length).toBeGreaterThan(0);

	// Mutation 3: an over-long argument-map premise label must be
	// caught on a card that uses the argument primitive.
	const argLesson = BIG_IDEAS_LESSONS.find((l) =>
		l.cards.some((c) => c.visual.kind === "argument"),
	)!;
	const argCard =
		argLesson.cards.findIndex((c) => c.visual.kind === "argument") + 1;
	await page.goto(`${lessonPath(argLesson)}?card=${argCard}`);
	await expect(page.locator(".etch-player")).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);
	await page.evaluate(() => {
		const label = document.querySelector("svg.bi-diagram .bi-arg-text");
		if (label) {
			label.textContent =
				"An extremely long premise label that must overflow its box";
		}
	});
	expect((await clippingFailures(page)).length).toBeGreaterThan(0);

	// Mutation 4: label-vs-box only — shrink a premise box so its
	// (unchanged) label overflows the box while staying well
	// inside the viewBox. The old viewBox-only gate passed this
	// exact defect class live; the label-vs-box check must fail
	// with its own message.
	await page.goto(`${lessonPath(argLesson)}?card=${argCard}`);
	await expect(page.locator(".etch-player")).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);
	await page.evaluate(() => {
		const rect = document.querySelector(
			"svg.bi-diagram rect.bi-arg-box",
		) as SVGRectElement | null;
		if (rect) {
			const cx = rect.x.baseVal.value + rect.width.baseVal.value / 2;
			rect.setAttribute("width", "40");
			rect.setAttribute("x", String(cx - 20));
		}
	});
	const boxFailures = await clippingFailures(page);
	expect(
		boxFailures.some((f) => f.includes("overflows its box")),
		`label-vs-box mutation failures: ${JSON.stringify(boxFailures)}`,
	).toBe(true);
});

test("floating Top button never covers lesson card text", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 500 });
	await page.goto(`${LESSON_PATH}?card=1`);
	await expect(page.locator(".etch-player")).toBeVisible();
	await page.evaluate(() => window.scrollTo(0, 900));
	await page.waitForTimeout(150);
	await expect(page.locator(".back-to-top")).toHaveCount(0);
});

/**
 * Left edges of every visible direct child of the Etch page column.
 * At desktop widths all of them must share one edge: the column is
 * centered as a container, so no child's own margin shorthand can
 * pull it flush to the viewport edge (the Dec 24 quiz bug, where
 * .etch-card-title / .etch-sources margin shorthands overrode the
 * old `.etch-page > *` margin-inline centering). Invisible at phone
 * widths, where the 40rem column is wider than the viewport.
 */
async function directChildLeftEdges(
	page: Page,
): Promise<Array<{ label: string; left: number }>> {
	return page.evaluate(() => {
		const main = document.querySelector("main.etch-page");
		if (!main) return [];
		return [...main.children]
			.map((el) => {
				const rect = el.getBoundingClientRect();
				return {
					label: `${el.tagName.toLowerCase()}.${el.className}`,
					left: rect.left,
					width: rect.width,
					height: rect.height,
				};
			})
			.filter((edge) => edge.width > 0 && edge.height > 0)
			.map(({ label, left }) => ({ label, left }));
	});
}

test("desktop: Etch column children share one left edge", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	const surfaces: Array<{ path: string; ready: string }> = [
		// Quiz empty state: the exact surface from the owner screenshot
		// (h1 + lesson list flush left, body centered).
		{ path: "/quiz", ready: "text=Today’s questions" },
		{ path: "/etch", ready: ".etch-header" },
		{ path: `${LESSON_PATH}?card=1`, ready: ".etch-player" },
	];
	for (const { path, ready } of surfaces) {
		await page.goto(path);
		await expect(page.locator(ready)).toBeVisible();
		const edges = await directChildLeftEdges(page);
		expect(edges.length, `${path} direct children`).toBeGreaterThan(2);
		const lefts = edges.map((edge) => edge.left);
		const spread = Math.max(...lefts) - Math.min(...lefts);
		expect(
			spread,
			`${path} left edges ${JSON.stringify(edges)}`,
		).toBeLessThanOrEqual(2);
		// And the shared edge is the centered column, not the viewport
		// edge: (1280 - 40rem) / 2 = 320px at the default root size.
		expect(Math.min(...lefts), `${path} column offset`).toBeGreaterThan(200);
	}
});

test("signed-out walk: home, lesson, resume, daily quiz", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	// Fresh signed-out state: home daily-quiz entry is labeled
	// locked (completed-only draw), with no start button.
	await page.goto("/etch");
	await expect(
		page.getByRole("heading", { name: "Daily quiz — locked" }),
	).toBeVisible();
	await expect(
		page.getByText("Finish a lesson to unlock today’s questions"),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: /today’s quiz/ }),
	).toHaveCount(0);
	await page.goto(LESSON_PATH);
	await expect(page.locator(".etch-player")).toBeVisible();
	await expect(page.getByText("Card 1 of")).toBeVisible();

	// Advance three cards, then leave and resume. Wait for each
	// card so a click landing before hydration cannot be lost
	// silently under parallel load.
	for (let i = 0; i < 3; i++) {
		await page.getByRole("button", { name: "Next →" }).click();
		await expect(page.getByText(`Card ${i + 2} of`)).toBeVisible();
	}
	await page.goto(LESSON_PATH);
	await expect(page.getByText("Card 4 of")).toBeVisible();

	// Back button returns to the previous card (URL-backed position).
	await page.getByRole("button", { name: "← Back" }).click();
	await expect(page.getByText("Card 3 of")).toBeVisible();

	// Finish the lesson: end screen with go-deeper sources.
	await page.goto(`${LESSON_PATH}?card=${COMPOUNDING_LESSON.cards.length}`);
	await page.getByRole("button", { name: "Finish →" }).click();
	await expect(page.getByText("Lesson complete")).toBeVisible();
	await expect(page.getByText("Go deeper")).toBeVisible();

	// Daily quiz unlocks after completion; answer through to a result.
	await page.getByRole("link", { name: "Take today’s quiz" }).click();
	await expect(page.getByText("Question 1 of")).toBeVisible();
	for (let q = 0; q < 10; q++) {
		const options = page.locator(".etch-option:not([disabled])");
		if ((await options.count()) === 0) break;
		await options.first().click();
		await expect(page.locator(".etch-explanation")).toBeVisible();
		await page
			.getByRole("button", { name: /Next question|See result/ })
			.click();
		if (await page.getByText("Daily quiz complete").isVisible()) break;
	}
	await expect(page.getByText("Daily quiz complete")).toBeVisible();

	// Attempt persisted in browser-local progress (signed out).
	const attempts = await page.evaluate(() => {
		const raw = window.localStorage.getItem("study:local-progress:big-ideas");
		return raw ? (JSON.parse(raw).quizAttempts ?? []) : [];
	});
	expect(attempts.length).toBe(1);
	expect(attempts[0].scope).toBe("daily");

	// Home now shows the unlocked daily-quiz entry (no locked label).
	await page.goto("/etch");
	await expect(
		page.getByRole("heading", { name: "Daily quiz", exact: true }),
	).toBeVisible();
	await expect(page.getByText("Daily quiz — locked")).toHaveCount(0);
	await expect(
		page.getByRole("link", { name: "Retake today’s quiz" }),
	).toBeVisible();
});

/* ---- Dec 30 external-audit UX/state fixes (F1/F3/F4/F8/F8b/F11/F12) ---- */

async function seedEtchState(
	page: Page,
	state: Record<string, unknown>,
): Promise<void> {
	await page.goto("/etch");
	await page.evaluate((seed) => {
		window.localStorage.setItem(
			"study:local-progress:big-ideas",
			JSON.stringify({
				topics: [],
				cards: [],
				quizAttempts: [],
				practiceSessions: [],
				settings: {},
				activity: [],
				submissions: [],
				rubricAttempts: [],
				...seed,
			}),
		);
	}, state);
}

function doneTopic(lessonId: string, day = new Date().toISOString()) {
	return {
		topic_id: lessonId,
		status: "done",
		confidence: 0,
		bookmark: 0,
		note: "",
		updated_at: day,
	};
}

async function answerQuizToResult(page: Page): Promise<void> {
	for (let q = 0; q < 12; q++) {
		if (await page.getByText(/quiz complete/).isVisible()) return;
		const options = page.locator(".etch-option:not([disabled])");
		if ((await options.count()) === 0) break;
		await options.first().click();
		await expect(page.locator(".etch-explanation")).toBeVisible();
		await page
			.getByRole("button", { name: /Next question|See result/ })
			.click();
	}
	await expect(page.getByText(/quiz complete/)).toBeVisible();
}

async function storedAttempts(page: Page) {
	return page.evaluate(() => {
		const raw = window.localStorage.getItem("study:local-progress:big-ideas");
		return raw ? (JSON.parse(raw).quizAttempts ?? []) : [];
	});
}

test("F3: Back/Forward restores every card including the no-param entry", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(LESSON_PATH);
	await expect(page.getByText("Card 1 of")).toBeVisible();
	await page.getByRole("button", { name: "Next →" }).click();
	await expect(page.getByText("Card 2 of")).toBeVisible();
	await page.getByRole("button", { name: "Next →" }).click();
	await expect(page.getByText("Card 3 of")).toBeVisible();
	await page.goBack();
	await expect(page.getByText("Card 2 of")).toBeVisible();
	// The initial history entry has no ?card= — it is card 1, not
	// "stay where you are" (the audit defect).
	await page.goBack();
	await expect(page.getByText("Card 1 of")).toBeVisible();
	await page.goForward();
	await expect(page.getByText("Card 2 of")).toBeVisible();
	await page.goForward();
	await expect(page.getByText("Card 3 of")).toBeVisible();
});

test("F8: invalid and end deep links never complete a lesson", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	const len = COMPOUNDING_LESSON.cards.length;
	await page.goto(`${LESSON_PATH}?card=999`);
	await expect(page.getByText("Card 1 of")).toBeVisible();
	await page.goto(`${LESSON_PATH}?card=abc`);
	await expect(page.getByText("Card 1 of")).toBeVisible();
	// End screen by URL alone: shown, but not marked complete.
	await page.goto(`${LESSON_PATH}?card=${len + 1}`);
	await expect(page.locator('[data-card-id="end"]')).toBeVisible();
	await expect(page.getByText("not marked complete")).toBeVisible();
	await expect(
		page.getByRole("link", { name: "Quiz this lesson" }),
	).toBeVisible();
	const statusAfterDeepLinks = await page.evaluate(() => {
		const raw = window.localStorage.getItem("study:local-progress:big-ideas");
		const topics = raw ? (JSON.parse(raw).topics ?? []) : [];
		return topics.find((t: { topic_id: string }) => t.topic_id === "compounding")
			?.status;
	});
	expect(statusAfterDeepLinks).not.toBe("done");
	// In-app Finish from the last card does complete it.
	await page.goto(`${LESSON_PATH}?card=${len}`);
	await page.getByRole("button", { name: "Finish →" }).click();
	await expect(page.getByText("Lesson complete", { exact: true })).toBeVisible();
	await expect
		.poll(async () =>
			page.evaluate(() => {
				const raw = window.localStorage.getItem(
					"study:local-progress:big-ideas",
				);
				const topics = raw ? (JSON.parse(raw).topics ?? []) : [];
				return topics.find(
					(t: { topic_id: string }) => t.topic_id === "compounding",
				)?.status;
			}),
		)
		.toBe("done");
});

test("F4: Review lesson opens card 1, not the capped resume card", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await seedEtchState(page, {
		topics: [doneTopic("compounding")],
		settings: {
			"big-ideas.resume.compounding": String(
				COMPOUNDING_LESSON.cards.length - 1,
			),
		},
	});
	await page.goto("/etch");
	const review = page.getByRole("link", { name: "Review lesson" }).first();
	await expect(review).toHaveAttribute("href", `${LESSON_PATH}?card=1`);
	await review.click();
	await expect(page.getByText("Card 1 of")).toBeVisible();
	// Plain URL for a completed lesson also restarts at card 1.
	await page.goto(LESSON_PATH);
	await expect(page.getByText("Card 1 of")).toBeVisible();
});

test("F1: daily quiz survives refresh mid-run and at the result; retake re-records once", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await seedEtchState(page, { topics: [doneTopic("compounding")] });
	await page.goto("/quiz");
	await expect(page.getByText("Question 1 of")).toBeVisible();
	await page.locator(".etch-option:not([disabled])").first().click();
	await expect(page.locator(".etch-explanation")).toBeVisible();
	await page.getByRole("button", { name: /Next question|See result/ }).click();
	await expect(page.getByText("Question 2 of")).toBeVisible();
	// Mid-quiz refresh resumes at question 2 (was: back to Q1).
	await page.reload();
	await expect(page.getByText("Question 2 of")).toBeVisible();
	await answerQuizToResult(page);
	await expect(page.getByText("Daily quiz complete")).toBeVisible();
	await expect
		.poll(async () => (await storedAttempts(page)).length)
		.toBe(1);
	// Refreshing the result restores it and does not re-record.
	await page.reload();
	await expect(page.getByText("Daily quiz complete")).toBeVisible();
	expect((await storedAttempts(page)).length).toBe(1);
	// Explicit retake resets; completing it records a second attempt.
	await page.getByRole("button", { name: "Retake quiz" }).click();
	await expect(page.getByText("Question 1 of")).toBeVisible();
	await answerQuizToResult(page);
	await expect
		.poll(async () => (await storedAttempts(page)).length)
		.toBe(2);
	const attempts = await storedAttempts(page);
	expect(attempts.every((a: { scope: string }) => a.scope === "daily")).toBe(true);
});

test("F8b: per-lesson quiz plays that lesson's items and records its scope", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`/quiz?lesson=${COMPOUNDING_LESSON.id}`);
	await expect(
		page.getByText(`Question 1 of ${COMPOUNDING_LESSON.quiz.length}`),
	).toBeVisible();
	await page.locator(".etch-option:not([disabled])").first().click();
	await page.getByRole("button", { name: /Next question|See result/ }).click();
	await expect(page.getByText("Question 2 of")).toBeVisible();
	await page.reload();
	await expect(page.getByText("Question 2 of")).toBeVisible();
	await answerQuizToResult(page);
	await expect(page.getByText("Lesson quiz complete")).toBeVisible();
	await expect
		.poll(async () => (await storedAttempts(page)).length)
		.toBe(1);
	const attempts = await storedAttempts(page);
	expect(attempts.length).toBe(1);
	expect(attempts[0].scope).toBe(`lesson:${COMPOUNDING_LESSON.id}`);
	expect(attempts[0].total).toBe(COMPOUNDING_LESSON.quiz.length);
	// Unknown lesson id is an honest dead end, not the daily quiz.
	await page.goto("/quiz?lesson=no-such-lesson");
	await expect(page.getByText("No lesson matches that link.")).toBeVisible();
});

test("F12: streak counts completions/quizzes, not merely opening cards", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	const today = new Date().toISOString().slice(0, 10);
	await seedEtchState(page, {
		topics: [
			{ ...doneTopic("compounding"), status: "in-progress" },
		],
		activity: [{ day: today, count: 3 }],
	});
	await page.goto("/etch");
	await expect(page.locator(".etch-header")).toBeVisible();
	await expect(page.getByText(/-day streak/)).toHaveCount(0);
	await seedEtchState(page, { topics: [doneTopic("compounding")] });
	await page.goto("/etch");
	await expect(page.getByText(/1-day streak — counts days/)).toBeVisible();
});

test("F11: skip link, 44px Etch links, diagram label size and end-label separation", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	for (const path of ["/etch", `${LESSON_PATH}?card=1`, "/quiz"]) {
		await page.goto(path);
		await expect(page.locator("a.etch-skip")).toHaveCount(1);
		await expect(page.locator("main#main-content")).toHaveCount(1);
		// Skip link is the first focusable element, before the nav
		// (re-audit: it previously sat inside main after the header).
		const skipBeforeNav = await page.evaluate(() => {
			const skip = document.querySelector("a.etch-skip")!;
			const nav = document.querySelector("nav")!;
			return Boolean(
				skip.compareDocumentPosition(nav) &
					Node.DOCUMENT_POSITION_FOLLOWING,
			);
		});
		expect(skipBeforeNav, path).toBe(true);
	}
	await page.goto(`${LESSON_PATH}?card=1`);
	const backBox = await page.locator("a.etch-back").boundingBox();
	expect(backBox?.height ?? 0).toBeGreaterThanOrEqual(44);

	// The audit's colliding end labels ($57,435 / $56,628).
	const lesson = BIG_IDEAS_LESSONS.find((l) =>
		l.cards.some((c) => c.id === "tracking-difference"),
	)!;
	const cardIndex =
		lesson.cards.findIndex((c) => c.id === "tracking-difference") + 1;
	await page.goto(`${lessonPath(lesson)}?card=${cardIndex}`);
	await expect(page.locator(".etch-player")).toBeVisible();
	const labelCheck = await page.evaluate(() => {
		const labels = [...document.querySelectorAll("svg.bi-diagram .bi-end-label")];
		const boxes = labels.map((el) => {
			const r = (el as SVGGraphicsElement).getBBox();
			return { text: el.textContent ?? "", x: r.x, y: r.y, w: r.width, h: r.height };
		});
		const svg = document.querySelector("svg.bi-diagram") as SVGSVGElement;
		const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
		const axis = document.querySelector("svg.bi-diagram .bi-axis");
		const axisPx = axis
			? parseFloat(getComputedStyle(axis).fontSize) * scale
			: 0;
		return { boxes, axisPx };
	});
	expect(labelCheck.boxes.length).toBeGreaterThanOrEqual(2);
	for (let i = 0; i < labelCheck.boxes.length; i++) {
		for (let j = i + 1; j < labelCheck.boxes.length; j++) {
			const a = labelCheck.boxes[i];
			const b = labelCheck.boxes[j];
			const overlap =
				a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
			expect(overlap, `end labels ${a.text} / ${b.text} overlap`).toBe(false);
		}
	}
	// Axis text was 9.7px rendered at 390px; diagram labels now
	// render >= 12px at 390px (re-audit dense-label finding).
	expect(labelCheck.axisPx).toBeGreaterThanOrEqual(12);
});
