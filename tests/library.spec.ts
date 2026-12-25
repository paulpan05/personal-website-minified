import { expect, test } from "@playwright/test";
import {
	parseGpuPlatformKey,
	parseLibraryKey,
} from "../src/lib/study/lecture-logic";
import {
	GPU_PLATFORMS,
	gpuPlatformFileUrl,
} from "../src/lib/study/gpu/platforms";
import {
	LIBRARY_FAMILIES,
	LIBRARY_LANGUAGES,
	isLibraryLanguage,
	libraryFamiliesForUnit,
	libraryFamily,
	libraryFileUrl,
} from "../src/lib/study/library";
import { LIBRARY_TABLES } from "../src/lib/study/library-tables";
import { isDraftKind } from "../src/lib/study/draft-logic";
import { DSA_UNITS } from "../src/lib/dsa/content";

// Language library: API whitelist, family structure, reference
// tables. Node-only (handler auth/Range shared with lecture route;
// see lectures.spec.ts). Per-language video metadata is server-side
// (R2 sidecars via /api/video-metadata; video-metadata.spec.ts) —
// no repo manifest to assert here.

test("library key whitelist accepts family/language/six files", () => {
	for (const language of LIBRARY_LANGUAGES) {
		for (const file of [
			"short.mp4",
			"deep.mp4",
			"short.vtt",
			"deep.vtt",
			"short-transcript.md",
			"deep-transcript.md",
		]) {
			const parsed = parseLibraryKey("heaps-priority-queues", language, file);
			expect(parsed?.key).toBe(
				`library/heaps-priority-queues/${language}/${file}`,
			);
		}
	}
	expect(
		parseLibraryKey("heaps-priority-queues", "cpp", "short.mp4")?.contentType,
	).toBe("video/mp4");
	expect(
		parseLibraryKey("heaps-priority-queues", "go", "deep.vtt")?.contentType,
	).toContain("text/vtt");
});

test("library key whitelist rejects traversal and unknowns", () => {
	expect(parseLibraryKey("../secret", "cpp", "short.mp4")).toBeNull();
	expect(parseLibraryKey("a/b", "cpp", "short.mp4")).toBeNull();
	expect(parseLibraryKey("a.b", "cpp", "short.mp4")).toBeNull();
	expect(parseLibraryKey("", "cpp", "short.mp4")).toBeNull();
	expect(parseLibraryKey("-leading-dash", "cpp", "short.mp4")).toBeNull();
	expect(parseLibraryKey("UPPER", "cpp", "short.mp4")).toBeNull();
	expect(parseLibraryKey("heaps-priority-queues", "rust", "short.mp4")).toBeNull();
	expect(parseLibraryKey("heaps-priority-queues", "C++", "short.mp4")).toBeNull();
	expect(parseLibraryKey("heaps-priority-queues", "", "short.mp4")).toBeNull();
	expect(
		parseLibraryKey("heaps-priority-queues", "cpp", "short.mp4.bak"),
	).toBeNull();
	expect(
		parseLibraryKey("heaps-priority-queues", "cpp", "..%2fshort.mp4"),
	).toBeNull();
	expect(
		parseLibraryKey("heaps-priority-queues", "cpp", "reference-table.json"),
	).toBeNull();
});

test("families: unique ids, related units exist in DSA curriculum", () => {
	const ids = LIBRARY_FAMILIES.map((f) => f.id);
	expect(new Set(ids).size).toBe(ids.length);
	const unitIds = new Set(DSA_UNITS.map((u) => u.id));
	for (const family of LIBRARY_FAMILIES) {
		expect(family.id).toMatch(/^[a-z0-9][a-z0-9-]*$/);
		expect(family.title.length).toBeGreaterThan(0);
		expect(family.blurb.length).toBeGreaterThan(0);
		expect(family.relatedUnits.length).toBeGreaterThan(0);
		for (const unitId of family.relatedUnits) {
			expect(unitIds.has(unitId), `${family.id} -> ${unitId}`).toBe(true);
		}
	}
	expect(libraryFamily("heaps-priority-queues")?.title).toContain("Heaps");
	expect(libraryFamily("nope")).toBeNull();
	expect(
		libraryFamiliesForUnit("heaps-priority-queues").map((f) => f.id),
	).toContain("heaps-priority-queues");
});

test("reference tables: known families/languages, shape sane", () => {
	for (const [familyId, byLanguage] of Object.entries(LIBRARY_TABLES)) {
		expect(libraryFamily(familyId), familyId).not.toBeNull();
		for (const [language, table] of Object.entries(byLanguage)) {
			expect(isLibraryLanguage(language), `${familyId}/${language}`).toBe(true);
			expect(table, `${familyId}/${language}`).toBeTruthy();
			expect(table?.entry.imports.length).toBeGreaterThan(0);
			expect(table?.entry.constructions.length).toBeGreaterThan(0);
			expect(table?.entry.operations.length).toBeGreaterThan(0);
			expect(table?.entry.internals.length).toBeGreaterThan(0);
			for (const row of [
				...(table?.entry.constructions ?? []),
				...(table?.entry.operations ?? []),
				...(table?.entry.internals ?? []),
			]) {
				expect(row.op.length).toBeGreaterThan(0);
				expect(row.guarantee.length).toBeGreaterThan(0);
			}
		}
	}
});

test("library urls and draft kinds", () => {
	expect(libraryFileUrl("heaps-priority-queues", "python", "short.mp4")).toBe(
		"/api/library/heaps-priority-queues/python/short.mp4",
	);
	expect(isDraftKind("library-prefs")).toBe(false);
	expect(isLibraryLanguage("javascript")).toBe(true);
	expect(isLibraryLanguage("rust")).toBe(false);
});

test("gpu platform key whitelist accepts family/platform/six files, rejects unknowns", () => {
	for (const platform of GPU_PLATFORMS) {
		for (const file of [
			"short.mp4",
			"deep.mp4",
			"short.vtt",
			"deep.vtt",
			"short-transcript.md",
			"deep-transcript.md",
		]) {
			const parsed = parseGpuPlatformKey("device-queue-setup", platform, file);
			expect(parsed?.key).toBe(
				`gpu-platforms/device-queue-setup/${platform}/${file}`,
			);
		}
	}
	expect(parseGpuPlatformKey("../secret", "cuda", "short.mp4")).toBeNull();
	expect(parseGpuPlatformKey("device-queue-setup", "sycl", "short.mp4")).toBeNull();
	expect(parseGpuPlatformKey("device-queue-setup", "cuda", "metadata.json")).toBeNull();
	expect(
		gpuPlatformFileUrl("atomics", "webgpu", "short.mp4"),
	).toBe("/api/gpu-platform/atomics/webgpu/short.mp4");
});
