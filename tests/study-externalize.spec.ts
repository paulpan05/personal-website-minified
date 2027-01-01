import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import {
	STUDY_CONTENT_PIN,
	STUDY_HUB_META,
} from "../src/lib/study/content-meta";
import { STUDY_SECTIONS } from "../src/lib/study/sections";

// Study + DSA corpus externalization gates (Physics #206 /
// Biology #215 pattern): authoring under content/, serving JSON
// in public/study-content/ loaded server-side via the ASSETS
// binding, pin + hub metadata generated together. Hidden judge
// exercises and rubric scoring stay server-only in the Worker.

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const sha256 = (text: string) =>
	createHash("sha256").update(text).digest("hex");

function corpusFile(name: string) {
	const text = readFileSync(
		join(process.cwd(), "public/study-content", `${name}.json`),
		"utf8",
	);
	return { text, payload: JSON.parse(text) };
}

test("study content pin agrees with corpus files and counts", () => {
	const names = Object.keys(STUDY_CONTENT_PIN.sections).sort();
	expect(names).toEqual(
		[...STUDY_SECTIONS, "gpu-platforms", "library"].sort(),
	);
	let units = 0;
	let cards = 0;
	let quiz = 0;
	for (const name of names) {
		const { text, payload } = corpusFile(name);
		const pin = STUDY_CONTENT_PIN.sections[name];
		expect(sha256(text), `${name} sha256`).toBe(pin.sha256);
		expect(Buffer.byteLength(text), `${name} bytes`).toBe(pin.bytes);
		expect(payload.units?.length ?? 0, `${name} units`).toBe(pin.units);
		units += payload.units?.length ?? 0;
		cards += payload.cards.length;
		quiz += payload.quiz.length;
	}
	expect(STUDY_CONTENT_PIN.counts).toEqual({
		sections: names.length,
		units,
		cards,
		quiz,
	});
	const version = sha256(
		Object.entries(STUDY_CONTENT_PIN.sections)
			.map(([name, s]) => `${name}:${s.sha256}`)
			.join("\n"),
	).slice(0, 16);
	expect(STUDY_CONTENT_PIN.version).toBe(version);
	// No stray corpus files beyond the pin.
	const onDisk = readdirSync(join(process.cwd(), "public/study-content"))
		.filter((f) => f.endsWith(".json"))
		.map((f) => f.replace(/\.json$/, ""))
		.sort();
	expect(onDisk).toEqual(names);
});

test("hub metadata agrees with section payloads", () => {
	for (const section of STUDY_SECTIONS) {
		const { payload } = corpusFile(section);
		const meta = STUDY_HUB_META[section];
		expect(meta.unitCount, section).toBe(payload.units.length);
		expect(meta.cardCount, section).toBe(payload.cards.length);
		expect(meta.exerciseCount, section).toBe(payload.exercises.length);
		expect(meta.hasRubric, section).toBe(payload.rubrics.length > 0);
		expect(Object.keys(meta.practiceTitles.rubric).sort(), section).toEqual(
			payload.practice.map((p: { id: string }) => p.id).sort(),
		);
		expect(Object.keys(meta.practiceTitles.code).sort(), section).toEqual(
			payload.exercises.map((e: { id: string }) => e.id).sort(),
		);
		expect(Object.keys(meta.unitTitles).sort(), section).toEqual(
			payload.units.map((u: { id: string }) => u.id).sort(),
		);
	}
});

test("payload ids match authoring source (parity, no curriculum cut)", async () => {
	const load = async (rel: string) =>
		// Authoring modules under content/ (test-only import).
		await import(`../content/${rel}`);
	const sections: Array<{
		id: string;
		content: string;
		rubrics?: [string, string];
		rubricsInContent?: string;
		exercisesKey?: string;
	}> = [
		{ id: "system-design", content: "study/system-design/content", rubrics: ["study/system-design/rubrics", "SYSTEM_DESIGN_RUBRICS"] },
		{ id: "leadership", content: "study/leadership/content", rubrics: ["study/leadership/rubrics", "LEADERSHIP_RUBRICS"] },
		{ id: "ai-engineering", content: "study/ai-engineering/content", rubrics: ["study/ai-engineering/rubrics", "AI_RUBRICS"], exercisesKey: "AI_EXERCISES" },
		{ id: "gpu", content: "study/gpu/content", rubrics: ["study/gpu/rubrics", "GPU_RUBRICS"], exercisesKey: "GPU_EXERCISES" },
		{ id: "mobile", content: "study/mobile/content", rubrics: ["study/mobile/rubrics", "MOBILE_RUBRICS"], exercisesKey: "MOBILE_EXERCISES" },
		{ id: "reliability", content: "study/reliability/content", rubrics: ["study/reliability/rubrics", "RELIABILITY_RUBRICS"] },
		{ id: "agentic-engineering", content: "study/agentic-engineering/content", rubricsInContent: "AGENTIC_RUBRICS" },
		{ id: "agentic-platforms", content: "study/agentic-platforms/content", rubricsInContent: "PLATFORM_RUBRICS" },
		{ id: "distributed-deep", content: "study/distributed-deep/content", rubrics: ["study/distributed-deep/rubrics", "DISTRIBUTED_RUBRICS"], exercisesKey: "DISTRIBUTED_EXERCISES" },
	];
	const ids = (items: Array<{ id?: string; promptId?: string }>) =>
		items.map((i) => i.id ?? i.promptId);
	for (const section of sections) {
		const mod = await load(section.content);
		const { payload } = corpusFile(section.id);
		expect(ids(payload.units), section.id).toEqual(ids(mod.UNITS));
		expect(ids(payload.cards), section.id).toEqual(ids(mod.CARDS));
		expect(ids(payload.quiz), section.id).toEqual(ids(mod.QUIZ));
		expect(ids(payload.practice), section.id).toEqual(ids(mod.PRACTICE));
		const rubrics = section.rubricsInContent
			? mod[section.rubricsInContent]
			: (await load(section.rubrics![0]))[section.rubrics![1]];
		expect(ids(payload.rubrics), section.id).toEqual(ids(rubrics));
		expect(ids(payload.exercises), section.id).toEqual(
			section.exercisesKey ? ids(mod[section.exercisesKey]) : [],
		);
		// Full-content fingerprint: payload units hash equals
		// authoring units hash (serialization-identical).
		expect(sha256(JSON.stringify(payload.units)), section.id).toBe(
			sha256(JSON.stringify(mod.UNITS)),
		);
	}
	const dsa = await load("dsa/content");
	const { payload: dsaPayload } = corpusFile("dsa");
	expect(ids(dsaPayload.units)).toEqual(ids(dsa.DSA_UNITS));
	expect(ids(dsaPayload.cards)).toEqual(ids(dsa.DSA_FLASHCARDS));
	expect(ids(dsaPayload.quiz)).toEqual(ids(dsa.DSA_QUIZ));
	expect(ids(dsaPayload.exercises)).toEqual(ids(dsa.DSA_EXERCISES));
	const library = corpusFile("library").payload;
	const libTables = (await load("study/library-tables")).LIBRARY_TABLES;
	const libAssessment = await load("study/library-assessment");
	expect(Object.keys(library.tables).sort()).toEqual(
		Object.keys(libTables).sort(),
	);
	expect(ids(library.cards)).toEqual(ids(libAssessment.LIBRARY_CARDS));
	expect(ids(library.quiz)).toEqual(ids(libAssessment.LIBRARY_QUIZ));
	const platforms = corpusFile("gpu-platforms").payload;
	const platTables = (await load("study/gpu/platform-tables"))
		.GPU_PLATFORM_TABLES;
	const platAssessment = await load("study/gpu/platform-assessment");
	expect(Object.keys(platforms.tables).sort()).toEqual(
		Object.keys(platTables).sort(),
	);
	expect(ids(platforms.cards)).toEqual(ids(platAssessment.GPU_PLATFORM_CARDS));
	expect(ids(platforms.quiz)).toEqual(ids(platAssessment.GPU_PLATFORM_QUIZ));
});

test("corpus carries no server-only judge or scoring payload", () => {
	for (const name of Object.keys(STUDY_CONTENT_PIN.sections)) {
		const { text, payload } = corpusFile(name);
		// Hidden tests + reference solutions never leave the Worker.
		expect(text, name).not.toContain("referencePython");
		expect(text, name).not.toContain("referenceCpp");
		expect(text, name).not.toContain("expectedStdout");
		for (const exercise of payload.exercises ?? []) {
			expect(exercise, `${name}/${exercise.id}`).not.toHaveProperty("tests");
		}
	}
});

test("runtime code never imports curriculum authoring", () => {
	const walk = (dir: string): string[] =>
		readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
			const path = join(dir, entry.name);
			return entry.isDirectory() ? walk(path) : [path];
		});
	const offenders: string[] = [];
	for (const file of walk(join(process.cwd(), "src"))) {
		if (!/\.(ts|tsx)$/.test(file)) continue;
		// citation-groups is test/script-only gate wiring, never
		// imported by runtime code (asserted below).
		if (file.endsWith("src/lib/study/citation-groups.ts")) continue;
		const text = readFileSync(file, "utf8");
		if (/from\s+['"][^'"]*\/content\/(?:study|dsa)\//.test(text)) {
			offenders.push(file);
		}
		if (
			text.startsWith("'use client'") &&
			/from\s+['"]@\/lib\/(?:content-store|study\/content-data)['"]/.test(text)
		) {
			offenders.push(`${file} (client content-store import)`);
		}
		// Server-only payloads: exercises-server only via the
		// exercise registry (judge route), rubric-scoring only via
		// the rubric registry (state handler).
		if (
			/exercises-server/.test(text) &&
			!file.endsWith("src/lib/study/exercise-registry.ts") &&
			!file.endsWith("src/lib/study/content-data.ts")
		) {
			offenders.push(`${file} (exercises-server import)`);
		}
		if (
			/from\s+['"][^'"]*rubric-scoring['"]/.test(text) &&
			!file.endsWith("src/lib/study/rubric-registry.ts")
		) {
			offenders.push(`${file} (rubric-scoring import)`);
		}
		if (/from\s+['"][^'"]*citation-groups['"]/.test(text)) {
			offenders.push(`${file} (citation-groups runtime import)`);
		}
	}
	expect(offenders).toEqual([]);
	// Raw corpus guard wiring stays in place.
	expect(readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8")).toContain(
		'"/study-content/*"',
	);
	expect(readFileSync(join(process.cwd(), "src/middleware.ts"), "utf8")).toContain(
		"'/study-content/:path*'",
	);
});

test("raw study corpus JSON is never served publicly", async ({ request }) => {
	for (const host of ["study.paulpan.net", "localhost:3100"]) {
		for (const name of ["dsa", "system-design", "library"]) {
			const raw = await request.get(`${ORIGIN}/study-content/${name}.json`, {
				headers: { host },
			});
			expect(raw.status(), `${host} /study-content/${name}.json`).toBe(404);
		}
	}
});
