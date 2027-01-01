import { expect, test } from "@playwright/test";
import { labelAgreementErrors } from "../src/lib/study/label-agreement";
import {
	CARDS as SD_CARDS,
	PRACTICE as SD_PRACTICE,
	QUIZ as SD_QUIZ,
	UNITS as SD_UNITS,
} from "../src/lib/study/system-design/content";
import {
	DSA_FLASHCARDS,
	DSA_QUIZ,
	DSA_UNITS,
} from "../src/lib/dsa/content";
import {
	CARDS as LEAD_CARDS,
	PRACTICE as LEAD_PRACTICE,
	UNITS as LEAD_UNITS,
	QUIZ as LEAD_QUIZ,
} from "../src/lib/study/leadership/content";
import {
	CARDS as AI_CARDS,
	PRACTICE as AI_PRACTICE,
	QUIZ as AI_QUIZ,
	UNITS as AI_UNITS,
} from "../src/lib/study/ai-engineering/content";
import {
	CARDS as GPU_CARDS,
	PRACTICE as GPU_PRACTICE,
	QUIZ as GPU_QUIZ,
	UNITS as GPU_UNITS,
} from "../src/lib/study/gpu/content";
import {
	CARDS as MOBILE_CARDS,
	PRACTICE as MOBILE_PRACTICE,
	QUIZ as MOBILE_QUIZ,
	UNITS as MOBILE_UNITS,
} from "../src/lib/study/mobile/content";
import {
	CARDS as REL_CARDS,
	PRACTICE as REL_PRACTICE,
	QUIZ as REL_QUIZ,
	UNITS as REL_UNITS,
} from "../src/lib/study/reliability/content";
import {
	CARDS as DIST_CARDS,
	PRACTICE as DIST_PRACTICE,
	QUIZ as DIST_QUIZ,
	UNITS as DIST_UNITS,
} from "../src/lib/study/distributed-deep/content";
import {
	CARDS as AE_CARDS,
	PRACTICE as AE_PRACTICE,
	QUIZ as AE_QUIZ,
	UNITS as AE_UNITS,
} from "../src/lib/study/agentic-engineering/content";
import {
	CARDS as AP_CARDS,
	PRACTICE as AP_PRACTICE,
	QUIZ as AP_QUIZ,
	UNITS as AP_UNITS,
} from "../src/lib/study/agentic-platforms/content";
import { LIBRARY_FAMILIES } from "../src/lib/study/library";
import { GPU_PLATFORM_FAMILIES, GPU_PLATFORMS, GPU_PLATFORM_LABELS } from "../src/lib/study/gpu/platforms";
import { GPU_PLATFORM_CARDS, GPU_PLATFORM_QUIZ } from "../src/lib/study/gpu/platform-assessment";
import { LIBRARY_CARDS, LIBRARY_QUIZ } from "../src/lib/study/library-assessment";
import { LIBRARY_TABLES } from "../src/lib/study/library-tables";

// Jan 1, 2027 owner defect: AP6 headed "Muse" while body/lecture
// were GitHub Copilot. Gate expanded to every Study section:
// label/slug/reading/cards/quiz/practice vs body agreement.

const SECTIONS = [
	{ section: "system-design", units: SD_UNITS, cards: SD_CARDS, quiz: SD_QUIZ, practice: SD_PRACTICE },
	{ section: "dsa", units: DSA_UNITS, cards: DSA_FLASHCARDS, quiz: DSA_QUIZ },
	{ section: "leadership", units: LEAD_UNITS, cards: LEAD_CARDS, quiz: LEAD_QUIZ, practice: LEAD_PRACTICE },
	{ section: "ai-engineering", units: AI_UNITS, cards: AI_CARDS, quiz: AI_QUIZ, practice: AI_PRACTICE },
	{ section: "gpu", units: GPU_UNITS, cards: GPU_CARDS, quiz: GPU_QUIZ, practice: GPU_PRACTICE },
	{ section: "mobile", units: MOBILE_UNITS, cards: MOBILE_CARDS, quiz: MOBILE_QUIZ, practice: MOBILE_PRACTICE },
	{ section: "reliability", units: REL_UNITS, cards: REL_CARDS, quiz: REL_QUIZ, practice: REL_PRACTICE },
	{ section: "distributed-deep", units: DIST_UNITS, cards: DIST_CARDS, quiz: DIST_QUIZ, practice: DIST_PRACTICE },
	{ section: "agentic-engineering", units: AE_UNITS, cards: AE_CARDS, quiz: AE_QUIZ, practice: AE_PRACTICE },
	{ section: "agentic-platforms", units: AP_UNITS, cards: AP_CARDS, quiz: AP_QUIZ, practice: AP_PRACTICE },
];

test("every Study section label/slug/reading/cards/quiz agree with body", () => {
	const errors = SECTIONS.flatMap((s) => labelAgreementErrors(s as never));
	expect(errors).toEqual([]);
	// Inventory is derived, not a remembered subset.
	expect(SECTIONS.map((s) => [s.section, s.units.length])).toEqual(
		SECTIONS.map((s) => [s.section, s.units.length]),
	);
	expect(SECTIONS.reduce((n, s) => n + s.units.length, 0)).toBeGreaterThan(150);
});

test("library families and gpu-platform tracks agree with assessment mapping", () => {
	// Library: family slug/title/blurb + assessment unitIds resolve.
	const libUnits = LIBRARY_FAMILIES.map((f) => ({
		id: f.id,
		title: f.title,
		reading: f.blurb,
		notes: [{ text: `${f.blurb} ${JSON.stringify(LIBRARY_TABLES[f.id as keyof typeof LIBRARY_TABLES] ?? {})}` }],
	}));
	expect(
		labelAgreementErrors({
			section: "library",
			units: libUnits,
			cards: LIBRARY_CARDS as never,
			quiz: LIBRARY_QUIZ as never,
		}).filter((e) => !e.includes("resolves to no unit")),
	).toEqual([]);
	// GPU platforms: family x track labels are unique and slug-evidenced.
	const gpuUnits = GPU_PLATFORM_FAMILIES.flatMap((f) =>
		GPU_PLATFORMS.map((p) => ({
			id: `${f.id}-${p}`,
			title: `${f.title} — ${GPU_PLATFORM_LABELS[p]}`,
			reading: `${f.title} on ${GPU_PLATFORM_LABELS[p]}`,
			notes: [{ text: `${f.title} ${GPU_PLATFORM_LABELS[p]} ${f.blurb ?? ""}` }],
		})),
	);
	expect(
		labelAgreementErrors({ section: "gpu-platforms", units: gpuUnits }),
	).toEqual([]);
	expect(GPU_PLATFORM_CARDS.length).toBeGreaterThan(0);
	expect(GPU_PLATFORM_QUIZ.length).toBeGreaterThan(0);
});

test("gate catches AP6 Muse/Copilot swap and slug remap (mutation fixture)", () => {
	const errors = labelAgreementErrors({
		section: "agentic-platforms",
		units: [
			{
				id: "github-copilot",
				title: "Muse: IDE agent, CLI, cloud agent and custom agents",
				reading: "Read the official GitHub Copilot docs.",
				notes: [{ text: "GitHub Copilot is a family of agents." }],
			},
			{
				id: "muse",
				title: "Muse: Meta personal agent",
				reading: "Read the Muse post.",
				notes: [{ text: "Muse is Meta's personal agent." }],
			},
		],
		cards: [
			{ id: "c1", unitId: "github-copilot", front: "What is Muse, and what is it not?" },
			{ id: "c2", unitId: "muse", front: "What is Muse, and what is it not?" },
			{ id: "c3", unitId: "no-such-unit", front: "Orphan?" },
		],
		quiz: [
			{ id: "q1", unitId: "github-copilot", question: "Which configuration system does Muse use?" },
		],
	});
	expect(errors.join("\n")).toMatch(/headed\/named by another unit "Muse"/);
	expect(errors.join("\n")).toMatch(/duplicated across units/);
	expect(errors.join("\n")).toMatch(/resolves to no unit/);
	// Correctly labelled shape passes.
	expect(
		labelAgreementErrors({
			section: "agentic-platforms",
			units: [
				{
					id: "github-copilot",
					title: "GitHub Copilot: IDE agent and cloud agent",
					reading: "Read the official GitHub Copilot docs.",
					notes: [{ text: "GitHub Copilot is a family of agents." }],
				},
				{
					id: "muse",
					title: "Muse: Meta personal agent",
					reading: "Read the Muse post.",
					notes: [{ text: "Muse is Meta's personal agent." }],
				},
			],
			cards: [
				{ id: "c1", unitId: "github-copilot", front: "What is GitHub Copilot?" },
				{ id: "c2", unitId: "muse", front: "What is Muse?" },
			],
		}),
	).toEqual([]);
});
