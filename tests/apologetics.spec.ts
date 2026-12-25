import { expect, test, type Page } from "@playwright/test";
import {
	APOLOGETICS_TRACKS,
	APOLOGETICS_UNITS,
} from "../src/lib/apologetics/content";
import {
	CLAIM_STATUSES,
	claimStatusCounts,
	claimStatusErrors,
} from "../src/lib/apologetics/claim-status";
import { SOURCE_BY_ID } from "../src/lib/study/sources";
import {
	rubricGateStatus,
	scoreRubric,
} from "../src/lib/study/rubric-logic";
import { RUBRICS_BY_SECTION } from "../src/lib/study/rubric-registry";
import {
	isAssessmentSection,
	isStudySection,
	NAV_ENTRIES,
	SECTION_REGISTRY,
} from "../src/lib/study/sections";

// Apologetics Phase 0 gate: content integrity (coverage map C01–C80
// resolves both ways, rubrics sum, popular sources never sole
// support), 100%-surface clipping/overflow checks at phone widths
// with a break-the-fix mutation, desktop column-edge check, and a
// signed-out real-use walk. Host 404 behavior is in hosts.spec.ts.

const UNIT = APOLOGETICS_UNITS.find(
	(u) => u.id === "resurrection-empty-tomb-appearances",
)!;
const UNIT_PATH = `/apologetics/${UNIT.id}`;

test("content integrity: tracks, coverage, rubrics, source kinds", () => {
	expect(APOLOGETICS_TRACKS.map((t) => t.id)).toEqual([
		"A",
		"B",
		"C",
		"D",
		"E",
		"F",
		"G",
		"H",
		"I",
		"J",
	]);
	// Assessment machinery only: never a Study section/nav/hub card.
	expect(isStudySection("apologetics")).toBe(false);
	expect(isAssessmentSection("apologetics")).toBe(true);
	expect(
		SECTION_REGISTRY.some((def) => (def.id as string) === "apologetics"),
	).toBe(false);
	expect(NAV_ENTRIES.some((e) => e.route.includes("apologetics"))).toBe(false);

	for (const unit of APOLOGETICS_UNITS) {
		expect(APOLOGETICS_TRACKS.some((t) => t.id === unit.trackId)).toBe(true);
		expect(unit.sections.map((s) => s.id)).toEqual([
			"objection",
			"biblical-case",
			"evidence",
			"honest-limits",
			"how-to-say-it",
		]);
		const ids = [
			...unit.cards.map((c) => c.id),
			...unit.quiz.map((q) => q.id),
			...unit.prompts.map((p) => p.id),
		];
		expect(new Set(ids).size, "unique item ids").toBe(ids.length);

		// Coverage claim ids are unique within the unit.
		expect(new Set(unit.coverage.map((r) => r.claimId)).size).toBe(
			unit.coverage.length,
		);
		expect(unit.coverage.length).toBeGreaterThan(0);
		const cardById = new Map(unit.cards.map((c) => [c.id, c]));
		const quizById = new Map(unit.quiz.map((q) => [q.id, q]));
		const promptById = new Map(unit.prompts.map((p) => [p.id, p]));
		const referenced = new Set<string>();
		for (const row of unit.coverage) {
			const assessing =
				row.cardIds.length + row.quizIds.length + row.promptIds.length;
			if (assessing === 0) {
				expect(row.notAssessedReason, row.claimId).toBeTruthy();
			}
			for (const [list, byId] of [
				[row.cardIds, cardById],
				[row.quizIds, quizById],
				[row.promptIds, promptById],
			] as const) {
				for (const id of list) {
					const item = byId.get(id);
					expect(item, `${row.claimId} -> ${id}`).toBeTruthy();
					expect(
						item?.claimIds,
						`${id} claimIds include ${row.claimId}`,
					).toContain(row.claimId);
					referenced.add(id);
				}
			}
		}
		// Every card/quiz/prompt is referenced by some coverage row,
		// and every claimId an item carries exists in the coverage map.
		expect([...referenced].sort()).toEqual([...ids].sort());
		const claimIds = new Set(unit.coverage.map((r) => r.claimId));
		for (const item of [...unit.cards, ...unit.quiz, ...unit.prompts]) {
			expect(item.claimIds.length, item.id).toBeGreaterThan(0);
			for (const claimId of item.claimIds) {
				expect(claimIds.has(claimId), `${item.id} ${claimId}`).toBe(true);
			}
		}
		// Reading bullets teach only checklist claims.
		for (const section of unit.sections) {
			for (const bullet of section.bullets) {
				expect(bullet.claimIds.length).toBeGreaterThan(0);
				for (const claimId of bullet.claimIds) {
					expect(claimIds.has(claimId), claimId).toBe(true);
				}
			}
		}

		// Quiz sanity.
		for (const q of unit.quiz) {
			expect(q.correct).toBeGreaterThanOrEqual(0);
			expect(q.correct).toBeLessThan(q.options.length);
			expect(new Set(q.options).size).toBe(q.options.length);
		}

		// One rubric per prompt; criteria sum to total; tone judged;
		// model answer covers every answer section.
		expect(unit.rubrics.map((r) => r.promptId).sort()).toEqual(
			unit.prompts.map((p) => p.id).sort(),
		);
		for (const prompt of unit.prompts) {
			const rubric = unit.rubrics.find((r) => r.promptId === prompt.id);
			expect(rubric, prompt.id).toBeTruthy();
			if (!rubric) continue;
			expect(
				rubric.criteria.reduce((n, c) => n + c.points, 0),
				prompt.id,
			).toBe(rubric.totalPoints);
			expect(
				rubric.criteria
					.filter((c) => c.section === "tone")
					.reduce((n, c) => n + c.points, 0),
				`${prompt.id} tone points`,
			).toBeGreaterThan(0);
			for (const section of prompt.answerSections ?? []) {
				expect(
					rubric.modelAnswer[section.id],
					`${prompt.id} model ${section.id}`,
				).toBeTruthy();
			}
		}

		// Popular sources are never sole support for any item.
		const cited = [
			...unit.sections.flatMap((s) => s.bullets),
			...unit.cards,
			...unit.quiz,
			...unit.prompts,
		];
		for (const item of cited) {
			const refs = item.sourceRefs ?? [];
			const kinds = refs.map((r) => SOURCE_BY_ID.get(r.sourceId)?.kind);
			if (kinds.includes("popular-book")) {
				expect(
					kinds.some((k) => k !== "popular-book"),
					"popular never sole support",
				).toBe(true);
			}
		}
	}
});

test("tone gate: unmet gate fails regardless of points; Study rubrics ungated", () => {
	for (const unit of APOLOGETICS_UNITS) {
		for (const rubric of unit.rubrics) {
			const gates = rubric.criteria.filter((c) => c.gate);
			expect(gates.length, rubric.promptId).toBe(1);
			expect(gates[0].section).toBe("tone");
			// Everything except the gate: high points, still FAILED.
			const withoutGate = rubric.criteria
				.filter((c) => !c.gate)
				.map((c) => c.id);
			expect(scoreRubric(rubric, withoutGate).score).toBeGreaterThanOrEqual(85);
			expect(rubricGateStatus(rubric, withoutGate).failed).toBe(true);
			// Gate met: normal pass.
			const all = rubric.criteria.map((c) => c.id);
			expect(rubricGateStatus(rubric, all).failed).toBe(false);
			// Known-bad mutation: stripping the gate flag must change
			// the verdict — proves the flag, not points, drives failure.
			const mutated = {
				...rubric,
				criteria: rubric.criteria.map((c) => ({ ...c, gate: undefined })),
			};
			expect(rubricGateStatus(mutated, withoutGate).failed).toBe(false);
		}
	}
	// Study rubrics carry no gate: unchecked criteria never gate-fail.
	const studyRubric = RUBRICS_BY_SECTION["system-design"][0];
	expect(studyRubric.criteria.some((c) => c.gate)).toBe(false);
	expect(rubricGateStatus(studyRubric, []).failed).toBe(false);
});

test("tone gate in UI: FAILED shown until gate criterion checked", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${UNIT_PATH}/practice/${UNIT.prompts[0].id}`);
	await page
		.getByRole("button", { name: "Reveal rubric to self-judge" })
		.click();
	await expect(page.getByText("GATE — must pass")).toBeVisible();
	const boxes = page.locator(".study-rubric-criterion input[type=checkbox]");
	const count = await boxes.count();
	expect(count).toBeGreaterThan(1);
	// Check everything except the gate (tone) criterion.
	const gateIndex = UNIT.rubrics[0].criteria.findIndex((c) => c.gate);
	expect(gateIndex).toBeGreaterThanOrEqual(0);
	for (let i = 0; i < count; i++) {
		if (i !== gateIndex) await boxes.nth(i).check();
	}
	await expect(
		page.getByText(/FAILED — gate criterion unmet/),
	).toBeVisible();
	await boxes.nth(gateIndex).check();
	await expect(page.getByText(/gate passed/)).toBeVisible();
	await expect(page.getByText(/FAILED — gate/)).toHaveCount(0);
});

/**
 * Clipping/overflow failures on the current apologetics surface:
 * document horizontal overflow, main column escaping the viewport,
 * and any text block wider than its own box.
 */
async function clippingFailures(page: Page): Promise<string[]> {
	return page.evaluate(() => {
		const failures: string[] = [];
		const docOverflow =
			document.documentElement.scrollWidth - window.innerWidth;
		if (docOverflow > 1) failures.push(`document overflow ${docOverflow}px`);
		const main = document.querySelector("main.apologetics-page");
		if (!main) return ["no apologetics main"];
		const mainRect = main.getBoundingClientRect();
		if (mainRect.left < -1 || mainRect.right > window.innerWidth + 1) {
			failures.push("main column extends past viewport");
		}
		for (const el of main.querySelectorAll(
			"h1, h2, h3, h4, p, li, button, a, textarea, label",
		)) {
			const node = el as HTMLElement;
			if (node.scrollWidth > node.clientWidth + 1) {
				failures.push(
					`text block overflow: <${node.tagName.toLowerCase()}> "${(node.textContent ?? "").slice(0, 40)}"`,
				);
			}
		}
		return failures;
	});
}

test("100% of surfaces pass the clipping gate at 390px and 360px", async ({
	page,
}) => {
	// Every card and quiz item at phone width is legitimately long.
	test.setTimeout(600_000);
	const surfaces = [
		"/apologetics",
		UNIT_PATH,
		`${UNIT_PATH}/cards`,
		`${UNIT_PATH}/quiz`,
		`${UNIT_PATH}/practice`,
		`${UNIT_PATH}/practice/${UNIT.prompts[0].id}`,
	];
	for (const width of [390, 360]) {
		await page.setViewportSize({ width, height: 844 });
		for (const path of surfaces) {
			await page.goto(path);
			await expect(page.locator("main.apologetics-page")).toBeVisible();
			const failures = await clippingFailures(page);
			expect(failures, `width ${width} ${path}`).toEqual([]);
		}
	}
	// Every generated unit page at 390px (scales with tracks).
	await page.setViewportSize({ width: 390, height: 844 });
	for (const unit of APOLOGETICS_UNITS) {
		await page.goto(`/apologetics/${unit.id}`);
		await expect(page.locator("main.apologetics-page")).toBeVisible();
		expect(
			await clippingFailures(page),
			`unit page ${unit.id}`,
		).toEqual([]);
	}
	// Every flashcard, revealed, at 390px.
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${UNIT_PATH}/cards`);
	for (let i = 0; i < UNIT.cards.length; i++) {
		await expect(page.locator(`[data-card-id="${UNIT.cards[i].id}"]`)).toBeVisible();
		await page.getByRole("button", { name: "Reveal answer" }).click();
		expect(await clippingFailures(page), `card ${UNIT.cards[i].id}`).toEqual(
			[],
		);
		await page.getByRole("button", { name: "Good" }).click();
	}
	await expect(page.getByText("Deck complete")).toBeVisible();
	expect(await clippingFailures(page), "cards end screen").toEqual([]);
	// Every quiz question, answered, at 390px.
	await page.goto(`${UNIT_PATH}/quiz`);
	for (let i = 0; i < UNIT.quiz.length; i++) {
		await expect(page.locator(`[data-quiz-id="${UNIT.quiz[i].id}"]`)).toBeVisible();
		await page.locator(".apologetics-option:not([disabled])").first().click();
		await expect(page.locator(".apologetics-explanation")).toBeVisible();
		expect(await clippingFailures(page), `quiz ${UNIT.quiz[i].id}`).toEqual(
			[],
		);
		await page
			.getByRole("button", { name: /Next question|See result/ })
			.click();
	}
	await expect(page.getByText("Quiz complete")).toBeVisible();
	expect(await clippingFailures(page), "quiz end screen").toEqual([]);
});

test("clipping gate fails on known-bad mutations (break-the-fix)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(UNIT_PATH);
	await expect(page.locator("main.apologetics-page")).toBeVisible();
	// Wait for progress state to load so its re-render cannot wipe
	// the DOM mutations below.
	await expect(
		page.getByRole("button", { name: /Mark unit complete|Mark in progress/ }),
	).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);

	// Mutation 1: unbroken over-long word with nowrap in a bullet.
	// Poll with re-application: a late progress-state re-render can
	// wipe a one-shot DOM mutation before the gate reads it.
	await expect
		.poll(async () => {
			await page.evaluate(() => {
				const text = document.querySelector(
					".apologetics-bullets li p",
				) as HTMLElement | null;
				if (text) {
					text.textContent = "x".repeat(240);
					text.style.whiteSpace = "nowrap";
					text.style.overflowWrap = "normal";
					text.style.wordBreak = "normal";
				}
			});
			return (await clippingFailures(page)).length;
		})
		.toBeGreaterThan(0);

	// Mutation 2: widened card escaping the column (fresh page).
	await page.goto(UNIT_PATH);
	await expect(page.locator("main.apologetics-page")).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Mark unit complete|Mark in progress/ }),
	).toBeVisible();
	await expect
		.poll(async () => {
			await page.evaluate(() => {
				const card = document.querySelector(
					".apologetics-card",
				) as HTMLElement | null;
				// maxWidth too: .apologetics-page > * caps children at
				// 100%, so width alone cannot escape the column.
				if (card) {
					card.style.width = "200vw";
					card.style.maxWidth = "none";
				}
			});
			return (await clippingFailures(page)).length;
		})
		.toBeGreaterThan(0);
});

test("desktop: apologetics column children share one left edge", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	for (const path of ["/apologetics", UNIT_PATH, `${UNIT_PATH}/quiz`]) {
		await page.goto(path);
		await expect(page.locator("main.apologetics-page")).toBeVisible();
		const edges = await page.evaluate(() => {
			const main = document.querySelector("main.apologetics-page");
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
		expect(edges.length, `${path} direct children`).toBeGreaterThan(2);
		const lefts = edges.map((edge) => edge.left);
		expect(
			Math.max(...lefts) - Math.min(...lefts),
			`${path} left edges ${JSON.stringify(edges)}`,
		).toBeLessThanOrEqual(2);
		expect(Math.min(...lefts), `${path} column offset`).toBeGreaterThan(50);
	}
});

test("claim status: every bullet labeled, gate fails on known-bad", async ({
	page,
}) => {
	// Real data passes; distribution is derived, all four labels used.
	expect(claimStatusErrors(APOLOGETICS_UNITS)).toEqual([]);
	const counts = claimStatusCounts(UNIT);
	const bullets = UNIT.sections.reduce((n, s) => n + s.bullets.length, 0);
	expect(
		CLAIM_STATUSES.reduce((n, s) => n + counts[s], 0),
	).toBe(bullets);
	for (const status of CLAIM_STATUSES) {
		expect(counts[status], status).toBeGreaterThan(0);
	}
	// Known-bad mutations: unlabeled and invalid-status bullets fail.
	const unlabeled = [
		{
			id: "mutant",
			sections: [{ id: "evidence", bullets: [{ claimIds: ["C99"] }] }],
		},
	];
	expect(claimStatusErrors(unlabeled)).toHaveLength(1);
	const invalid = [
		{
			id: "mutant",
			sections: [
				{
					id: "evidence",
					bullets: [{ claimIds: ["C99"], status: "proven" }],
				},
			],
		},
	];
	expect(claimStatusErrors(invalid)).toHaveLength(1);

	// UI: legend explains all four; every bullet shows its badge,
	// per-label badge counts in the reading match the data.
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(UNIT_PATH);
	await expect(page.locator(".apologetics-legend")).toBeVisible();
	const connectionCounts = Object.fromEntries(
		CLAIM_STATUSES.map((status) => [
			status,
			(UNIT.connections ?? []).filter((c) => c.status === status).length,
		]),
	) as Record<(typeof CLAIM_STATUSES)[number], number>;
	for (const status of CLAIM_STATUSES) {
		await expect(
			page.locator(`.apologetics-legend .apologetics-badge-${status}`),
		).toHaveText(status);
		await expect(
			page.locator(
				`.apologetics-bullets .apologetics-badge-${status}`,
			),
		).toHaveCount(counts[status] + connectionCounts[status]);
	}
	await expect(page.locator(".apologetics-bullets .apologetics-badge")).toHaveCount(
		bullets + (UNIT.connections ?? []).length,
	);
});

test("signed-out walk: home, unit, cards, quiz, practice, back", async ({
	page,
}) => {
	test.setTimeout(180_000);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/apologetics");
	await expect(
		page.getByRole("heading", { name: "Apologetics", exact: true }),
	).toBeVisible();
	await expect(page.getByText("Curriculum tracks")).toBeVisible();

	// Home -> unit reading.
	await page.locator(`a[href="/apologetics/${UNIT.id}"]`).first().click();
	await expect(page).toHaveURL(new RegExp(`${UNIT.id}$`));
	await expect(page.getByText("The question, steelmanned")).toBeVisible();
	await expect(page.getByText("Honest limits")).toBeVisible();
	await expect(page.getByText("Go deeper")).toBeVisible();

	// Mark complete persists in browser-local progress.
	await page.getByRole("button", { name: "Mark unit complete" }).click();
	await expect(
		page.getByRole("button", { name: "Mark in progress" }),
	).toBeVisible();

	// Unit -> cards: reveal and grade the first card.
	await page
		.locator(".apologetics-header")
		.getByRole("link", { name: "Flashcards" })
		.click();
	await expect(page.getByText("Card 1 of")).toBeVisible();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	await page.getByRole("button", { name: "Good" }).click();
	await expect(page.getByText("Card 2 of")).toBeVisible();

	// Back navigation returns to the unit.
	await page.goBack();
	await expect(page.getByText("The question, steelmanned")).toBeVisible();

	// Unit -> quiz: answer through to a result.
	await page
		.locator(".apologetics-header")
		.getByRole("link", { name: "Quiz", exact: true })
		.click();
	await expect(page.getByText("Question 1 of")).toBeVisible();
	for (let i = 0; i < UNIT.quiz.length; i++) {
		await page.locator(".apologetics-option:not([disabled])").first().click();
		await expect(page.locator(".apologetics-explanation")).toBeVisible();
		await page
			.getByRole("button", { name: /Next question|See result/ })
			.click();
	}
	await expect(page.getByText("Quiz complete")).toBeVisible();

	// Attempt + completion persisted in browser-local progress.
	const local = await page.evaluate(() => {
		const raw = window.localStorage.getItem(
			"study:local-progress:apologetics",
		);
		return raw ? JSON.parse(raw) : null;
	});
	expect(local).toBeTruthy();
	expect(local.quizAttempts.length).toBe(1);
	expect(local.quizAttempts[0].scope).toBe(UNIT.id);
	expect(
		local.topics.some(
			(t: { topic_id: string; status: string }) =>
				t.topic_id === UNIT.id && t.status === "done",
		),
	).toBe(true);
	expect(local.cards.length).toBeGreaterThan(0);

	// Quiz -> practice list -> prompt page renders rubric stages.
	await page.getByRole("link", { name: "Practice prompts" }).click();
	await expect(
		page.getByText(/judged on accuracy and gentleness/),
	).toBeVisible();
	await page
		.getByRole("link", { name: /Extraordinary claims/ })
		.first()
		.click();
	await expect(page.locator("textarea").first()).toBeVisible();
	await page
		.locator("textarea")
		.first()
		.fill("You are right to ask for strong evidence.");
	await expect(page.locator("textarea").first()).toHaveValue(
		"You are right to ask for strong evidence.",
	);

	// Back to practice list, then unit, then home.
	await page.getByRole("link", { name: "← All prompts" }).click();
	await expect(
		page.getByText(/judged on accuracy and gentleness/),
	).toBeVisible();
	await page.goto("/apologetics");
	await expect(page.getByText("completed").first()).toBeVisible();
});
