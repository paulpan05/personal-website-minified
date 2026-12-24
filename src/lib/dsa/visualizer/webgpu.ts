// Scale-mode WebGPU kernels: bitonic sort, prefix sum (scan), histogram.
// Raw WebGPU/WGSL, no dependencies. Minimal local types instead of
// @webgpu/types so no dependency is added for three kernels.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;

export const BITONIC_WGSL = `
struct Params { j: u32, k: u32, n: u32, pad: u32 }
@group(0) @binding(0) var<storage, read_write> data: array<u32>;
@group(0) @binding(1) var<uniform> params: Params;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.n) { return; }
  let partner = i ^ params.j;
  if (partner <= i) { return; }
  let ascending = (i & params.k) == 0u;
  let a = data[i];
  let b = data[partner];
  if ((ascending && a > b) || (!ascending && a < b)) {
    data[i] = b;
    data[partner] = a;
  }
}`;

export const SCAN_BLOCK_WGSL = `
struct Params { n: u32, pad0: u32, pad1: u32, pad2: u32 }
@group(0) @binding(0) var<storage, read_write> data: array<u32>;
@group(0) @binding(1) var<storage, read_write> blockSums: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
var<workgroup> tile: array<u32, 256>;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3<u32>,
        @builtin(local_invocation_id) lid: vec3<u32>,
        @builtin(workgroup_id) wid: vec3<u32>) {
  let i = gid.x;
  tile[lid.x] = select(0u, data[i], i < params.n);
  workgroupBarrier();
  // Hillis-Steele inclusive scan within the block.
  var offset = 1u;
  while (offset < 256u) {
    var v = tile[lid.x];
    if (lid.x >= offset) { v += tile[lid.x - offset]; }
    workgroupBarrier();
    tile[lid.x] = v;
    workgroupBarrier();
    offset <<= 1u;
  }
  if (i < params.n) { data[i] = tile[lid.x]; }
  if (lid.x == 255u) { blockSums[wid.x] = tile[255]; }
}`;

export const SCAN_ADD_WGSL = `
struct Params { n: u32, pad0: u32, pad1: u32, pad2: u32 }
@group(0) @binding(0) var<storage, read_write> data: array<u32>;
@group(0) @binding(1) var<storage, read> blockOffsets: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.n) { return; }
  data[i] += blockOffsets[i / 256u];
}`;

export const HISTOGRAM_WGSL = `
struct Params { n: u32, pad0: u32, pad1: u32, pad2: u32 }
@group(0) @binding(0) var<storage, read> data: array<u32>;
@group(0) @binding(1) var<storage, read_write> bins: array<atomic<u32>, 256>;
@group(0) @binding(2) var<uniform> params: Params;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.n) { return; }
  atomicAdd(&bins[data[i] % 256u], 1u);
}`;

export type ScaleKernel = "bitonic-sort" | "prefix-sum" | "histogram";
export const SCALE_KERNELS: { id: ScaleKernel; title: string; wgsl: string; note: string }[] = [
  { id: "bitonic-sort", title: "Bitonic sort", wgsl: BITONIC_WGSL,
    note: "Chosen over radix sort for correctness transparency: every pass is the same compare-exchange network, verified element-for-element against a CPU sort. O(n log² n) comparisons, fully parallel per stage." },
  { id: "prefix-sum", title: "Prefix sum (scan)", wgsl: SCAN_BLOCK_WGSL + "\n\n" + SCAN_ADD_WGSL,
    note: "Block Hillis–Steele scan, then block offsets added back. The block-sum prefix (≤4096 values at 1M) is computed on CPU between the two GPU passes — labeled, not hidden." },
  { id: "histogram", title: "Histogram (256 bins)", wgsl: HISTOGRAM_WGSL,
    note: "Global atomic increments: simple and exact, contention-bound — the measured throughput shows what atomics cost." },
];

export interface AdapterInfo {
  vendor: string; architecture: string; description: string;
  maxBufferSize: number; maxWorkgroupSizeX: number;
  timestampQuery: boolean; shaderF16: boolean;
}

export interface ScaleResult {
  kernel: ScaleKernel; n: number; seed: number; ok: boolean; detail: string;
  gpuMedianMs: number; cpuMs: number; runsMs: number[];
  throughput: string; sample: number[]; bins?: number[];
}

/** A result may only display for the exact run parameters that produced it. */
export function resultMatchesSelection(
  result: ScaleResult, kernel: ScaleKernel, n: number, seed: number,
): boolean {
  return result.kernel === kernel && result.n === n && result.seed === seed;
}

/** Heading derived from the result's own parameters, never current selection. */
export function scaleResultHeading(result: ScaleResult): string {
  const title = SCALE_KERNELS.find((k) => k.id === result.kernel)?.title ?? result.kernel;
  return `${result.ok ? "✓ Verified" : "✗ Verification failed"} — ${title}, n=${result.n.toLocaleString()}, seed=${result.seed}`;
}

/** Accurate next-step advice per failure class (no blanket "smaller n"). */
export function scaleErrorAdvice(error: unknown): string {
  const msg = error instanceof Error ? error.message : String(error);
  if (msg === "cancelled") return "Run cancelled between iterations.";
  if (/consumed|requestDevice|device.*lost|lost.*device/i.test(msg))
    return `GPU run failed: ${msg}. The GPU device was lost or unavailable — Run again to re-acquire it.`;
  if (/out of memory|oom|buffer.*(size|too large)|maxBufferSize|allocation/i.test(msg))
    return `GPU run failed: ${msg}. Try a smaller n, then Run again.`;
  return `GPU run failed: ${msg}. Run again; if it persists, reload the page.`;
}

const STORAGE = 0x0080, COPY_SRC = 0x0004, COPY_DST = 0x0008, MAP_READ = 0x0001, UNIFORM = 0x0040;

function adapterInfo(adapter: Any): AdapterInfo {
  const info = adapter.info ?? {};
  return {
    vendor: info.vendor || "not exposed",
    architecture: info.architecture || "not exposed",
    description: info.description || "not exposed",
    maxBufferSize: adapter.limits?.maxBufferSize ?? 0,
    maxWorkgroupSizeX: adapter.limits?.maxComputeWorkgroupSizeX ?? 0,
    timestampQuery: adapter.features?.has?.("timestamp-query") ?? false,
    shaderF16: adapter.features?.has?.("shader-f16") ?? false,
  };
}

/**
 * Owns the adapter/device lifecycle for Scale mode.
 *
 * A GPUAdapter is consumed by requestDevice() in Chrome: a second
 * requestDevice() on the same adapter throws. So the adapter is
 * probed once for info, the device is created once and reused across
 * runs, and only a lost device triggers re-requesting adapter+device.
 * Concurrent getDevice() calls share one in-flight acquisition.
 */
export class GpuDeviceManager {
  private gpuProvider: () => Any;
  private adapter: Any = null;
  private info: AdapterInfo | null = null;
  private device: Any = null;
  private pending: Promise<Any> | null = null;

  constructor(gpuProvider: () => Any = () => (navigator as Any).gpu) {
    this.gpuProvider = gpuProvider;
  }

  /** Probe adapter info without consuming the adapter. */
  async probe(): Promise<{ info: AdapterInfo } | { error: string }> {
    if (this.info) return { info: this.info };
    const gpu = this.gpuProvider();
    if (!gpu) return { error: "WebGPU is not available in this browser (navigator.gpu is missing). Scale mode requires WebGPU; Learn mode works without it." };
    const adapter = await gpu.requestAdapter();
    if (!adapter) return { error: "No WebGPU adapter was returned by this browser/device. Scale mode requires a GPU adapter; Learn mode works without it." };
    this.adapter = adapter;
    this.info = adapterInfo(adapter);
    return { info: this.info };
  }

  /** The shared device, created once; re-acquired only after loss. */
  async getDevice(): Promise<Any> {
    if (this.device) return this.device;
    if (this.pending) return this.pending;
    this.pending = (async () => {
      const probed = await this.probe();
      if ("error" in probed) throw new Error(probed.error);
      const device = await this.adapter.requestDevice();
      this.device = device;
      // A lost device (and its consumed adapter) must not be reused:
      // the next getDevice() re-requests adapter + device.
      device.lost?.then(() => {
        if (this.device === device) {
          this.device = null; this.adapter = null; this.info = null;
        }
      }).catch(() => { /* lost promise itself never rejects per spec */ });
      return device;
    })();
    try {
      return await this.pending;
    } finally {
      this.pending = null;
    }
  }

  /** Drop cached adapter/device after a device-class failure. */
  invalidate(): void {
    this.device = null; this.adapter = null; this.info = null; this.pending = null;
  }
}

function seededData(n: number, seed: number, modulus: number): Uint32Array {
  let s = seed >>> 0; const out = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    s = (s + 0x6d2b79f5) >>> 0; let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    out[i] = ((t ^ (t >>> 14)) >>> 0) % modulus;
  }
  return out;
}

// Pipelines are cached per device: the device now outlives a single
// run, so recompiling shaders every iteration would be waste.
const pipelineCache = new WeakMap<object, Map<string, Any>>();
function pipelineFor(device: Any, code: string): Any {
  let byCode = pipelineCache.get(device);
  if (!byCode) { byCode = new Map(); pipelineCache.set(device, byCode); }
  let pipe = byCode.get(code);
  if (!pipe) {
    pipe = device.createComputePipeline({
      layout: "auto", compute: { module: device.createShaderModule({ code }), entryPoint: "main" },
    });
    byCode.set(code, pipe);
  }
  return pipe;
}

async function runOnce(device: Any, kernel: ScaleKernel, input: Uint32Array): Promise<Uint32Array> {
  const n = input.length;
  const bytes = n * 4;
  // The device is reused across runs, so every buffer created here is
  // destroyed before returning (previously device.destroy() hid this).
  const buffers: Any[] = [];
  const makeBuffer = (desc: Any) => {
    const b = device.createBuffer(desc);
    buffers.push(b);
    return b;
  };
  try {
  const dataBuf = makeBuffer({ size: bytes, usage: STORAGE | COPY_SRC | COPY_DST });
  device.queue.writeBuffer(dataBuf, 0, input);
  const uniform = (vals: number[]) => {
    const b = makeBuffer({ size: 16, usage: UNIFORM | COPY_DST });
    device.queue.writeBuffer(b, 0, new Uint32Array(vals));
    return b;
  };
  const pipeline = (code: string) => pipelineFor(device, code);
  const dispatch = (pipe: Any, entries: Any[], groups: number) => {
    const enc = device.createCommandEncoder();
    const pass = enc.beginComputePass();
    pass.setPipeline(pipe);
    pass.setBindGroup(0, device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries }));
    pass.dispatchWorkgroups(groups);
    pass.end();
    device.queue.submit([enc.finish()]);
  };
  const groups = Math.ceil(n / 256);
  let outBuf = dataBuf, outLen = n;

  if (kernel === "bitonic-sort") {
    const pipe = pipeline(BITONIC_WGSL);
    for (let k = 2; k <= n; k <<= 1)
      for (let j = k >> 1; j > 0; j >>= 1)
        dispatch(pipe, [
          { binding: 0, resource: { buffer: dataBuf } },
          { binding: 1, resource: { buffer: uniform([j, k, n, 0]) } },
        ], groups);
  } else if (kernel === "prefix-sum") {
    const blocks = groups;
    const sumsBuf = makeBuffer({ size: blocks * 4, usage: STORAGE | COPY_SRC | COPY_DST });
    dispatch(pipeline(SCAN_BLOCK_WGSL), [
      { binding: 0, resource: { buffer: dataBuf } },
      { binding: 1, resource: { buffer: sumsBuf } },
      { binding: 2, resource: { buffer: uniform([n, 0, 0, 0]) } },
    ], groups);
    const sums = await readBuffer(device, sumsBuf, blocks);
    const offsets = new Uint32Array(blocks);
    for (let i = 1; i < blocks; i++) offsets[i] = offsets[i - 1] + sums[i - 1];
    const offBuf = makeBuffer({ size: blocks * 4, usage: STORAGE | COPY_DST });
    device.queue.writeBuffer(offBuf, 0, offsets);
    dispatch(pipeline(SCAN_ADD_WGSL), [
      { binding: 0, resource: { buffer: dataBuf } },
      { binding: 1, resource: { buffer: offBuf } },
      { binding: 2, resource: { buffer: uniform([n, 0, 0, 0]) } },
    ], groups);
  } else {
    const binsBuf = makeBuffer({ size: 256 * 4, usage: STORAGE | COPY_SRC | COPY_DST });
    dispatch(pipeline(HISTOGRAM_WGSL), [
      { binding: 0, resource: { buffer: dataBuf } },
      { binding: 1, resource: { buffer: binsBuf } },
      { binding: 2, resource: { buffer: uniform([n, 0, 0, 0]) } },
    ], groups);
    outBuf = binsBuf; outLen = 256;
  }
  return await readBuffer(device, outBuf, outLen);
  } finally {
    for (const b of buffers) b.destroy?.();
  }
}

async function readBuffer(device: Any, buf: Any, len: number): Promise<Uint32Array> {
  const staging = device.createBuffer({ size: len * 4, usage: MAP_READ | COPY_DST });
  const enc = device.createCommandEncoder();
  enc.copyBufferToBuffer(buf, 0, staging, 0, len * 4);
  device.queue.submit([enc.finish()]);
  await staging.mapAsync(MAP_READ);
  const out = new Uint32Array(staging.getMappedRange().slice(0));
  staging.unmap();
  staging.destroy?.();
  return out;
}

/**
 * Run one kernel on an already-acquired device (see GpuDeviceManager).
 * The device is NOT destroyed here: it is shared across runs.
 */
export async function runScale(
  device: Any, kernel: ScaleKernel, n: number, seed: number,
  isCancelled: () => boolean,
): Promise<ScaleResult> {
  {
    const modulus = kernel === "prefix-sum" ? 4 : 1_000_000;
    const input = seededData(n, seed, modulus);
    // CPU reference (timed once; it is the correctness oracle).
    const cpuStart = performance.now();
    let expected: Uint32Array;
    if (kernel === "bitonic-sort") expected = Uint32Array.from(input).sort();
    else if (kernel === "prefix-sum") {
      expected = new Uint32Array(n); let acc = 0;
      for (let i = 0; i < n; i++) { acc += input[i]; expected[i] = acc; }
    } else {
      expected = new Uint32Array(256);
      for (const v of input) expected[v % 256]++;
    }
    const cpuMs = performance.now() - cpuStart;

    await runOnce(device, kernel, input); // warmup, excluded
    const runs: number[] = []; let got: Uint32Array | null = null;
    for (let r = 0; r < 5; r++) {
      if (isCancelled()) throw new Error("cancelled");
      const t0 = performance.now();
      got = await runOnce(device, kernel, input);
      runs.push(performance.now() - t0);
    }
    const sorted = [...runs].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    // Full element-for-element verification at every size.
    let ok = got !== null && got.length === expected.length;
    let firstBad = -1;
    if (ok && got) for (let i = 0; i < expected.length; i++)
      if (got[i] !== expected[i]) { ok = false; firstBad = i; break; }
    const perSec = n / (median / 1000);
    return {
      kernel, n, seed, ok,
      detail: ok
        ? `Verified element-for-element against CPU reference (${expected.length.toLocaleString()} values).`
        : `MISMATCH at index ${firstBad}: GPU=${got?.[firstBad]} CPU=${expected[firstBad]}. Speed is not reported as a result for wrong output.`,
      gpuMedianMs: median, cpuMs, runsMs: runs,
      throughput: ok ? `${(perSec / 1e6).toFixed(1)}M elements/sec (n / median wall time)` : "—",
      sample: got ? Array.from(got.slice(0, 48)) : [],
      bins: kernel === "histogram" && got ? Array.from(got) : undefined,
    };
  }
}
