import { expect, test, type Page } from "@playwright/test";
import {
	APOLOGETICS_CONTENT_PIN,
	APOLOGETICS_TRACKS,
} from "../src/lib/apologetics/content";
import {
	APOLOGETICS_GLOSSARY,
	APOLOGETICS_LECTURE_MANIFEST,
	APOLOGETICS_UNITS,
	BSB_LOCATORS,
	BSB_META,
	BSB_VERSES,
} from "./apologetics-content";
import { SOURCE_BY_ID } from "../src/lib/study/sources";
import {
	apologeticsCardPool,
	argumentMapEdges,
	argumentSectionAnchor,
	entryQuizCueErrors,
	modelAnswerErrors,
	filterObjections,
	objectionIndex,
	objectionSettings,
	quizCueErrors,
	labelAgreementErrors,
	repeatedLabelErrors,
	rubricGuidanceErrors,
} from "../src/lib/apologetics/platform";
import {
	entryReadabilityErrors,
	LABEL_WORDS,
	renderedTextErrors,
	studyReadabilityErrors,
	verdictDataErrors,
} from "../src/lib/apologetics/readability";
import { START_HERE } from "../src/lib/apologetics/platform";
import {
	chapterTimestampErrors,
	connectionStanceErrors,
	entryOverclaimErrors,
	glossarySenseErrors,
	objectionAcceptNoErrors,
	quizDoubleNegativeErrors,
	readyToSayRepetitionErrors,
} from "../src/lib/apologetics/audit-gates";
import { formatLectureTimestamp } from "../src/lib/apologetics/lecture";
import {
	buildCardQueue,
	dueCardCounts,
	gradeCardSm2,
	introducedTodayKey,
} from "../src/lib/study/polish-logic";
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
			"biblical-case",
			"evidence",
			"objection",
			"traditions",
			"honest-limits",
			"how-to-say-it",
		]);
		// Human-first rebuild: every unit lands plainly in its
		// entry layer ("Where this lands"); the retired AI
		// weight-stamped verdict bullets were removed from the
		// data entirely (owner cleanup Dec 28, 2026); the gate
		// below keeps verdict data from returning hidden.
		// Tradition-neutral — no "[Reformed distinctive]" labels.
		expect(unit.entry, unit.id).toBeTruthy();
		expect(unit.entry!.whereThisLands.length, unit.id).toBeGreaterThan(40);
		const unitText = JSON.stringify(unit);
		expect(unitText, unit.id).not.toContain("[Reformed distinctive]");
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
		"/apologetics/objections",
		"/apologetics/review",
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
	// Every quiz question, answered, at 390px. Shared QuizPanel
	// shuffles question order per attempt, so walk by position.
	await page.goto(`${UNIT_PATH}/quiz`);
	for (let i = 0; i < UNIT.quiz.length; i++) {
		await expect(page.getByText(`Question ${i + 1} of`)).toBeVisible();
		await page.locator(".sf-quiz-option:not([disabled])").first().click();
		await expect(page.locator(".sf-feedback")).toBeVisible();
		expect(await clippingFailures(page), `quiz question ${i + 1}`).toEqual(
			[],
		);
		await page
			.getByRole("button", { name: /Next question|Finish quiz/ })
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

test("no claim-status labels: no status data, no label words rendered, gate fails on known-bad", async ({
	page,
}) => {
	// Owner re-spec Dec 30, 2026: the claim-status label system is
	// removed entirely — no status field on any bullet/connection,
	// no badges or legend in the UI, and the readability gates ban
	// label words in reader text. Confidence is plain prose only.
	for (const unit of APOLOGETICS_UNITS) {
		for (const section of unit.sections) {
			for (const bullet of section.bullets) {
				expect("status" in bullet, `${unit.id}/${section.id}`).toBe(false);
			}
		}
		for (const connection of unit.connections ?? []) {
			expect("status" in connection, unit.id).toBe(false);
		}
	}
	expect(verdictDataErrors(APOLOGETICS_UNITS)).toEqual([]);
	// Known-bad mutations: a status field returning to the data and
	// label words in reader text both fail their gates.
	const withStatus = [
		{
			...UNIT,
			sections: UNIT.sections.map((s, i) =>
				i === 0
					? {
							...s,
							bullets: s.bullets.map((b, j) =>
								j === 0 ? { ...b, status: "settled" } : b,
							),
						}
					: s,
			),
		},
	];
	expect(verdictDataErrors(withStatus).length).toBeGreaterThan(0);
	for (const bad of [
		"This point is broadly agreed by everyone.",
		"That is the majority view here.",
		"The evidence is settled on this.",
		"Historians find this contested.",
		"Empty tomb \u00b7 disputed",
		"Method (framing)",
	]) {
		expect(
			LABEL_WORDS.some((pattern) => pattern.test(bad)),
			bad,
		).toBe(true);
	}
	// Ordinary prose uses of disputed/framing are not labels.
	for (const ok of [
		"Its risk is disputed interpretation of the text.",
		"That framing removes normal restraints.",
	]) {
		expect(
			LABEL_WORDS.some((pattern) => pattern.test(ok)),
			ok,
		).toBe(false);
	}
	// UI: no legend, no badges, no label words on the unit page.
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(UNIT_PATH);
	await expect(page.locator(".apologetics-legend")).toHaveCount(0);
	await expect(page.locator(".apologetics-badge")).toHaveCount(0);
	const bodyText = await page.evaluate(() => document.body.innerText);
	for (const label of [
		"broadly agreed",
		"majority view",
		"How sure are we?",
	]) {
		expect(bodyText.toLowerCase()).not.toContain(label.toLowerCase());
	}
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
	await expect(page.getByText("Browse by topic")).toBeVisible();

	// Home -> unit reading.
	await page.locator(`a[href="/apologetics/${UNIT.id}"]`).first().click();
	await expect(page).toHaveURL(new RegExp(`${UNIT.id}$`));
	await expect(
		page.getByRole("heading", { name: "The strongest objections" }),
	).toBeVisible();
	await expect(page.getByRole("heading", { name: "Honest limits" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "Go deeper" })).toBeVisible();

	// Mark complete persists in browser-local progress.
	await page.getByRole("button", { name: "Mark unit complete" }).click();
	await expect(
		page.getByRole("button", { name: "Mark in progress" }),
	).toBeVisible();

	// Unit -> cards: reveal and grade the first card.
	await page.getByRole("link", { name: "Flashcards" }).last().click();
	await expect(page.getByText("Card 1 of")).toBeVisible();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	await page.getByRole("button", { name: "Good" }).click();
	await expect(page.getByText("Card 2 of")).toBeVisible();

	// Back navigation returns to the unit.
	await page.goBack();
	await expect(
		page.getByRole("heading", { name: "The strongest objections" }),
	).toBeVisible();

	// Unit -> quiz: answer through to a result.
	await page.getByRole("link", { name: "Quiz", exact: true }).last().click();
	await expect(page.getByText("Question 1 of")).toBeVisible();
	for (let i = 0; i < UNIT.quiz.length; i++) {
		await page.locator(".sf-quiz-option:not([disabled])").first().click();
		await expect(page.locator(".sf-feedback")).toBeVisible();
		await page
			.getByRole("button", { name: /Next question|Finish quiz/ })
			.click();
	}
	await expect(page.getByText("Quiz complete")).toBeVisible();
	await expect(
		page.getByText(new RegExp(`Score: \\d+ of ${UNIT.quiz.length}`)),
	).toBeVisible();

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
	await page.getByRole("link", { name: "Practise saying it" }).click();
	await expect(
		page.getByRole("link", { name: UNIT.prompts[0].title }),
	).toBeVisible();
	await page
		.getByRole("link", { name: UNIT.prompts[0].title })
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
		page.getByRole("link", { name: UNIT.prompts[0].title }),
	).toBeVisible();
	await page.goto("/apologetics");
	await expect(page.getByText("completed").first()).toBeVisible();
});

test("objection finder index: derived, complete, mutation fails", () => {
	const index = objectionIndex(APOLOGETICS_UNITS);
	const sum = APOLOGETICS_UNITS.reduce(
		(n, u) => n + (u.objections?.length ?? 0),
		0,
	);
	expect(index.length).toBe(sum);
	expect(sum).toBeGreaterThan(0);
	// Every unit contributes exactly its own objections.
	for (const unit of APOLOGETICS_UNITS) {
		expect(
			index.filter((e) => e.unitId === unit.id).length,
			unit.id,
		).toBe(unit.objections?.length ?? 0);
		expect(unit.objections?.length ?? 0, `${unit.id} has objections`).toBeGreaterThan(0);
		expect(unit.connections?.length ?? 0, `${unit.id} has connections`).toBeGreaterThan(0);
	}
	// Known-bad mutation: dropping a unit must shrink the index —
	// proves the count is derived, not a hand-maintained list.
	expect(objectionIndex(APOLOGETICS_UNITS.slice(1)).length).toBeLessThan(sum);
	// Static finder/review segments never collide with a unit id.
	expect(APOLOGETICS_UNITS.some((u) => u.id === "objections")).toBe(false);
	expect(APOLOGETICS_UNITS.some((u) => u.id === "review")).toBe(false);
	// Every entry points at a real section of its unit, with anchor.
	for (const entry of index) {
		const unit = APOLOGETICS_UNITS.find((u) => u.id === entry.unitId)!;
		expect(unit.sections.some((sec) => sec.id === entry.sectionId)).toBe(true);
		expect(entry.href).toBe(
			`/apologetics/${entry.unitId}#${argumentSectionAnchor(entry.sectionId)}`,
		);
		expect(entry.says.length).toBeGreaterThan(0);
		expect(entry.response.length).toBeGreaterThan(0);
	}
	// Settings + filtering are derived from the index.
	const settings = objectionSettings(index);
	expect(settings).toEqual(
		[...new Set(index.map((e) => e.setting))].sort((a, b) =>
			a.localeCompare(b),
		),
	);
	// Setting filter is text matching (settings are descriptive
	// sentences, mostly unique): every term must appear.
	const settingWord = index[0].setting
		.replace(/[^a-zA-Z ]/g, "")
		.split(/\s+/)
		.sort((a, b) => b.length - a.length)[0];
	const bySetting = filterObjections(index, "", settingWord);
	expect(bySetting.length).toBeGreaterThan(0);
	expect(
		bySetting.every((e) =>
			e.setting.toLowerCase().includes(settingWord.toLowerCase()),
		),
	).toBe(true);
	expect(bySetting.length).toBe(
		index.filter((e) =>
			e.setting.toLowerCase().includes(settingWord.toLowerCase()),
		).length,
	);
	const word = index[0].says
		.replace(/[^a-zA-Z ]/g, "")
		.split(/\s+/)
		.sort((a, b) => b.length - a.length)[0];
	const hits = filterObjections(index, word.toUpperCase(), "");
	expect(hits.length).toBeGreaterThan(0);
	expect(hits.every((e) => e.says.toLowerCase().includes(word.toLowerCase()))).toBe(true);
	expect(filterObjections(index, "zzz-no-such-objection-zzz", "")).toEqual([]);
});

test("argument map edges: derived from connections, empty without", () => {
	for (const unit of APOLOGETICS_UNITS) {
		const edges = argumentMapEdges(unit);
		expect(edges.length, unit.id).toBe(unit.connections?.length ?? 0);
		edges.forEach((edge, i) => {
			const c = unit.connections![i];
			expect(edge).toEqual({
				from: c.from,
				to: c.to,
				relation: c.relation,
				alternative: c.alternative,
			});
		});
	}
	const bare = { ...UNIT, connections: undefined };
	expect(argumentMapEdges(bare)).toEqual([]);
});

test("repeated labels: no label+value duplication, gate fails on known-bad", () => {
	// Owner-caught Dec 26, 2026: "Alternative: Alternative: ..." —
	// the UI renders the label, so data values must not repeat it.
	expect(repeatedLabelErrors(APOLOGETICS_UNITS)).toEqual([]);
	const badAlternative = {
		...UNIT,
		connections: (UNIT.connections ?? []).map((c, i) =>
			i === 0 ? { ...c, alternative: `Alternative: ${c.alternative}` } : c,
		),
	};
	expect(repeatedLabelErrors([badAlternative]).length).toBeGreaterThan(0);
	const badQuestion = { ...UNIT, question: `Question: ${UNIT.question}` };
	expect(repeatedLabelErrors([badQuestion]).length).toBeGreaterThan(0);
	const badBullet = {
		...UNIT,
		sections: UNIT.sections.map((s, i) =>
			i === 0
				? {
						...s,
						bullets: s.bullets.map((b, j) =>
							j === 0
								? {
										...b,
										heading: "Verdict — which side is more likely right",
										text: `Verdict: ${b.text}`,
									}
								: b,
						),
					}
				: s,
		),
	};
	expect(repeatedLabelErrors([badBullet]).length).toBeGreaterThan(0);
	const badDup = { ...UNIT, question: "Is the the claim true?" };
	expect(repeatedLabelErrors([badDup]).length).toBeGreaterThan(0);
});

test("label/body agreement: titles, slugs, questions, reading match body", () => {
	// All-sites label audit (Jan 1 2027): reading lists carried
	// sources from other units (hell anthology + pluralism
	// defence on the doubt unit), the survey reading omitted
	// Sikh/Jain sources, and the science/faith title never
	// named its domain. Gate catches gross mismatch; semantic
	// fit is inventory-verified.
	expect(labelAgreementErrors(APOLOGETICS_UNITS)).toEqual([]);
	const logic = APOLOGETICS_UNITS.find((u) => u.id === "foundations-logic")!;
	const islam = APOLOGETICS_UNITS.find((u) => u.id === "islam-quran-jesus")!;
	const doubt = APOLOGETICS_UNITS.find(
		(u) => u.id === "doubt-deconstruction-friend",
	)!;
	// Swapped title from another unit must fail.
	expect(
		labelAgreementErrors([{ ...logic, title: islam.title }]).length,
	).toBeGreaterThan(0);
	// Off-topic reading entry (the actual pre-fix doubt entry
	// class) must fail.
	expect(
		labelAgreementErrors([
			{
				...doubt,
				sources: [
					...doubt.sources,
					{
						title: "Four Views on Hell",
						url: "https://example.com",
						kind: "trade-book",
						note: "An anthology on eternal punishment and annihilation.",
					},
				],
			},
		]).length,
	).toBeGreaterThan(0);
	// Survey reading covers all five named traditions.
	const survey = APOLOGETICS_UNITS.find(
		(u) => u.id === "survey-sikh-jain-bahai-daoist-confucian",
	)!;
	const surveyReading = survey.sources.map((s) => s.title).join(" ");
	for (const name of ["Sikh", "Jaina", "Bahá", "Daoism", "Confucius"])
		expect(surveyReading, name).toContain(name);
});

test("external audit gates: fixed classes stay fixed, known-bad fails", async () => {
	// Dec 29 2026 external no-context audit findings, each gated.
	expect(connectionStanceErrors(APOLOGETICS_UNITS)).toEqual([]);
	expect(quizDoubleNegativeErrors(APOLOGETICS_UNITS)).toEqual([]);
	expect(chapterTimestampErrors(APOLOGETICS_LECTURE_MANIFEST)).toEqual([]);
	expect(readyToSayRepetitionErrors(APOLOGETICS_UNITS)).toEqual([]);
	expect(entryOverclaimErrors(APOLOGETICS_UNITS)).toEqual([]);
	expect(glossarySenseErrors(APOLOGETICS_UNITS, APOLOGETICS_GLOSSARY)).toEqual([]);
	expect(objectionAcceptNoErrors(APOLOGETICS_UNITS)).toEqual([]);
	// No stance/challenged label anywhere.
	for (const u of APOLOGETICS_UNITS)
		for (const c of u.connections ?? []) expect("stance" in c).toBe(false);
	// Timestamp formatter never renders :60.
	expect(formatLectureTimestamp(59.6)).toBe("1:00");
	expect(formatLectureTimestamp(659.8)).toBe("11:00");
	expect(formatLectureTimestamp(0)).toBe("0:00");
	// Known-bad fixtures prove each gate can fail.
	const badConn = {
		...UNIT,
		connections: [
			{
				from: "Selection explains adaptation",
				to: "God does not exist",
				stance: "challenged",
				relation: "The move needs an added claim.",
				alternative: "Another account exists.",
				claimIds: [],
			},
		],
	};
	expect(connectionStanceErrors([badConn]).length).toBeGreaterThan(0);
	const badQuiz = {
		...UNIT,
		entry: {
			...UNIT.entry!,
			shouldNotClaim: ["Do not say everything happens for a reason."],
		},
		quiz: [
			{
				...UNIT.quiz[0],
				question: "Which of these should you avoid claiming?",
				options: ["A claim.", "Do not say everything happens for a reason."],
				correct: 1,
			},
		],
	};
	expect(quizDoubleNegativeErrors([badQuiz]).length).toBeGreaterThanOrEqual(2);
	expect(
		chapterTimestampErrors([
			{
				unitId: "fixture",
				durationSec: 60,
				bytes: 1,
				slides: 1,
				words: 1,
				sourceHash: "fixture",
				chapters: [{ title: "Past end", startSec: 61 }],
			},
		]).length,
	).toBeGreaterThan(0);
	const badRep = {
		...UNIT,
		entry: {
			...UNIT.entry!,
			sixtySeconds:
				"Worth discussing with the texts open, with the texts open between us.",
		},
	};
	expect(readyToSayRepetitionErrors([badRep]).length).toBeGreaterThan(0);
	const badOver = {
		...UNIT,
		entry: {
			...UNIT.entry!,
			sixtySeconds: "That floor rules out fraud and late legend.",
		},
	};
	expect(entryOverclaimErrors([badOver]).length).toBeGreaterThan(0);
	// Wrong-sense glossary display: technical definition must not
	// show where the word is ordinary English.
	const { glossaryTermsUsed, entryText } = await import(
		"../src/lib/apologetics/readability"
	);
	const ordinary = {
		...UNIT.entry!,
		shortAnswer:
			"The word comes from a Greek word for a defense speech, and misstating it harms witness.",
	};
	expect(
		glossaryTermsUsed(entryText(ordinary), "foundations-what-apologetics-is", APOLOGETICS_GLOSSARY),
	).not.toContain("defense");
	expect(
		glossaryTermsUsed(entryText(ordinary), "foundations-what-apologetics-is", APOLOGETICS_GLOSSARY),
	).not.toContain("witness");
	const badObjection = {
		...UNIT,
		objections: [
			{
				says: "Not at work.",
				setting: "workplace" as const,
				response:
					"If I raise it again after you decline, please tell me and I will stop.",
				sectionId: UNIT.sections[0].id,
			},
		],
	};
	expect(objectionAcceptNoErrors([badObjection]).length).toBeGreaterThan(0);
});


test("SRS: SM-2 progression preserved, cross-unit queue + daily cap", () => {
	const now = Date.parse("2026-12-25T12:00:00Z");
	// New card: Good -> 1d, rep 1, ease unchanged at quality 4.
	const g1 = gradeCardSm2(null, 4, now);
	expect(g1).toMatchObject({ repetitions: 1, intervalDays: 1, ease: 2.5 });
	// Second Good -> 6d; third -> interval x ease (never reset).
	const row = (g: typeof g1) => ({
		card_id: "c",
		ease: g.ease,
		interval_days: g.intervalDays,
		repetitions: g.repetitions,
		due_at: g.dueAt,
	});
	const g2 = gradeCardSm2(row(g1), 4, now);
	expect(g2).toMatchObject({ repetitions: 2, intervalDays: 6 });
	const g3 = gradeCardSm2(row(g2), 4, now);
	expect(g3.repetitions).toBe(3);
	expect(g3.intervalDays).toBeCloseTo(15);
	// Easy bonus + ease up; Hard (quality 3) still progresses, ease down.
	const easy = gradeCardSm2(row(g2), 5, now);
	expect(easy.intervalDays).toBeCloseTo(15 * 1.3);
	expect(easy.ease).toBeCloseTo(2.6);
	const hard = gradeCardSm2(row(g2), 3, now);
	expect(hard.repetitions).toBe(3);
	expect(hard.ease).toBeLessThan(2.5);
	// Again lapses: repetitions reset, ~15min re-due, ease drops, floored.
	const again = gradeCardSm2(row(g3), 0, now);
	expect(again.repetitions).toBe(0);
	expect(again.intervalDays).toBeCloseTo(0.01);
	expect(again.ease).toBeLessThan(g3.ease);
	expect(gradeCardSm2({ ...row(g3), ease: 1.3 }, 0, now).ease).toBe(1.3);
	expect(new Date(g1.dueAt).getTime()).toBe(now + 86_400_000);

	// Cross-unit pool + queue: due reviews uncapped, new capped by
	// allowance minus already-introduced-today.
	const pool = apologeticsCardPool(APOLOGETICS_UNITS);
	expect(pool.length).toBe(
		APOLOGETICS_UNITS.reduce((n, u) => n + u.cards.length, 0),
	);
	expect(new Set(pool.map((c) => c.unitId)).size).toBe(APOLOGETICS_UNITS.length);
	const rows = new Map([
		[pool[0].id, { card_id: pool[0].id, due_at: "2026-12-24T00:00:00Z" }],
		[pool[1].id, { card_id: pool[1].id, due_at: "2027-01-01T00:00:00Z" }],
	]);
	const q = buildCardQueue(pool, rows, now, 20, 15);
	expect(q.dueReviews).toBe(1);
	expect(q.newIncluded).toBe(5);
	expect(q.queue[0].id).toBe(pool[0].id);
	expect(q.queue).toHaveLength(6);
	// Cap fully consumed today: only the due review remains.
	expect(buildCardQueue(pool, rows, now, 20, 20).queue.map((c) => c.id)).toEqual([
		pool[0].id,
	]);
	expect(dueCardCounts(pool.length, [...rows.values()], now)).toEqual({
		dueReviews: 1,
		newCards: pool.length - 2,
		dueTotal: pool.length - 1,
	});
	expect(introducedTodayKey("apologetics", now)).toBe(
		"study:new-cards:apologetics:2026-12-25",
	);
});

test("objection finder UI: search, setting filter, section deep link", async ({
	page,
}) => {
	test.setTimeout(180_000);
	const index = objectionIndex(APOLOGETICS_UNITS);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/apologetics");
	await expect(
		page.getByRole("link", {
			name: `Find what they say (${index.length} objections)`,
		}),
	).toBeVisible();
	await expect(page.getByRole("link", { name: /Keep it fresh \(\d+ cards to review\)/ })).toBeVisible();
	await page.getByRole("link", { name: /Find what they say/ }).click();
	await expect(page).toHaveURL(/\/apologetics\/objections$/);
	await expect(page.locator(".apologetics-objection")).toHaveCount(index.length);

	// Search by a distinctive word from a real objection.
	const entry = index[0];
	const word = entry.says
		.replace(/[^a-zA-Z ]/g, "")
		.split(/\s+/)
		.sort((a, b) => b.length - a.length)[0];
	await page.getByLabel("Search what they say").fill(word);
	const expected = filterObjections(index, word, "").length;
	await expect(page.locator(".apologetics-objection")).toHaveCount(expected);
	await expect(page.getByText(`“${entry.says}”`)).toBeVisible();
	await expect(page.getByText(entry.response.slice(0, 60))).toBeVisible();

	// Setting text filter narrows to entries whose setting matches.
	await page.getByLabel("Search what they say").fill("");
	const settingWord = entry.setting
		.replace(/[^a-zA-Z ]/g, "")
		.split(/\s+/)
		.sort((a, b) => b.length - a.length)[0];
	await page.getByLabel("Filter by setting").fill(settingWord);
	await expect(page.locator(".apologetics-objection")).toHaveCount(
		filterObjections(index, "", settingWord).length,
	);

	// Deep link lands on the unit section anchor.
	await page.getByLabel("Filter by setting").fill("");
	await page.getByLabel("Search what they say").fill(word);
	await page
		.locator(`a[href="${entry.href}"]`)
		.first()
		.click();
	await expect(page).toHaveURL(
		new RegExp(`${entry.unitId}#${argumentSectionAnchor(entry.sectionId)}$`),
	);
	await expect(
		page.locator(`#${argumentSectionAnchor(entry.sectionId)}`),
	).toBeVisible();
});

test("argument map UI: diagram edges + text table alternative", async ({
	page,
}) => {
	const edges = argumentMapEdges(UNIT);
	expect(edges.length).toBeGreaterThan(0);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(UNIT_PATH);
	await expect(page.locator(".apologetics-map")).toBeVisible();
	await expect(page.locator(".apologetics-map-edge")).toHaveCount(edges.length);
	await expect(page.locator(".apologetics-map-node").first()).toHaveText(
		edges[0].from,
	);
	// Text alternative: table with one row per edge, all fields.
	await page
		.getByText("Text version of the argument map (table)")
		.click();
	const rows = page.locator(".apologetics-map-table tbody tr");
	await expect(rows).toHaveCount(edges.length);
	await expect(rows.first()).toContainText(edges[0].from);
	await expect(rows.first()).toContainText(edges[0].relation);
	await expect(rows.first()).toContainText(edges[0].to);
	await expect(rows.first()).toContainText(edges[0].alternative);
	expect(await clippingFailures(page)).toEqual([]);
});

test("review queue UI: signed-out due card, cap held, SM-2 grade saved", async ({
	page,
}) => {
	test.setTimeout(180_000);
	const pool = apologeticsCardPool(APOLOGETICS_UNITS);
	const dueCard = pool[0];
	// Seed local progress: one mature card due yesterday, daily cap
	// already consumed today, so the queue is exactly that card.
	await page.addInitScript(
		({ cardId }) => {
			const yesterday = new Date(Date.now() - 86_400_000).toISOString();
			window.localStorage.setItem(
				"study:local-progress:apologetics",
				JSON.stringify({
					topics: [],
					cards: [
						{
							card_id: cardId,
							ease: 2.5,
							interval_days: 6,
							repetitions: 2,
							due_at: yesterday,
						},
					],
					quizAttempts: [],
					practiceSessions: [],
					settings: { "apologetics.newCardsPerDay": "5" },
					activity: [],
					submissions: [],
					rubricAttempts: [],
				}),
			);
			const key = `study:new-cards:apologetics:${new Date()
				.toISOString()
				.slice(0, 10)}`;
			window.localStorage.setItem(key, "5");
		},
		{ cardId: dueCard.id },
	);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/apologetics/review");
	await expect(page.getByText(/1 to review · 0 new today/)).toBeVisible();
	await expect(page.locator(`[data-card-id="${dueCard.id}"]`)).toBeVisible();
	await page.getByRole("button", { name: "Reveal answer" }).click();
	// Hard/Good/Easy all present alongside Again.
	for (const name of ["Again", "Hard", "Good", "Easy"]) {
		await expect(page.getByRole("button", { name, exact: true })).toBeVisible();
	}
	await page.getByRole("button", { name: "Good", exact: true }).click();
	await expect(page.getByText("Deck complete")).toBeVisible();
	// Progression preserved: rep 2 -> 3, interval 6d -> 15d (6 x 2.5),
	// not reset to a fixed 1d.
	const local = await page.evaluate(() => {
		const raw = window.localStorage.getItem("study:local-progress:apologetics");
		return raw ? JSON.parse(raw) : null;
	});
	const row = local.cards.find(
		(c: { card_id: string }) => c.card_id === dueCard.id,
	);
	expect(row.repetitions).toBe(3);
	expect(row.interval_days).toBeCloseTo(15);
	expect(new Date(row.due_at).getTime()).toBeGreaterThan(Date.now());
});

test("BSB inline data: every cited locator resolves, samples verbatim", () => {
	// Collect every BSB locator the content cites, all item kinds.
	const cited = new Set<string>();
	for (const unit of APOLOGETICS_UNITS) {
		const items = [
			...unit.sections.flatMap((section) => section.bullets),
			...(unit.connections ?? []),
			...unit.cards,
			...unit.quiz,
			...unit.prompts,
		];
		for (const item of items) {
			for (const ref of item.sourceRefs ?? []) {
				if (ref.sourceId === "bsb") cited.add(ref.locator);
			}
		}
	}
	expect(cited.size).toBeGreaterThan(0);
	// Exact cover both ways: no cited locator without text (dead
	// expand), no generated locator the content no longer cites
	// (stale text shipped). Regenerate with `npm run bsb`.
	expect([...cited].sort()).toEqual(Object.keys(BSB_LOCATORS).sort());
	for (const locator of cited) {
		const refs = BSB_LOCATORS[locator];
		expect(refs.length, locator).toBeGreaterThan(0);
		for (const ref of refs) {
			expect(ref in BSB_VERSES, `${locator} -> ${ref}`).toBe(true);
			const text = BSB_VERSES[ref];
			// Null is the explicit omitted-in-BSB marker; anything
			// else must be real verbatim text, never empty.
			expect(text === null || text.trim().length > 0, ref).toBe(true);
		}
	}
	// Every generated verse is cited by some locator (deduped set).
	const used = new Set(Object.values(BSB_LOCATORS).flat());
	expect([...used].sort()).toEqual(Object.keys(BSB_VERSES).sort());
	// Exact wording samples against the source text.
	expect(BSB_VERSES["1 Peter 3:15"]).toBe(
		"But in your hearts sanctify Christ as Lord. Always be prepared to give a defense to everyone who asks you the reason for the hope that is in you. But respond with gentleness and respect,",
	);
	expect(BSB_VERSES["Romans 1:20"]).toBe(
		"For since the creation of the world God’s invisible qualities, His eternal power and divine nature, have been clearly seen, being understood from His workmanship, so that men are without excuse.",
	);
	// A verse the BSB omits stays an explicit null inside its
	// expansion, never substituted text.
	expect(BSB_LOCATORS["Matthew 23:13-15"]).toContain("Matthew 23:14");
	expect(BSB_VERSES["Matthew 23:14"]).toBeNull();
	// Provenance: public-domain dedication + terms + source hash.
	expect(BSB_META.attribution).toContain("dedicated to the public domain");
	expect(BSB_META.termsUrl).toBe("https://berean.bible/terms.htm");
	expect(BSB_META.sourceSha256).toMatch(/^[0-9a-f]{64}$/);
});

test("BSB citation expands inline: text, attribution, cap, clipping", async ({
	page,
}) => {
	// Short passage on the Resurrection unit: 1 Corinthians 15:3-8.
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(UNIT_PATH);
	// Hydration signal: progress state loaded and re-rendered.
	await expect(
		page.getByRole("button", { name: /Mark unit complete|Mark in progress/ }),
	).toBeVisible();
	const toggle = page
		.getByRole("button", {
			name: "Show Berean Standard Bible text for 1 Corinthians 15:3-8",
		})
		.first();
	await expect(toggle).toBeVisible();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await toggle.click();
	// The open toggle's accessible name flips Show -> Hide.
	await expect(
		page
			.getByRole("button", {
				name: "Hide Berean Standard Bible text for 1 Corinthians 15:3-8",
			})
			.first(),
	).toHaveAttribute("aria-expanded", "true");
	const panel = page.locator(".apologetics-bsb-panel").first();
	await expect(panel).toContainText("Christ died for our sins");
	await expect(panel).toContainText("dedicated to the public domain");
	await expect(
		panel.getByRole("link", { name: "BSB terms" }),
	).toHaveAttribute("href", "https://berean.bible/terms.htm");
	await expect.poll(() => clippingFailures(page), { message: "390px expanded" }).toEqual([]);
	await page.setViewportSize({ width: 360, height: 844 });
	await expect.poll(() => clippingFailures(page), { message: "360px expanded" }).toEqual([]);
	// Collapse hides the text again.
	await page
		.getByRole("button", {
			name: "Hide Berean Standard Bible text for 1 Corinthians 15:3-8",
		})
		.first()
		.click();
	await expect(page.locator(".apologetics-bsb-panel")).toHaveCount(0);

	// Long passage (whole chapter or more) renders capped, then
	// show-all. Derived from content: first unit-page citation whose
	// expansion exceeds the cap.
	const longUnit = APOLOGETICS_UNITS.find((unit) =>
		[
			...unit.sections.flatMap((section) => section.bullets),
			...(unit.connections ?? []),
		].some((item) =>
			(item.sourceRefs ?? []).some(
				(ref) =>
					ref.sourceId === "bsb" &&
					BSB_LOCATORS[ref.locator].length > 12,
			),
		),
	)!;
	const longLocator = [
		...longUnit.sections.flatMap((section) => section.bullets),
		...(longUnit.connections ?? []),
	]
		.flatMap((item) => item.sourceRefs ?? [])
		.find(
			(ref) =>
				ref.sourceId === "bsb" && BSB_LOCATORS[ref.locator].length > 12,
		)!.locator;
	const total = BSB_LOCATORS[longLocator].length;
	expect(total).toBeGreaterThan(12);
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`/apologetics/${longUnit.id}`);
	await expect(
		page.getByRole("button", { name: /Mark unit complete|Mark in progress/ }),
	).toBeVisible();
	await page
		.getByRole("button", {
			name: `Show Berean Standard Bible text for ${longLocator}`,
			exact: true,
		})
		.first()
		.click();
	const psalmPanel = page.locator(".apologetics-bsb-panel").first();
	await expect(
		psalmPanel.getByRole("button", { name: `Show all ${total} verses` }),
	).toBeVisible();
	await expect(psalmPanel.locator(".apologetics-bsb-verse")).toHaveCount(12);
	await expect.poll(() => clippingFailures(page), { message: "390px capped chapter" }).toEqual([]);
	await psalmPanel
		.getByRole("button", { name: `Show all ${total} verses` })
		.click();
	await expect(psalmPanel.locator(".apologetics-bsb-verse")).toHaveCount(
		total,
	);
	await expect.poll(() => clippingFailures(page), { message: "390px full chapter" }).toEqual([]);
});

test("no aggregate assessment page: removed route, no home link", async ({
	page,
}) => {
	// Generate-all-new (Dec 28, 2026): the summary-map page is
	// removed entirely — no page, no links, no data. Each topic
	// lands in its own plain prose instead.
	expect(APOLOGETICS_UNITS.some((u) => u.id === "overall-verdict")).toBe(
		false,
	);
	await page.setViewportSize({ width: 390, height: 844 });
	const response = await page.goto("/apologetics/overall-verdict");
	expect(response?.status()).toBe(404);
	await page.goto("/apologetics");
	await expect(
		page.getByRole("link", {
			name: "Where the case is strong, and where it is hard",
		}),
	).toHaveCount(0);
	await expect(page.getByText("The whole picture")).toHaveCount(0);
});

test("unit UI: entry layer first, no verdict stamp rendered", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(UNIT_PATH);
	await expect(
		page.getByRole("heading", { name: "Why it matters" }),
	).toBeVisible();
	await expect(
		page.getByRole("heading", { name: "What your friend might say" }),
	).toBeVisible();
	await expect(
		page.getByRole("heading", { name: "Where this lands" }),
	).toBeVisible();
	await expect(page.getByText("Verdict — which side")).toHaveCount(0);
	await expect(page.getByText(/slight-to-moderate/)).toHaveCount(0);
	// Entry precedes the study layer in document order, and
	// inside the entry the positive case (short answer) comes
	// before what a friend might say.
	const order = await page.evaluate(() => {
		const text = document.body.innerText;
		return [
			text.indexOf("Why it matters"),
			text.indexOf("The short answer"),
			text.indexOf("What your friend might say"),
			text.indexOf("Go deeper"),
			text.indexOf("Honest limits"),
		];
	});
	expect(order[0]).toBeGreaterThanOrEqual(0);
	for (let i = 1; i < order.length; i++) {
		expect(order[i - 1]).toBeLessThan(order[i]);
	}
});

test("derived entry quiz: key position and stem vary, options are verbatim claims", () => {
	// Regression: the derived entry quiz used to be
	// [canSay, shouldNotClaim, canSay] with the key always in
	// the middle and one stem for every unit. Audit2: the
	// framed derivation that replaced it broke clauses in
	// 18/70 units (lower-cased proper names, conjunction
	// openers, dangling pronouns, speech acts, fragments), so
	// options are now verbatim claims — the only rendering
	// change is stripping a leading complementizer "That".
	// Codex audit2: 70/70 stems asked which claim to avoid,
	// so the derivation now mixes avoid-type stems (key =
	// claim to avoid) with safe-type stems (key = safe claim,
	// distractors = claims to avoid).
	const positions = [0, 0, 0];
	const stems = new Set<string>();
	let safeStems = 0;
	for (const unit of APOLOGETICS_UNITS) {
		const quiz = unit.quiz[0];
		expect(quiz.id, unit.id).toBe(`${unit.id}-entry-quiz`);
		expect(quiz.options.length, unit.id).toBe(3);
		expect(new Set(quiz.options).size, unit.id).toBe(3);
		expect(quiz.correct, unit.id).toBeGreaterThanOrEqual(0);
		expect(quiz.correct, unit.id).toBeLessThan(3);
		positions[quiz.correct]++;
		stems.add(quiz.question);
		const safeType =
			/safely make|safe to make|safe one|stand behind|gladly say/i.test(
				quiz.question,
			);
		if (safeType) safeStems++;
		// Every option is a verbatim entry claim (or a
		// supplement sentence from the unit's own short answer
		// / sixty-seconds), modulo the stripped leading
		// complementizer "That": avoid-type keys come from
		// should-not-claim with can-say/supplement distractors,
		// safe-type keys the reverse, and nothing is re-framed
		// or lower-cased. Decimals/initials are protected from
		// the sentence splitter, as in the derivation.
		const supplement =
			`${unit.entry!.shortAnswer} ${unit.entry!.sixtySeconds}`
				.replace(/(\d)\.(\d)/g, "$1\u0001$2")
				.replace(/\b([A-Z])\.(?=\s[A-Z])/g, "$1\u0001")
				.match(/[^.!?]+[.!?]/g)
				?.map((sentence) =>
					sentence.replace(/\u0001/g, ".").trim(),
				) ?? [];
		const fromPool = (pool: string[], option: string) =>
			pool.includes(option) ||
			pool.includes(`That ${option}`) ||
			pool.includes(
				`That ${option.charAt(0).toLowerCase()}${option.slice(1)}`,
			);
		const keyPool = safeType
			? [...unit.entry!.canSay, ...supplement]
			: unit.entry!.shouldNotClaim;
		const distractorPool = safeType
			? unit.entry!.shouldNotClaim
			: [...unit.entry!.canSay, ...supplement];
		quiz.options.forEach((option, i) => {
			expect(
				fromPool(i === quiz.correct ? keyPool : distractorPool, option),
				`${unit.id} ${i === quiz.correct ? "key" : "distractor"}: ${option}`,
			).toBe(true);
		});
	}
	// Every key position is used and none dominates.
	for (const count of positions) {
		expect(count).toBeGreaterThan(0);
		expect(count).toBeLessThanOrEqual(APOLOGETICS_UNITS.length / 2);
	}
	expect(stems.size).toBeGreaterThan(1);
	// Both stem types in the balanced band (neither the old
	// 70/70 avoid-type nor a safe-type mirror image).
	expect(safeStems).toBeGreaterThanOrEqual(APOLOGETICS_UNITS.length * 0.25);
	expect(safeStems).toBeLessThanOrEqual(APOLOGETICS_UNITS.length * 0.75);
});

test("derived entry quiz cues: no duplication/filler/length-rank giveaway, feedback names the claim, gate fails on known-bad", () => {
	// Re-audit regression: conversational filler adjuncts
	// ("when speaking honestly…") marked the key (18/20), the
	// key was middle-length in 56/70, and feedback ("That is
	// the claim to avoid") read as endorsing a wrong pick.
	expect(entryQuizCueErrors(APOLOGETICS_UNITS)).toEqual([]);
	const ranks = [0, 0, 0];
	for (const unit of APOLOGETICS_UNITS) {
		const quiz = unit.quiz[0];
		const lengths = quiz.options.map((option) => option.length);
		const others = lengths.filter((_, i) => i !== quiz.correct);
		const rank =
			lengths[quiz.correct] < Math.min(...others)
				? 0
				: lengths[quiz.correct] > Math.max(...others)
					? 2
					: 1;
		ranks[rank]++;
		for (const option of quiz.options) {
			expect(option, unit.id).not.toMatch(/\b([A-Za-z]{2,})[-\s]+\1\b/i);
			expect(option.endsWith("."), unit.id).toBe(true);
			expect(option, unit.id).not.toMatch(
				/when speaking honestly|honest conversation|who asks you about it/i,
			);
		}
		expect(quiz.explanation, unit.id).toMatch(
			/^The claim (to avoid is|you can safely make is): “/,
		);
		expect(quiz.explanation, unit.id).toContain(
			`“${quiz.options[quiz.correct].replace(/\.$/, "")}.”`,
		);
		expect(quiz.explanation, unit.id).not.toContain(
			"overclaims what the evidence shows",
		);
	}
	// Each length rank in the balanced band (audit2 verbatim
	// design: shortest/middle/longest 36/20/14 of 70; the
	// shortest skew is the price of absolute-word parity).
	for (const count of ranks) {
		expect(count).toBeGreaterThanOrEqual(APOLOGETICS_UNITS.length * 0.18);
		expect(count).toBeLessThanOrEqual(APOLOGETICS_UNITS.length * 0.55);
	}

	// Known-bad mutations, one per cue class, prove the gate
	// can fail: duplicated word in the key, filler adjunct,
	// mixed terminal punctuation, overclaim stem, feedback
	// that does not name the claim, and the old feedback.
	const entryQuiz = UNIT.quiz[0];
	const mutatedQuiz = (patch: Partial<typeof entryQuiz>) => [
		{ ...UNIT, quiz: [{ ...entryQuiz, ...patch }, ...UNIT.quiz.slice(1)] },
	];
	const withCorrectOption = (option: string) =>
		entryQuiz.options.map((candidate, i) =>
			i === entryQuiz.correct ? option : candidate,
		);
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				options: withCorrectOption(
					"Saying that that a clever argument guarantees conversion.",
				),
			}),
		).join(" "),
	).toContain("duplicated word");
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				options: withCorrectOption(
					"That faith needs no reasons, when speaking honestly with a friend who asks you about it.",
				),
			}),
		).join(" "),
	).toContain("conversational filler");
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				options: entryQuiz.options.map((option, i) =>
					i === 0 ? option.replace(/\.$/, "") : option,
				),
			}),
		).join(" "),
	).toContain("uniform terminal punctuation");
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				question: "One of these overstates the case. Which one?",
			}),
		).join(" "),
	).toContain("stem misdescribes");
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				explanation: "That is the claim to avoid. Safer ground: x.",
			}),
		).join(" "),
	).toContain("does not name the key claim");
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				explanation:
					"That overclaims what the evidence shows. Safer ground: x.",
			}),
		).join(" "),
	).toContain("feedback");

	// Audit2 known-bad mutations, one per broken class, using
	// the audit's examples verbatim. The explanation names
	// the mutated claim so only the broken-class error fires.
	const withBrokenOption = (option: string) =>
		mutatedQuiz({
			options: withCorrectOption(option),
			explanation: `The claim to avoid is: “${option.replace(/\.$/, "")}.” Safer ground: x.`,
		});
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"The claim that precise probability figures nobody has verified.",
			),
		).join(" "),
	).toContain("framed clause");
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"That some scholars who grant the appearances remain unsure about it.",
			),
		).join(" "),
	).toContain("dangling pronoun");
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"That some scholars who grant the appearances remain unsure about it.",
			),
		).join(" "),
	).toContain('opens with "That"');
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"Claiming that but we confess a Creator who made persons for life with him.",
			),
		).join(" "),
	).toContain("conjunction opener after a frame");
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"The claim that I want to hear more about what shaped that view for you.",
			),
		).join(" "),
	).toContain("first-person speech act");
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"The claim that richard Carrier argues a heavenly Christ was later placed on earth.",
			),
		).join(" "),
	).toContain("framed clause");
	// The same lower-cased proper name without its frame.
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"richard Carrier argues a heavenly Christ was later placed on earth.",
			),
		).join(" "),
	).toContain("lower-cased proper name");
	// Semicolons are legitimate in verbatim claims.
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"Faith needs no reasons; argument only ever gets in the way.",
			),
		).join(" "),
	).not.toContain("unnormalised punctuation");
	// Codex audit2 known-bad: near-duplicate options (the
	// prosperity pair verbatim) and a truncated option from
	// decimal sentence-splitting.
	expect(
		entryQuizCueErrors(
			mutatedQuiz({
				options: [
					"Faith trusts Christ; it does not manipulate God.",
					"Faith is trust in Christ, not a lever to force God.",
					"Poverty or sickness proves weak faith.",
				],
				correct: 2,
				explanation:
					"The claim to avoid is: “Poverty or sickness proves weak faith.” Safer ground: x.",
			}),
		).join(" "),
	).toContain("near-duplicates");
	expect(
		entryQuizCueErrors(
			withBrokenOption(
				"Earth-history evidence, stated plainly, points to an earth about 4.",
			),
		).join(" "),
	).toContain("truncated");
	// Absolute-word parity aggregate: one unit whose key
	// carries an absolute word and whose safe options do
	// not, replicated past the gate's 30-unit floor, fails.
	const absoluteKeyUnit = {
		...UNIT,
		quiz: [
			{
				...entryQuiz,
				options: [
					"Every argument for this always settles the question.",
					"Some arguments here are worth weighing carefully.",
					"Evidence can be weighed without overstating it.",
				],
				correct: 0,
				explanation:
					"The claim to avoid is: “Every argument for this always settles the question.” Safer ground: x.",
			},
			...UNIT.quiz.slice(1),
		],
	};
	expect(
		entryQuizCueErrors(Array.from({ length: 30 }, () => absoluteKeyUnit)).join(
			" ",
		),
	).toContain("absolute-word rates differ");
	// "We confess" aggregate (Codex audit2: every such option
	// was a distractor): one unit with the marker only in a
	// distractor, replicated past the floor, fails. A single
	// stem type replicated likewise fails the balance band.
	const confessDistractorUnit = {
		...UNIT,
		quiz: [
			{
				...entryQuiz,
				question: "Which of these claims should you avoid making?",
				options: [
					"We confess that God made heaven and earth.",
					"Some arguments here are worth weighing carefully.",
					"Evidence can be weighed without overstating it.",
				],
				correct: 2,
				explanation:
					"The claim to avoid is: “Evidence can be weighed without overstating it.” Safer ground: x.",
			},
			...UNIT.quiz.slice(1),
		],
	};
	expect(
		entryQuizCueErrors(
			Array.from({ length: 30 }, () => confessDistractorUnit),
		).join(" "),
	).toContain('"we confess" rates differ');
	expect(
		entryQuizCueErrors(
			Array.from({ length: 30 }, () => confessDistractorUnit),
		).join(" "),
	).toContain("safe-type stems");
});

test("regular quiz cues: absolute-word parity and longest-key band, gate fails on known-bad", () => {
	// Audit2 regression: absolute words sat in 38.3% of
	// distractors but only 11.7% of keys, and the key was
	// longest-or-tied in 34.0% of items (chance 25%).
	expect(quizCueErrors(APOLOGETICS_UNITS)).toEqual([]);
	// Known-bad mutation: one unit's quiz with absolute
	// words only in the distractors, replicated past the
	// gate's 100-item floor, reintroduces the asymmetry.
	const asymmetricUnit = {
		...UNIT,
		quiz: UNIT.quiz.map((item) =>
			item.id === `${UNIT.id}-entry-quiz`
				? item
				: {
						...item,
						options: item.options.map((_, i) =>
							i === item.correct
								? "A measured claim about the evidence here"
								: "Every part of this is always entirely settled",
						),
					},
		),
	};
	expect(
		quizCueErrors(Array.from({ length: 20 }, () => asymmetricUnit)).join(" "),
	).toContain("absolute-word rates differ");
	// Longest-key mutation: the key is always the longest
	// option, with no absolute words anywhere.
	const longestKeyUnit = {
		...UNIT,
		quiz: UNIT.quiz.map((item) =>
			item.id === `${UNIT.id}-entry-quiz`
				? item
				: {
						...item,
						options: item.options.map((_, i) =>
							i === item.correct
								? "A measured claim about the evidence, stated with its limits and the reasons that support it"
								: "A shorter claim",
						),
					},
		),
	};
	expect(
		quizCueErrors(Array.from({ length: 20 }, () => longestKeyUnit)).join(" "),
	).toContain("longest-or-tied");
});

test("practice model answers: four distinct sections, limits states a limit, gate fails on known-bad", () => {
	// Re-audit regression: all 140 model answers repeated the
	// same text under different headings (answer identical to
	// limits in 113, all four identical in 29).
	expect(modelAnswerErrors(APOLOGETICS_UNITS)).toEqual([]);
	const rubrics = APOLOGETICS_UNITS.flatMap((unit) => unit.rubrics);
	expect(rubrics.length).toBe(140);
	for (const rubric of rubrics) {
		const sections = ["steelman", "answer", "limits", "tone"].map(
			(id) => rubric.modelAnswer[id],
		);
		expect(new Set(sections).size, rubric.promptId).toBe(4);
		expect(rubric.modelAnswer.limits, rubric.promptId).toMatch(
			/cannot|does not|do not|not prove|leave[s]? open|limit|admit|concede|unknown|uncertain/i,
		);
	}
	const rubric = UNIT.rubrics[0];
	const mutated = (modelAnswer: Record<string, string>) => [
		{
			...UNIT,
			rubrics: [{ ...rubric, modelAnswer }, ...UNIT.rubrics.slice(1)],
		},
	];
	expect(
		modelAnswerErrors(
			mutated({
				...rubric.modelAnswer,
				limits: rubric.modelAnswer.answer,
			}),
		).join(" "),
	).toContain("identical");
	expect(
		modelAnswerErrors(
			mutated({
				...rubric.modelAnswer,
				limits:
					"We confess Christ risen and reigning, and our hope rests on him personally and gladly today and always.",
			}),
		).join(" "),
	).toContain("states no limit");
});

test("practice rubrics: guidance matches criterion, gentleness gate is its own criterion, no claim-category sorting", () => {
	// Final-audit regression: all 140 rubrics paired criteria
	// with the same eight fixed guidance lines (gentleness
	// gate on substantive criteria; guidance asking users to
	// sort claims into categories incl. "consensus claim").
	expect(rubricGuidanceErrors(APOLOGETICS_UNITS)).toEqual([]);
	const rubrics = APOLOGETICS_UNITS.flatMap((unit) => unit.rubrics);
	expect(rubrics.length).toBe(
		APOLOGETICS_UNITS.flatMap((unit) => unit.prompts).length,
	);
	for (const rubric of rubrics) {
		const gates = rubric.criteria.filter((c) => c.gate);
		expect(gates.length, rubric.promptId).toBe(1);
		expect(gates[0].criterion, rubric.promptId).toMatch(/gentle/i);
		expect(gates[0].section, rubric.promptId).toBe("tone");
		for (const criterion of rubric.criteria) {
			const quoted = criterion.criterion.trim().replace(/[.!?]+$/, "");
			expect(criterion.guidance, criterion.id).toContain(`“${quoted}.”`);
			const ownWording = criterion.guidance.replace(`“${quoted}.”`, "");
			expect(ownWording, criterion.id).not.toMatch(
				/biblical claim|historical datum|consensus claim|inference\/prior/i,
			);
		}
	}
	for (const unit of APOLOGETICS_UNITS) {
		for (const prompt of unit.prompts) {
			for (const section of prompt.answerSections ?? []) {
				expect(section.placeholder ?? "", prompt.id).not.toMatch(
					/biblical claim|historical datum|consensus claim|inference\/prior/i,
				);
			}
		}
	}

	// Known-bad mutations prove the gate can fail: guidance
	// swapped between criteria, claim-category sorting
	// guidance, gate moved onto a substantive criterion, and
	// a claim-category answer placeholder.
	const rubric = UNIT.rubrics[0];
	const mutatedRubric = (criteria: typeof rubric.criteria) => [
		{
			...UNIT,
			rubrics: [{ ...rubric, criteria }, ...UNIT.rubrics.slice(1)],
		},
	];
	const swapped = rubric.criteria.map((criterion, i) =>
		i === 0
			? { ...criterion, guidance: rubric.criteria[1].guidance }
			: criterion,
	);
	expect(rubricGuidanceErrors(mutatedRubric(swapped)).join(" ")).toContain(
		"does not quote its own criterion",
	);
	const sorting = rubric.criteria.map((criterion, i) =>
		i === 0
			? {
					...criterion,
					guidance:
						"Biblical claim, historical datum, inference/prior, and consensus claim are distinguished.",
				}
			: criterion,
	);
	expect(rubricGuidanceErrors(mutatedRubric(sorting)).join(" ")).toContain(
		"claim-category sorting",
	);
	const gateMoved = rubric.criteria.map((criterion) => ({
		...criterion,
		gate: criterion.id.endsWith("-answer") ? true : undefined,
	}));
	expect(rubricGuidanceErrors(mutatedRubric(gateMoved)).join(" ")).toContain(
		"gate criterion is not about gentleness",
	);
	const placeholderUnit = [
		{
			...UNIT,
			prompts: UNIT.prompts.map((prompt, i) =>
				i === 0
					? {
							...prompt,
							answerSections: (prompt.answerSections ?? []).map(
								(section) => ({
									...section,
									placeholder:
										"Distinguishing biblical claim, historical datum, and inference…",
								}),
							),
						}
					: prompt,
			),
		},
	];
	expect(rubricGuidanceErrors(placeholderUnit).join(" ")).toContain(
		"claim-category sorting",
	);
});

test("readability gate: entries pass, known-bad mutations fail, start-here resolves", () => {
	// Rollout complete: every unit carries an entry and passes.
	const withEntry = APOLOGETICS_UNITS.filter((u) => u.entry);
	expect(withEntry.length).toBe(APOLOGETICS_UNITS.length);
	for (const unit of withEntry) {
		expect(entryReadabilityErrors(unit.id, unit.entry!, APOLOGETICS_GLOSSARY), unit.id).toEqual(
			[],
		);
		// Rendered entry copy: no duplicated labels/boilerplate.
		const rendered = [
			"What you can say",
			...unit.entry!.canSay,
			"What not to claim",
			...unit.entry!.shouldNotClaim,
			"Where this lands",
			unit.entry!.whereThisLands,
			"Go deeper",
		].join(" ");
		expect(renderedTextErrors(unit.id, rendered), unit.id).toEqual([]);
		// First card/quiz test the plain takeaway.
		expect(unit.cards[0].id).toBe(`${unit.id}-entry-card`);
		expect(unit.cards[0].back).toBe(unit.entry!.sixtySeconds);
		expect(unit.quiz[0].id).toBe(`${unit.id}-entry-quiz`);
		expect(unit.summary).toBe(unit.entry!.invitation);
	}
	// Study layer: every new-shape unit passes the plain-prose
	// gate over bullets and derived assessment text.
	for (const unit of APOLOGETICS_UNITS) {
		expect(studyReadabilityErrors(unit, APOLOGETICS_GLOSSARY), unit.id).toEqual([]);
	}
	// Known-bad study fixture proves the study gate can fail:
	// dense sentence, undefined jargon, verdict stamp, process
	// narration, over-long bullet.
	const badStudy = {
		id: "fixture",
		sections: [
			{
				id: "evidence",
				bullets: [
					{
						text:
							"The verdict is that pluriformity " +
							Array.from({ length: 60 }, () => "word").join(" ") +
							" and this checklist was assessed.",
					},
				],
			},
		],
		cards: [{ back: "Short." }],
		quiz: [{ explanation: "Short." }],
	};
	expect(studyReadabilityErrors(badStudy, APOLOGETICS_GLOSSARY).length).toBeGreaterThanOrEqual(4);
	// Known-bad fixtures prove the gate can fail on each class.
	const base = {
		invitation: "A plain invitation.",
		whyItMatters: "It comes up with friends.",
		friendSays: "I do not buy it.",
		shortAnswer: Array.from({ length: 170 }, () => "word").join(" ") + ".",
		canSay: ["Say this.", "Say that."],
		shouldNotClaim: ["Not this.", "Not that."],
		sixtySeconds: "One. Two. Three.",
		whereThisLands: "Some is agreed. Some is disputed.",
	};
	expect(entryReadabilityErrors("fixture", base, APOLOGETICS_GLOSSARY)).toEqual([]);
	const bad = (patch: Partial<typeof base>) =>
		entryReadabilityErrors("fixture", { ...base, ...patch }, APOLOGETICS_GLOSSARY).length;
	expect(bad({ whereThisLands: "The verdict moderately favours us." })).toBeGreaterThan(0);
	expect(bad({ whyItMatters: "Rebuilt with voices; checklist assessed." })).toBeGreaterThan(0);
	expect(bad({ whyItMatters: "Pluriformity and antilegomena abound here." })).toBeGreaterThan(0);
	expect(bad({ shortAnswer: "Too short." })).toBeGreaterThan(0);
	expect(
		bad({
			whyItMatters:
				"This single sentence runs on and on with clause after clause after clause until no lay reader on a phone could possibly follow where it began or where it ends at all today.",
		}),
	).toBeGreaterThan(0);
	expect(renderedTextErrors("fixture", "Alternative: Alternative: x").length).toBeGreaterThan(0);
	// Verdict-data gate: no verdict-stamp data in any unit section,
	// and known-bad mutations (verdict bullet, rotated conclusion)
	// prove it can fail.
	expect(verdictDataErrors(APOLOGETICS_UNITS)).toEqual([]);
	const withBullet = (patch: Partial<(typeof UNIT.sections)[0]["bullets"][0]>) => ({
		...UNIT,
		sections: UNIT.sections.map((s, i) =>
			i === 0
				? { ...s, bullets: s.bullets.map((b, j) => (j === 0 ? { ...b, ...patch } : b)) }
				: s,
		),
	});
	expect(
		verdictDataErrors([
			withBullet({ heading: "Verdict — which side is more likely right" }),
		]).length,
	).toBeGreaterThan(0);
	expect(
		verdictDataErrors([
			withBullet({ text: "Conclusion — the other side wins strongly." }),
		]).length,
	).toBeGreaterThan(0);
	expect(
		verdictDataErrors([
			withBullet({
				text: "Weight favors us. Evidence quality/independence: x. Prior sensitivity: high.",
			}),
		]).length,
	).toBeGreaterThan(0);
	// Start-here path resolves against real units, in order.
	for (const step of START_HERE) {
		expect(
			APOLOGETICS_UNITS.some((u) => u.id === step.unitId),
			step.unitId,
		).toBe(true);
	}
	expect(START_HERE.length).toBeGreaterThanOrEqual(6);
});

test("home: start here first, no aggregate verdict in hero", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/apologetics");
	await expect(
		page.getByRole("heading", { name: "Start here", exact: true }),
	).toBeVisible();
	await expect(
		page.getByRole("heading", { name: "I have a conversation coming" }),
	).toBeVisible();
	// No aggregate assessment page exists to link to, and no
	// verdict headline greets a cold reader.
	const hero = page.locator(".apologetics-header");
	await expect(hero.getByText(/verdict/i)).toHaveCount(0);
	// No AI-drafted disclaimer anywhere (owner correction
	// Dec 31, 2026: gone everywhere, incl. home and unit pages).
	await expect(page.getByText(/AI-drafted|AI-generated/i)).toHaveCount(0);
	await expect(page.getByText(/owner-reviewed|owner review/)).toHaveCount(0);
	await expect(page.getByText(/point to\s+Christ himself/)).toBeVisible();
	await expect(
		page.getByText(/Technique without dependence/),
	).toBeVisible();
	// Source copy is narrowed to what is demonstrably true:
	// references and sources for checking — no "every claim
	// cites a vetted source" promise.
	await expect(
		page.getByText(
			/Teaching sections include Scripture references and sources for further checking/,
		),
	).toBeVisible();
	await expect(page.getByText(/Every claim underneath/)).toHaveCount(0);
	await expect(page.getByText(/borrowed certainty/)).toHaveCount(0);
	await page.goto(UNIT_PATH);
	await expect(page.getByText(/AI-drafted|AI-generated/i)).toHaveCount(0);
	expect(await clippingFailures(page)).toEqual([]);
});

test("apologetics content pin parity and raw corpus 404", async ({
	request,
}) => {
	expect(APOLOGETICS_CONTENT_PIN.counts.units).toBe(APOLOGETICS_UNITS.length);
	expect(APOLOGETICS_CONTENT_PIN.counts.cards).toBe(
		APOLOGETICS_UNITS.reduce((n, u) => n + u.cards.length, 0),
	);
	expect(APOLOGETICS_CONTENT_PIN.counts.quiz).toBe(
		APOLOGETICS_UNITS.reduce((n, u) => n + u.quiz.length, 0),
	);
	for (const file of [
		"track-a.json",
		"glossary.json",
		"bsb.json",
		"lecture-manifest.json",
	]) {
		const res = await request.get(`http://127.0.0.1:3100/apologetics-content/${file}`);
		expect(res.status(), file).toBe(404);
	}
});
