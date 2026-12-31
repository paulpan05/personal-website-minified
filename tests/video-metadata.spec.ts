import { expect, test } from "@playwright/test";
import {
	addSidecarToMetadata,
	EMPTY_VIDEO_METADATA,
	lecturesFor,
	lectureCountsLine,
	lectureTierCounts,
	flattenLectureMap,
	gpuPlatformLecturesFor,
	libraryLecturesFor,
	normalizeVideoMetadata,
	parseMetadataKey,
	sanitizeTierInfo,
	type VideoMetadata,
} from "../src/lib/study/lectures";

// Server-side video metadata: R2 metadata.json sidecars aggregated
// by GET /api/video-metadata. Unit tests cover key parsing,
// sidecar validation, normalization, and selectors; browser tests
// mock the API (no R2 binding locally) and assert the player /
// library / empty states are driven by the fetched aggregate.

const ORIGIN = "http://127.0.0.1:3100";

function tier(durationSec: number) {
	return {
		durationSec,
		sizeBytes: 12345,
		chapters: [
			{ atSec: 0, title: "Intro chapter" },
			{ atSec: 60, title: "Second chapter" },
		],
		video: "short.mp4",
		captions: "short.vtt",
		transcript: "short-transcript.md",
		updatedAt: "2026-12-23T00:00:00Z",
	};
}

const FIXTURE: VideoMetadata = {
	version: 1,
	generatedAt: "2026-12-23T00:00:00Z",
	lectures: {
		"system-design": {},
		leadership: {},
		"ai-engineering": {},
		gpu: {},
		mobile: {},
		reliability: {},
		"agentic-engineering": {},
		"agentic-platforms": {},
		"distributed-deep": {},
		dsa: {
			"complexity-amortized": { short: tier(535), deep: tier(890) },
		},
	},
	gpuPlatforms: {
		"device-queue-setup": {
			cuda: { short: tier(410), deep: tier(700) },
		},
	},
	library: {
		"heaps-priority-queues": {
			cpp: { short: tier(502), deep: tier(864) },
		},
	},
};

test("hub lecture counts derive from metadata tiers", () => {
	expect(lectureTierCounts(undefined)).toEqual({ entries: 0, short: 0, deep: 0 });
	expect(lectureCountsLine(lectureTierCounts({}))).toBeNull();
	const counts = lectureTierCounts({
		a: { short: tier(100) },
		b: { short: tier(100), deep: tier(200) },
		c: { deep: tier(200) },
		d: {},
	});
	expect(counts).toEqual({ entries: 3, short: 2, deep: 2 });
	expect(lectureCountsLine(counts)).toBe(
		"Lecture videos uploaded: 2 short · 2 deep-dive",
	);
	expect(
		lectureTierCounts(flattenLectureMap(FIXTURE.library)),
	).toEqual({ entries: 1, short: 1, deep: 1 });
});

test("sidecar key parsing: identity from key, unknowns rejected", () => {
	expect(parseMetadataKey("lectures/dsa/hash-tables/metadata.json")).toEqual({
		kind: "lecture",
		section: "dsa",
		unitId: "hash-tables",
		key: "lectures/dsa/hash-tables/metadata.json",
	});
	expect(
		parseMetadataKey("library/heaps-priority-queues/cpp/metadata.json"),
	).toEqual({
		kind: "library",
		family: "heaps-priority-queues",
		language: "cpp",
		key: "library/heaps-priority-queues/cpp/metadata.json",
	});
	expect(
		parseMetadataKey("gpu-platforms/device-queue-setup/cuda/metadata.json"),
	).toEqual({
		kind: "gpu-platform",
		family: "device-queue-setup",
		platform: "cuda",
		key: "gpu-platforms/device-queue-setup/cuda/metadata.json",
	});
	for (const key of [
		"lectures/dsa/hash-tables/short.mp4",
		"lectures/bogus/hash-tables/metadata.json",
		"lectures/dsa/../metadata.json",
		"library/heaps-priority-queues/rust/metadata.json",
		"library/../cpp/metadata.json",
		"gpu-platforms/device-queue-setup/sycl/metadata.json",
		"gpu-platforms/../cuda/metadata.json",
		"metadata.json",
		"lectures/dsa/hash-tables/extra/metadata.json",
	]) {
		expect(parseMetadataKey(key), key).toBeNull();
	}
});

test("tier sanitization: positive duration required, chapters clamped", () => {
	expect(sanitizeTierInfo({ durationSec: 0 }, "short")).toBeNull();
	expect(sanitizeTierInfo({ durationSec: -5 }, "short")).toBeNull();
	expect(sanitizeTierInfo({ durationSec: "535" }, "short")).toBeNull();
	expect(sanitizeTierInfo(null, "short")).toBeNull();
	const info = sanitizeTierInfo(
		{
			durationSec: 535.4,
			sizeBytes: 99.6,
			chapters: [
				{ atSec: 600, title: "past end" },
				{ atSec: 60, title: "Second" },
				{ atSec: 0, title: "First" },
				{ atSec: -1, title: "negative" },
				{ atSec: 30, title: "  " },
			],
			video: "../evil.mp4",
		},
		"short",
	);
	expect(info?.durationSec).toBe(535);
	expect(info?.sizeBytes).toBe(100);
	expect(info?.chapters).toEqual([
		{ atSec: 0, title: "First" },
		{ atSec: 60, title: "Second" },
	]);
	// Unsafe file names fall back to the canonical tier names.
	expect(info?.video).toBe("short.mp4");
	expect(info?.captions).toBe("short.vtt");
	expect(info?.transcript).toBe("short-transcript.md");
});

test("sidecars fold into the aggregate under their key identity", () => {
	const metadata: VideoMetadata = {
		version: 1,
		generatedAt: null,
		lectures: { "system-design": {}, dsa: {}, leadership: {}, "ai-engineering": {}, gpu: {}, mobile: {}, reliability: {}, "agentic-engineering": {}, "agentic-platforms": {}, "distributed-deep": {} },
		library: {},
		gpuPlatforms: {},
	};
	const location = parseMetadataKey("lectures/dsa/hash-tables/metadata.json");
	expect(location).not.toBeNull();
	// Body claims a different unit; the key wins.
	expect(
		addSidecarToMetadata(metadata, location!, {
			version: 1,
			kind: "lecture",
			section: "system-design",
			unitId: "ddia-tradeoffs",
			tiers: { short: tier(527) },
		}),
	).toBe(true);
	expect(lecturesFor(metadata, "dsa", "hash-tables")?.short?.durationSec).toBe(527);
	expect(lecturesFor(metadata, "system-design", "ddia-tradeoffs")).toBeNull();
	// Invalid bodies are dropped, not fatal.
	expect(addSidecarToMetadata(metadata, location!, { tiers: {} })).toBe(false);
	expect(addSidecarToMetadata(metadata, location!, "garbage")).toBe(false);
	expect(lecturesFor(metadata, "dsa", "hash-tables")?.short?.durationSec).toBe(527);
});

test("normalize: garbage becomes empty, valid aggregate round-trips", () => {
	expect(normalizeVideoMetadata(null)).toEqual(EMPTY_VIDEO_METADATA);
	expect(normalizeVideoMetadata("nope").lectures.dsa).toEqual({});
	const normalized = normalizeVideoMetadata({
		...FIXTURE,
		lectures: {
			...FIXTURE.lectures,
			dsa: {
				...FIXTURE.lectures.dsa,
				"bad unit!": { short: tier(10) },
				"no-duration": { short: { durationSec: 0 } },
			},
		},
	});
	expect(
		lecturesFor(normalized, "dsa", "complexity-amortized")?.deep?.durationSec,
	).toBe(890);
	expect(lecturesFor(normalized, "dsa", "no-such-unit")).toBeNull();
	expect(lecturesFor(normalized, "system-design", "complexity-amortized")).toBeNull();
	expect(
		libraryLecturesFor(normalized, "heaps-priority-queues", "cpp")?.short
			?.durationSec,
	).toBe(502);
	expect(libraryLecturesFor(normalized, "heaps-priority-queues", "go")).toBeNull();
	expect(libraryLecturesFor(null, "heaps-priority-queues", "cpp")).toBeNull();
	expect(lecturesFor(undefined, "dsa", "complexity-amortized")).toBeNull();
});

async function mockMetadata(
	page: import("@playwright/test").Page,
	body: unknown,
) {
	await page.route("**/api/video-metadata", (route) =>
		route.fulfill({
			status: 200,
			contentType: "application/json",
			body: JSON.stringify(body),
		}),
	);
}

test("library + unit player render from fetched metadata", async ({ page }) => {
	test.setTimeout(120_000);
	await mockMetadata(page, FIXTURE);
	await page.goto(`${ORIGIN}/library`);
	// Heaps/C++ durations come from the aggregate; absent units
	// render the generating state.
	await expect(page.getByText("Short 8:22 · Deep-dive 14:24")).toBeVisible({ timeout: 15_000 });
	await expect(page.getByText("generating").first()).toBeVisible({ timeout: 15_000 });

	await page.goto(
		`${ORIGIN}/library?family=heaps-priority-queues&language=cpp`,
	);
	await expect(page.getByRole("button", { name: /Short · 8:22/ })).toBeVisible({ timeout: 15_000 });
	await expect(page.getByRole("button", { name: /Intro chapter/ })).toBeVisible({ timeout: 15_000 });

	await page.goto(`${ORIGIN}/dsa?tab=learn&unit=complexity-amortized`);
	await expect(page.getByRole("button", { name: /Short · 8:55/ })).toBeVisible({ timeout: 15_000 });
	await expect(page.getByRole("button", { name: /Deep-dive · 14:50/ })).toBeVisible({ timeout: 15_000 });
	await expect(page.getByRole("button", { name: /Second chapter/ })).toBeVisible({ timeout: 15_000 });
});

test("absent metadata renders graceful empty states", async ({ page }) => {
	test.setTimeout(120_000);
	await mockMetadata(page, EMPTY_VIDEO_METADATA);
	await page.goto(`${ORIGIN}/library?family=heaps-priority-queues&language=cpp`);
	await expect(page.getByText(/still generating/)).toBeVisible({ timeout: 15_000 });
	await page.goto(`${ORIGIN}/dsa?tab=learn&unit=complexity-amortized`);
	await expect(page.getByText(/not available yet/)).toBeVisible({ timeout: 15_000 });
});

test("metadata API: public on study hosts, 404 on main hosts", async ({
	request,
}) => {
	// Locally there is no R2 binding, so 503 with the empty shape —
	// never 401 (signed-out allowed like content).
	const res = await request.get(`${ORIGIN}/api/video-metadata`);
	expect([200, 503]).toContain(res.status());
	const body = await res.json();
	expect(body.version).toBe(1);
	expect(body.lectures).toBeTruthy();
	expect(body.library).toBeTruthy();
	const main = await request.get(`${ORIGIN}/api/video-metadata`, {
		headers: { host: "paulpan.net" },
		maxRedirects: 0,
	});
	expect(main.status()).toBe(404);
});

test("gpu platform sidecars fold and select by family/platform", () => {
	expect(
		gpuPlatformLecturesFor(FIXTURE, "device-queue-setup", "cuda")?.short
			?.durationSec,
	).toBe(410);
	expect(gpuPlatformLecturesFor(FIXTURE, "device-queue-setup", "metal")).toBeNull();
	const metadata: VideoMetadata = {
		version: 1,
		generatedAt: null,
		lectures: { "system-design": {}, dsa: {}, leadership: {}, "ai-engineering": {}, gpu: {}, mobile: {}, reliability: {}, "agentic-engineering": {}, "agentic-platforms": {}, "distributed-deep": {} },
		library: {},
		gpuPlatforms: {},
	};
	const location = parseMetadataKey(
		"gpu-platforms/atomics/webgpu/metadata.json",
	);
	expect(location).not.toBeNull();
	expect(
		addSidecarToMetadata(metadata, location!, {
			version: 1,
			tiers: { short: tier(300) },
		}),
	).toBe(true);
	expect(
		gpuPlatformLecturesFor(metadata, "atomics", "webgpu")?.short?.durationSec,
	).toBe(300);
});
