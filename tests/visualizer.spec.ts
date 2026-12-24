import { expect, test } from "@playwright/test";
import {
	binarySearchTrace,
	dijkstraTrace,
	heapTrace,
	mergesortTrace,
	parseCustomArray,
	presetArray,
	quicksortTrace,
	unionFindTrace,
	visualizersForUnit,
} from "../src/lib/dsa/visualizer/traces";
import {
	GpuDeviceManager,
	resultMatchesSelection,
	scaleErrorAdvice,
	scaleResultHeading,
	type ScaleResult,
} from "../src/lib/dsa/visualizer/webgpu";

const ORIGIN = "http://127.0.0.1:3100";
// Contended CI/VM: page loads can exceed the 30s default.
test.setTimeout(180_000);

test("learn traces end in correct states", () => {
	for (const preset of ["random", "sorted", "reverse", "duplicates"] as const) {
		const input = presetArray(preset, 42);
		const sorted = [...input].sort((a, b) => a - b);
		expect(quicksortTrace(input).at(-1)?.array, preset).toEqual(sorted);
		expect(mergesortTrace(input).at(-1)?.array, preset).toEqual(sorted);
	}
	// Binary search: found and not-found paths.
	const found = binarySearchTrace([8, 4, 12, 16], 12);
	expect(found.at(-1)?.message).toContain("Found 12");
	expect(binarySearchTrace([8, 4, 12, 16], 7).at(-1)?.message).toContain("not in the array");
	// Dijkstra final labels are the true shortest distances from A.
	const dij = dijkstraTrace().at(-1);
	expect(dij?.labels).toMatchObject({ A: "0", B: "3", C: "2", D: "8", E: "5", F: "9", G: "10" });
	// Heap property holds at the end; root is the max of what remains.
	const heap = heapTrace(presetArray("random", 7)).at(-1)?.array ?? [];
	for (let i = 0; i < heap.length; i++) {
		if (2 * i + 1 < heap.length) expect(heap[i]).toBeGreaterThanOrEqual(heap[2 * i + 1]);
		if (2 * i + 2 < heap.length) expect(heap[i]).toBeGreaterThanOrEqual(heap[2 * i + 2]);
	}
	// Union-find ends connected: every node reaches the same root.
	const uf = unionFindTrace().at(-1)?.parent ?? {};
	const root = (x: number): number => (uf[x] === x ? x : root(uf[x]));
	expect(new Set(Object.keys(uf).map((k) => root(Number(k)))).size).toBe(1);
	// Custom input validation.
	expect(parseCustomArray("9 3 7").values).toEqual([9, 3, 7]);
	expect(parseCustomArray("9 x").error).toBeTruthy();
	expect(parseCustomArray("9").error).toBeTruthy();
	// Unit deep-link mapping covers the committed algorithms.
	expect(visualizersForUnit("sorting").map((v) => v.id)).toEqual(["quicksort", "mergesort"]);
	expect(visualizersForUnit("shortest-paths").map((v) => v.id)).toEqual(["dijkstra"]);
});

test("visualize route serves on study hosts, 404s elsewhere", async ({ request }) => {
	for (const host of ["study.paulpan.net", "study.panpaul.com"]) {
		const res = await request.get(`${ORIGIN}/dsa/visualize/quicksort`, { headers: { host } });
		expect(res.status(), host).toBe(200);
		expect(await res.text(), host).toContain("Algorithm visualizer");
	}
	for (const host of ["paulpan.net", "panpaul.com", "cooking.paulpan.net", "cooking.panpaul.com"]) {
		const res = await request.get(`${ORIGIN}/dsa/visualize/quicksort`, {
			headers: { host },
			maxRedirects: 0,
		});
		expect(res.status(), host).toBe(404);
	}
	const bad = await request.get(`${ORIGIN}/dsa/visualize/nope`, {
		headers: { host: "study.paulpan.net" },
		maxRedirects: 0,
	});
	expect(bad.status()).toBe(404);
});

test("visualize tab: learn trace steps, scale mode honest about WebGPU", async ({ page }) => {
	await page.goto(`${ORIGIN}/dsa?tab=visualize&mode=learn&algo=dijkstra`);
	await expect(page.getByRole("heading", { name: /Visualize/ })).toBeVisible({ timeout: 60_000 });
	await expect(page.getByText(/Invariant:/)).toBeVisible();
	const before = await page.getByText(/step \d+ \//).textContent();
	await page.getByRole("button", { name: "Step →" }).click();
	await expect(page.getByText(/step \d+ \//)).not.toHaveText(before ?? "");
	// Return link to the unit in Learn.
	await expect(page.getByRole("link", { name: "Shortest paths" })).toHaveAttribute(
		"href",
		"/dsa?tab=learn&unit=shortest-paths",
	);
	// Scale mode: either a verified run at the smallest size or an
	// explicit WebGPU-required message — both are honest outcomes.
	await page.getByRole("tab", { name: /Scale/ }).click();
	const unsupported = page.getByText(/WebGPU is not available|No WebGPU adapter/);
	const runButton = page.getByRole("button", { name: /Run on GPU/ });
	await expect
		.poll(
			async () =>
				(await unsupported.isVisible().catch(() => false)) ||
				(await runButton.isEnabled().catch(() => false)),
			{ timeout: 30_000 },
		)
		.toBe(true);
	if (await runButton.isEnabled().catch(() => false)) {
		await page.getByLabel(/n/).selectOption("65536");
		await runButton.click();
		await expect(page.getByText(/Verified|Verification failed|GPU run failed/)).toBeVisible({
			timeout: 60_000,
		});
	}
});

test("learn unit detail deep-links into visualize", async ({ page }) => {
	await page.goto(`${ORIGIN}/dsa?tab=learn&unit=sorting`);
	const link = page.getByRole("link", { name: "Visualize: Quicksort" });
	await expect(link).toBeVisible({ timeout: 15_000 });
	await expect(link).toHaveAttribute("href", "/dsa?tab=visualize&mode=learn&algo=quicksort");
	await link.click();
	await expect(page.getByRole("button", { name: "Quicksort", exact: true })).toHaveAttribute(
		"aria-pressed",
		"true",
	);
});

// Regression (real-hardware, Dec 24): Chrome consumes a GPUAdapter on
// requestDevice, so a second run on a cached adapter threw
// 'adapter is "consumed"'. Headless Chromium here has no adapter, so
// the lifecycle is tested against a mock that enforces consumption.
test("scale device manager reuses one device across runs, re-acquires after loss", async () => {
	let adapters = 0;
	let devices = 0;
	let loseDevice: (() => void) | null = null;
	const gpu = {
		requestAdapter: async () => {
			adapters++;
			let consumed = false;
			return {
				info: { vendor: "mock", architecture: "mock-1" },
				limits: { maxBufferSize: 1024, maxComputeWorkgroupSizeX: 256 },
				features: new Set(["timestamp-query"]),
				requestDevice: async () => {
					if (consumed)
						throw new Error(
							'Failed to execute \'requestDevice\' on \'GPUAdapter\': adapter is "consumed"',
						);
					consumed = true;
					devices++;
					return {
						id: devices,
						lost: new Promise((resolve) => {
							loseDevice = () => resolve({ reason: "destroyed" });
						}),
					};
				},
			};
		},
	};
	const manager = new GpuDeviceManager(() => gpu);
	const probed = await manager.probe();
	expect("info" in probed && probed.info.vendor).toBe("mock");
	// Two consecutive runs (plus a concurrent pair) share one device.
	const first = await manager.getDevice();
	const second = await manager.getDevice();
	const [a, b] = await Promise.all([manager.getDevice(), manager.getDevice()]);
	expect(second).toBe(first);
	expect(a).toBe(first);
	expect(b).toBe(first);
	expect(adapters).toBe(1);
	expect(devices).toBe(1);
	// After device loss, the next run re-requests adapter + device.
	loseDevice!();
	await Promise.resolve();
	const third = await manager.getDevice();
	expect(third).not.toBe(first);
	expect(adapters).toBe(2);
	expect(devices).toBe(2);
	// Unsupported environments stay explicit.
	const noGpu = new GpuDeviceManager(() => undefined);
	const missing = await noGpu.probe();
	expect("error" in missing && missing.error).toContain("WebGPU is not available");
});

// Regression (real-hardware, Dec 24): switching kernel relabeled a
// stale verified result with the new kernel's name and old numbers.
test("scale result is bound to its run parameters", () => {
	const result: ScaleResult = {
		kernel: "bitonic-sort", n: 65536, seed: 42, ok: true, detail: "ok",
		gpuMedianMs: 5, cpuMs: 1, runsMs: [5], throughput: "x", sample: [1],
	};
	expect(resultMatchesSelection(result, "bitonic-sort", 65536, 42)).toBe(true);
	expect(resultMatchesSelection(result, "prefix-sum", 65536, 42)).toBe(false);
	expect(resultMatchesSelection(result, "bitonic-sort", 262144, 42)).toBe(false);
	expect(resultMatchesSelection(result, "bitonic-sort", 65536, 7)).toBe(false);
	const heading = scaleResultHeading(result);
	expect(heading).toContain("Bitonic sort");
	expect(heading).toContain("n=65,536");
	expect(heading).toContain("seed=42");
	expect(heading).not.toContain("Prefix sum");
	// Error advice is accurate per failure class.
	const consumed = scaleErrorAdvice(new Error('adapter is "consumed"'));
	expect(consumed).toContain("re-acquire");
	expect(consumed).not.toContain("smaller n");
	expect(scaleErrorAdvice(new Error("out of memory"))).toContain("smaller n");
	expect(scaleErrorAdvice(new Error("cancelled"))).toContain("cancelled");
});
