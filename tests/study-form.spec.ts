import { expect, test } from "@playwright/test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
	checkPracticeAttempt,
	FlashcardDeck,
	normalizeSrsRow,
	orderQuizQuestions,
	parseQuizSession,
	PracticePanel,
	QuizPanel,
	serializeQuizSession,
	SrsDeck,
	type SharedQuizQuestion,
} from "../src/components/StudyForm/StudyForm";
import { gradeCardSm2 } from "../src/lib/study/polish-logic";

// Shared Study-form extensions (UI convergence): SrsDeck SM-2 row
// normalization, QuizPanel shuffle/session parsing, PracticePanel
// checker. Pure logic, node-only; component rendering is covered by
// the surface specs that mount the panels.

test("srs row normalization accepts DB and payload shapes", () => {
	expect(normalizeSrsRow("c1", null)).toBeNull();
	expect(normalizeSrsRow("c1", undefined)).toBeNull();
	expect(
		normalizeSrsRow("c1", {
			ease: 2.6,
			interval_days: 6,
			repetitions: 2,
			due_at: "2027-01-08T00:00:00.000Z",
		}),
	).toEqual({
		card_id: "c1",
		ease: 2.6,
		interval_days: 6,
		repetitions: 2,
		due_at: "2027-01-08T00:00:00.000Z",
	});
	expect(
		normalizeSrsRow("c1", {
			ease: 2.6,
			intervalDays: 6,
			repetitions: 2,
			dueAt: "2027-01-08T00:00:00.000Z",
		}),
	).toEqual({
		card_id: "c1",
		ease: 2.6,
		interval_days: 6,
		repetitions: 2,
		due_at: "2027-01-08T00:00:00.000Z",
	});
	// A normalized row feeds gradeCardSm2 progression directly:
	// third Good walks interval x ease, never resets to day one.
	const row = normalizeSrsRow("c1", { ease: 2.5, intervalDays: 6, repetitions: 2 });
	const next = gradeCardSm2(row, 4, Date.parse("2027-01-02T00:00:00Z"));
	expect(next).toMatchObject({ repetitions: 3, intervalDays: 15 });
});

const questions: SharedQuizQuestion[] = Array.from({ length: 8 }, (_, i) => ({
	id: `q${i}`,
	question: `Question ${i}?`,
	options: ["a", "b", "c", "d"].map((o) => `${o}${i}`),
	answer: i % 4,
}));

test("quiz order without seed is identity", () => {
	const displayed = orderQuizQuestions(questions);
	expect(displayed.map((d) => d.originalIndex)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
	for (const d of displayed) {
		expect(d.optionOrder).toEqual([0, 1, 2, 3]);
		expect(d.answer).toBe(d.question.answer);
	}
});

test("quiz shuffleSeed is deterministic and preserves answers", () => {
	const first = orderQuizQuestions(questions, "unit-1:attempt-1");
	expect(orderQuizQuestions(questions, "unit-1:attempt-1")).toEqual(first);
	// Same questions, each displayed answer still points at the
	// original correct option, optionOrder is a permutation.
	expect(first.map((d) => d.originalIndex).sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
	for (const d of first) {
		expect([...d.optionOrder].sort()).toEqual([0, 1, 2, 3]);
		expect(d.optionOrder[d.answer]).toBe(d.question.answer);
		expect(d.question.options[d.optionOrder[d.answer]]).toBe(
			questions[d.originalIndex].options[questions[d.originalIndex].answer],
		);
	}
	// A different seed reshuffles (overwhelmingly likely across 8 items).
	const other = orderQuizQuestions(questions, "unit-1:attempt-2");
	expect(other.map((d) => d.originalIndex)).not.toEqual(
		first.map((d) => d.originalIndex),
	);
});

test("quiz session parse: current, legacy, sparse, and invalid shapes", () => {
	// Current shape round-trips.
	const state = { answers: [1, null, 0], position: 2, recorded: false, seed: "s1" };
	expect(parseQuizSession(serializeQuizSession(state), 3)).toEqual(state);
	// No seed persisted when unshuffled (exact legacy shape).
	expect(serializeQuizSession({ answers: [1], position: 1, recorded: true })).toBe(
		JSON.stringify({ answers: [1], position: 1, recorded: true }),
	);
	// Legacy FaithTech/Life {answers, recorded}: resume at first open.
	expect(
		parseQuizSession(JSON.stringify({ answers: [1, null, 2], recorded: false }), 3),
	).toEqual({ answers: [1, null, 2], position: 1, recorded: false });
	// Legacy all-answered: finished position.
	expect(
		parseQuizSession(JSON.stringify({ answers: [1, 0], recorded: true }), 2),
	).toEqual({ answers: [1, 0], position: 2, recorded: true });
	// Sparse/short answers (History) pad with null; position clamps.
	expect(
		parseQuizSession(JSON.stringify({ position: 99, answers: [2] }), 4),
	).toEqual({ answers: [2, null, null, null], position: 4, recorded: false });
	// Invalid entries become open answers, never bogus picks.
	expect(
		parseQuizSession(JSON.stringify({ answers: [-1, 1.5, "x", 3], position: 1 }), 4),
	).toEqual({ answers: [null, null, null, 3], position: 1, recorded: false });
	// Longer than the question set: set changed, reject.
	expect(parseQuizSession(JSON.stringify({ answers: [0, 1, 2] }), 2)).toBeNull();
	expect(parseQuizSession("not json", 2)).toBeNull();
	expect(parseQuizSession(null, 2)).toBeNull();
	expect(parseQuizSession(JSON.stringify({ position: 1 }), 2)).toBeNull();
});

test("practice checker: numeric, text, custom, ratings", () => {
	const numeric = { type: "numeric" as const, expected: 9.8, tolerance: 0.1, unit: "m/s^2" };
	expect(checkPracticeAttempt(numeric, "9.81")).toEqual({ ok: true, rating: 5 });
	expect(checkPracticeAttempt(numeric, " 9.8 m/s^2 ")).toEqual({ ok: true, rating: 5 });
	expect(checkPracticeAttempt(numeric, "9,800")).toEqual({ ok: false, rating: 2 });
	expect(checkPracticeAttempt(numeric, "about 9.8")).toEqual({ ok: false, rating: 2 });
	expect(checkPracticeAttempt(numeric, "")).toEqual({ ok: false, rating: 2 });
	// Commas are thousands separators, not decimal points.
	expect(
		checkPracticeAttempt({ type: "numeric", expected: 9800 }, "9,800"),
	).toEqual({ ok: true, rating: 5 });
	// Custom ratings.
	expect(
		checkPracticeAttempt(
			{ type: "numeric", expected: 1, correctRating: 4, incorrectRating: 1 },
			"2",
		),
	).toEqual({ ok: false, rating: 1 });

	const text = { type: "text" as const, expected: ["photosynthesis", "photo synthesis"] };
	expect(checkPracticeAttempt(text, "  Photosynthesis ")).toEqual({ ok: true, rating: 5 });
	expect(checkPracticeAttempt(text, "respiration")).toEqual({ ok: false, rating: 2 });

	expect(
		checkPracticeAttempt({ type: "custom", check: (a) => a.includes("because") }, "because x"),
	).toEqual({ ok: true, rating: 5 });
	expect(
		checkPracticeAttempt(
			{ type: "custom", check: () => ({ ok: true, message: "Nice.", rating: 4 }) },
			"anything",
		),
	).toEqual({ ok: true, rating: 4, message: "Nice." });
	// A throwing checker is a failed check, not a crash.
	const thrown = checkPracticeAttempt(
		{
			type: "custom",
			check: () => {
				throw new Error("boom");
			},
		},
		"anything",
	);
	expect(thrown.ok).toBe(false);
	expect(thrown.rating).toBe(2);
});

test("panels render with the extended props (SSR smoke)", () => {
	// SrsDeck: snapshot card, position + meta, reveal control.
	const deck = renderToStaticMarkup(
		h(SrsDeck, {
			cards: [{ id: "c1", front: "Front?", back: "Back.", meta: "Unit 1" }],
			getRow: () => null,
			onGrade: () => {},
		}),
	);
	expect(deck).toContain('data-card-id="c1"');
	expect(deck).toContain("Card 1 of 1");
	expect(deck).toContain("Unit 1");
	expect(deck).toContain("Reveal answer");
	// Empty deck renders the caller's empty node.
	expect(
		renderToStaticMarkup(h(SrsDeck, { cards: [], empty: h("p", null, "Nothing due") })),
	).toContain("Nothing due");

	// QuizPanel: shuffled render still shows one question + options.
	const quiz = renderToStaticMarkup(
		h(QuizPanel, {
			questions,
			shuffleSeed: "unit-1:attempt-1",
			allowChange: true,
			storage: { load: () => null, save: () => {} },
		}),
	);
	expect(quiz).toContain("Question 1 of 8");
	expect(quiz).toContain("sf-quiz-option");

	// PracticePanel: ReactNode rubric, extras, checker, save, rating
	// (rating group appears only after reveal/check, so absent here).
	const practice = renderToStaticMarkup(
		h(PracticePanel, {
			title: "Estimate g",
			prompt: h("p", null, "Work it out."),
			extras: h("p", null, "Materials: ruler"),
			rubric: [h("span", null, "Shows units"), "States assumptions"],
			model: h("p", null, "9.8"),
			checker: { type: "numeric", expected: 9.8, tolerance: 0.1, unit: "m/s^2" },
			onSave: () => {},
			rating: true,
		}),
	);
	expect(practice).toContain("Materials: ruler");
	expect(practice).toContain("Shows units");
	expect(practice).toContain("Check answer");
	expect(practice).toContain("Save attempt");
	expect(practice).not.toContain("Self-rating");
	// FlashcardDeck resume: initialIndex lands on the saved card.
	const resumed = renderToStaticMarkup(
		h(FlashcardDeck, {
			cards: [
				{ front: "One?", back: "1" },
				{ front: "Two?", back: "2" },
			],
			initialIndex: 1,
		}),
	);
	expect(resumed).toContain("Card 2 of 2");
	expect(resumed).toContain("Two?");
	// Out-of-range resume clamps instead of rendering nothing.
	expect(
		renderToStaticMarkup(
			h(FlashcardDeck, {
				cards: [{ front: "One?", back: "1" }],
				initialIndex: 99,
			}),
		),
	).toContain("Card 1 of 1");

	// Staged rubric: criteria stay out of the markup until revealed.
	const staged = renderToStaticMarkup(
		h(PracticePanel, {
			prompt: h("p", null, "Work it out."),
			rubric: ["Expected value is 9.8"],
			rubricInitiallyHidden: true,
			initialChecked: [true],
		}),
	);
	expect(staged).not.toContain("Expected value is 9.8");
	expect(staged).toContain("Reveal rubric to self-check");

	// Headingless practice (multi-item lists carry their own h2).
	expect(
		renderToStaticMarkup(
			h(PracticePanel, { heading: null, prompt: h("p", null, "Answer.") }),
		),
	).not.toContain("<h2>");

	// Descriptive checker node + checker-only practice (no model/rubric).
	const checkerOnly = renderToStaticMarkup(
		h(PracticePanel, {
			prompt: h("p", null, "Answer."),
			checker: h("p", null, "Checker: exact value"),
		}),
	);
	expect(checkerOnly).toContain("Checker: exact value");
	expect(checkerOnly).not.toContain("Reveal model answer");
	expect(checkerOnly).not.toContain("Self-check rubric");
});
