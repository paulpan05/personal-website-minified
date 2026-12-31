// Code judge HTTP service. Node.js stdlib only, no dependencies.
// POST /judge  {mode?: "submit"|"run"|"check", language, source,
//               tests:[{stdin, expectedStdout}] (submit),
//               stdin (run), timeLimitMs, memoryLimitMb}
//               No mode = submit (contract v1, backward compatible).
// GET  /health -> {ok:true, languages:[...], modes:[...], contractVersion}
// See README.md for the full contract. The container is the sandbox boundary;
// this process only adds timeouts, output caps and rlimits on top.
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

const PORT = Number(process.env.PORT || 8080);
const MAX_BODY_BYTES = 1024 * 1024; // 1 MiB request body
const MAX_SOURCE_BYTES = 256 * 1024;
const MAX_TESTS = 50;
const MAX_IO_BYTES = 256 * 1024; // per-test stdin / expectedStdout
const OUTPUT_CAP_BYTES = 256 * 1024; // stdout/stderr collected per run
const PREVIEW_CHARS = 2000;
const COMPILE_OUTPUT_CHARS = 8000;
const DETAIL_CHARS = 4000; // first-failure / run output disclosure cap
const COMPILE_TIMEOUT_MS = 20000;
// Go links the stdlib on every submission; on a fractional-vCPU
// container it gets more headroom than the other compilers.
const GO_COMPILE_TIMEOUT_MS = 40000;
// Stdlib build cache baked into the image (root-owned, read-only).
const GOCACHE_SEED = process.env.JUDGE_GOCACHE_SEED || "/opt/gocache";
const MAX_CONCURRENT = Math.max(1, Number(process.env.JUDGE_MAX_CONCURRENT || 2));
const MAX_QUEUE = 8;
const HAS_PRLIMIT = fs.existsSync("/usr/bin/prlimit") || fs.existsSync("/bin/prlimit");

const LANGUAGES = ["cpp", "java", "python", "go", "javascript"];

// ---- concurrency gate -------------------------------------------------------
let running = 0;
const waiters = [];
function acquire() {
  if (running < MAX_CONCURRENT) { running++; return Promise.resolve(true); }
  if (waiters.length >= MAX_QUEUE) return Promise.resolve(false);
  return new Promise((resolve) => waiters.push(resolve));
}
function release() {
  const next = waiters.shift();
  if (next) next(true); // hand the slot directly over; `running` unchanged
  else running--;
}

// ---- process runner ---------------------------------------------------------
// Runs argv in its own process group, feeds stdin, caps output, kills the
// whole group on timeout or output overflow. Never uses a shell.
function runProcess(argv, { cwd, stdin = "", timeoutMs, env, rlimits }) {
  return new Promise((resolve) => {
    const started = Date.now();
    let cmd = argv[0], args = argv.slice(1);
    if (HAS_PRLIMIT && rlimits && rlimits.length) {
      cmd = "prlimit";
      args = [...rlimits, "--", ...argv];
    }
    let child;
    try {
      child = spawn(cmd, args, {
        cwd, env, detached: true, stdio: ["pipe", "pipe", "pipe"],
      });
    } catch (err) {
      resolve({ spawnError: String(err && err.message || err), runtimeMs: 0,
        stdout: "", stderr: "", exitCode: null, signal: null, timedOut: false, outputLimit: false });
      return;
    }
    let stdout = Buffer.alloc(0), stderr = Buffer.alloc(0);
    let timedOut = false, outputLimit = false, settled = false;
    const killGroup = () => {
      try { process.kill(-child.pid, "SIGKILL"); }
      catch { try { child.kill("SIGKILL"); } catch {} }
    };
    const timer = setTimeout(() => { timedOut = true; killGroup(); }, timeoutMs);
    const onData = (which) => (chunk) => {
      if (which === "out") stdout = Buffer.concat([stdout, chunk]);
      else stderr = Buffer.concat([stderr, chunk]);
      if (stdout.length > OUTPUT_CAP_BYTES || stderr.length > OUTPUT_CAP_BYTES) {
        outputLimit = true;
        stdout = stdout.subarray(0, OUTPUT_CAP_BYTES);
        stderr = stderr.subarray(0, OUTPUT_CAP_BYTES);
        killGroup();
      }
    };
    child.stdout.on("data", onData("out"));
    child.stderr.on("data", onData("err"));
    child.on("error", (err) => {
      if (settled) return; settled = true; clearTimeout(timer);
      resolve({ spawnError: String(err && err.message || err), runtimeMs: Date.now() - started,
        stdout: stdout.toString("utf8"), stderr: stderr.toString("utf8"),
        exitCode: null, signal: null, timedOut, outputLimit });
    });
    child.on("close", (exitCode, signal) => {
      if (settled) return; settled = true; clearTimeout(timer);
      resolve({ spawnError: null, runtimeMs: Date.now() - started,
        stdout: stdout.toString("utf8"), stderr: stderr.toString("utf8"),
        exitCode, signal, timedOut, outputLimit });
    });
    child.stdin.on("error", () => {}); // EPIPE if the program exits early
    child.stdin.end(stdin);
  });
}

// rlimits applied to *run* processes (not compilers, which legitimately need
// more). RLIMIT_AS is only safe for cpp/python: JVM/Go/Node reserve huge
// virtual address space, so those get runtime-level heap caps instead.
function runRlimits(language, timeLimitMs, memoryLimitMb) {
  const cpuSec = Math.max(1, Math.ceil(timeLimitMs / 1000) + 1);
  const limits = [
    `--cpu=${cpuSec}`,
    `--fsize=${16 * 1024 * 1024}`,
    "--nofile=256",
    "--nproc=256",
    "--core=0",
  ];
  if (language === "cpp") limits.push(`--as=${(memoryLimitMb + 64) * 1024 * 1024}`);
  if (language === "python") limits.push(`--as=${Math.max(memoryLimitMb * 2 + 256, 512) * 1024 * 1024}`);
  return limits;
}

function childEnv(dir) {
  return {
    PATH: process.env.PATH || "/usr/local/bin:/usr/bin:/bin",
    HOME: dir, TMPDIR: dir, LANG: "C.UTF-8", LC_ALL: "C.UTF-8",
    // Go build/run caches stay inside the per-submission dir.
    GOCACHE: path.join(dir, ".gocache"), GOPATH: path.join(dir, ".gopath"),
    GOPROXY: "off", GOTOOLCHAIN: "local", GO111MODULE: "off", CGO_ENABLED: "0",
  };
}

// ---- Go build cache ----------------------------------------------------------
// Without a warm cache every submission compiles the stdlib (17-21 s on
// the deployed instance, sometimes past the compile timeout). A shared
// writable cache would let one submission poison another's binary, so
// each submission gets its own GOCACHE whose entries are symlinks into
// the read-only seed: reads hit the prebuilt stdlib, writes stay private.
let seedListing;
function listSeed() {
  seedListing ??= (async () => {
    const out = [];
    const top = await fsp.readdir(GOCACHE_SEED).catch(() => []);
    for (const sub of top.filter((name) => /^[0-9a-f]{2}$/.test(name))) {
      out.push([sub, await fsp.readdir(path.join(GOCACHE_SEED, sub))]);
    }
    return out;
  })();
  return seedListing;
}

async function seedGoCache(cacheDir) {
  const listing = await listSeed();
  if (listing.length === 0) return;
  await fsp.mkdir(cacheDir, { recursive: true });
  await Promise.all(listing.map(async ([sub, files]) => {
    await fsp.mkdir(path.join(cacheDir, sub), { recursive: true });
    await Promise.all(files.map((file) =>
      fsp.symlink(path.join(GOCACHE_SEED, sub, file), path.join(cacheDir, sub, file))));
  }));
  // A fresh trim stamp: never try to trim the seeded entries.
  await fsp.writeFile(path.join(cacheDir, "trim.txt"), String(Math.floor(Date.now() / 1000)));
}

// ---- language definitions ---------------------------------------------------
// Java: source must define class `Main` (public or not) in Main.java.
// Go: single-file program, stdlib only (modules off, proxy off).
function languageSpec(language, memoryLimitMb) {
  switch (language) {
    case "cpp": return {
      file: "main.cpp",
      compile: ["g++", "-O2", "-std=c++17", "-o", "prog", "main.cpp"],
      run: ["./prog"],
    };
    case "java": return {
      file: "Main.java",
      compile: ["javac", "Main.java"],
      run: ["java", `-Xmx${memoryLimitMb}m`, "-XX:+UseSerialGC", "Main"],
    };
    case "python": return {
      file: "main.py",
      compile: ["python3", "-m", "py_compile", "main.py"],
      run: ["python3", "main.py"],
    };
    case "go": return {
      file: "main.go",
      // -trimpath must match the Dockerfile's stdlib prebuild, or
      // every cache entry misses.
      compile: ["go", "build", "-trimpath", "-buildvcs=false", "-o", "prog", "main.go"],
      compileTimeoutMs: GO_COMPILE_TIMEOUT_MS,
      prepare: (env) => seedGoCache(env.GOCACHE),
      run: ["./prog"],
      runEnv: { GOMEMLIMIT: `${memoryLimitMb}MiB` },
    };
    case "javascript": return {
      file: "main.js",
      compile: ["node", "--check", "main.js"],
      run: ["node", `--max-old-space-size=${memoryLimitMb}`, "main.js"],
    };
  }
}

// Whitespace-insensitive token comparison: split on any whitespace runs and
// compare token sequences exactly (so "1  2\n3" == "1 2 3", but "1.0" != "1").
function tokens(s) { return s.split(/\s+/).filter((t) => t.length > 0); }
function outputsMatch(actual, expected) {
  const a = tokens(actual), b = tokens(expected);
  return a.length === b.length && a.every((t, i) => t === b[i]);
}
const preview = (s) => (s.length > PREVIEW_CHARS ? s.slice(0, PREVIEW_CHARS) + "\n[truncated]" : s);

// ---- judging ----------------------------------------------------------------
const capDetail = (s) => ({
  text: s.length > DETAIL_CHARS ? s.slice(0, DETAIL_CHARS) : s,
  truncated: s.length > DETAIL_CHARS,
});

// Compile once in a fresh temp dir; caller runs tests / single run inside
// it via the callback, then the dir is removed.
async function withCompiled(input, fn) {
  const { language, source, memoryLimitMb } = input;
  const spec = languageSpec(language, memoryLimitMb);
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), "judge-"));
  const totalStart = Date.now();
  try {
    await fsp.writeFile(path.join(dir, spec.file), source, "utf8");
    const env = { ...childEnv(dir), ...(spec.runEnv || {}) };
    await spec.prepare?.(env);
    const comp = await runProcess(spec.compile, {
      cwd: dir, timeoutMs: spec.compileTimeoutMs ?? COMPILE_TIMEOUT_MS, env, rlimits: null,
    });
    const compileOutput = preview(
      (comp.stderr || comp.stdout || comp.spawnError || "").slice(0, COMPILE_OUTPUT_CHARS),
    );
    if (comp.spawnError || comp.timedOut || comp.exitCode !== 0) {
      return {
        compileError: true,
        compileOutput: comp.timedOut
          ? preview(compileOutput + "\n[judge: compilation timed out]")
          : compileOutput,
        totalRuntimeMs: Date.now() - totalStart,
      };
    }
    const out = await fn({ spec, dir, env });
    return { ...out, totalRuntimeMs: Date.now() - totalStart };
  } finally {
    await fsp.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

function runOnce(input, ctx, stdin) {
  return runProcess(ctx.spec.run, {
    cwd: ctx.dir, stdin, timeoutMs: input.timeLimitMs, env: ctx.env,
    rlimits: runRlimits(input.language, input.timeLimitMs, input.memoryLimitMb),
  });
}

function annotateStderr(r) {
  let stderrPreview = preview(r.stderr);
  if (r.outputLimit) stderrPreview = preview(stderrPreview + "\n[judge: output limit exceeded]");
  if (r.signal && !r.timedOut) stderrPreview = preview(stderrPreview + `\n[judge: killed by signal ${r.signal}]`);
  if (r.spawnError) stderrPreview = preview(`[judge: ${r.spawnError}]`);
  return stderrPreview;
}

async function judgeSubmit(input) {
  const { tests } = input;
  const out = await withCompiled(input, async (ctx) => {
    const results = [];
    let firstFailure = null;
    for (let i = 0; i < tests.length; i++) {
      const r = await runOnce(input, ctx, tests[i].stdin);
      let verdict;
      if (r.timedOut) verdict = "time-limit";
      else if (r.spawnError) verdict = "judge-error";
      else if (r.outputLimit) verdict = "runtime-error";
      else if (r.exitCode !== 0 || r.signal) verdict = "runtime-error";
      else verdict = outputsMatch(r.stdout, tests[i].expectedStdout) ? "accepted" : "wrong-answer";
      results.push({
        index: i, verdict, runtimeMs: r.runtimeMs,
        stdoutPreview: preview(r.stdout), stderrPreview: annotateStderr(r),
        exitCode: r.exitCode, signal: r.signal,
      });
      // Disclose exactly one failing test (the first wrong answer) so
      // the verdict is debuggable; later tests stay hidden.
      if (!firstFailure && verdict === "wrong-answer") {
        const stdin = capDetail(tests[i].stdin);
        const expected = capDetail(tests[i].expectedStdout);
        const actual = capDetail(r.stdout);
        firstFailure = {
          index: i, verdict,
          stdin: stdin.text, stdinTruncated: stdin.truncated,
          expectedStdout: expected.text, expectedTruncated: expected.truncated,
          actualStdout: actual.text, actualTruncated: actual.truncated,
        };
      }
    }
    const firstFail = results.find((r) => r.verdict !== "accepted");
    return {
      mode: "submit",
      verdict: firstFail ? firstFail.verdict : "accepted",
      results, firstFailure,
    };
  });
  if (out.compileError) {
    return { mode: "submit", verdict: "compile-error",
      compileOutput: out.compileOutput, results: [], firstFailure: null,
      totalRuntimeMs: out.totalRuntimeMs };
  }
  return out;
}

async function judgeRun(input) {
  const out = await withCompiled(input, async (ctx) => {
    const r = await runOnce(input, ctx, input.stdin);
    const status = r.timedOut ? "time-limit"
      : r.spawnError ? "judge-error"
      : (r.outputLimit || r.exitCode !== 0 || r.signal) ? "runtime-error"
      : "ok";
    const stdout = capDetail(r.stdout);
    const stderr = capDetail(annotateStderr(r));
    return {
      mode: "run", status, runtimeMs: r.runtimeMs,
      stdout: stdout.text, stdoutTruncated: stdout.truncated,
      stderr: stderr.text, stderrTruncated: stderr.truncated,
      exitCode: r.exitCode, signal: r.signal,
    };
  });
  if (out.compileError) {
    return { mode: "run", status: "compile-error",
      compileOutput: out.compileOutput, stdout: "", stderr: "",
      exitCode: null, signal: null, runtimeMs: out.totalRuntimeMs,
      totalRuntimeMs: out.totalRuntimeMs };
  }
  return out;
}

async function judgeCheck(input) {
  const out = await withCompiled(input, async () => ({ mode: "check", ok: true }));
  if (out.compileError) {
    return { mode: "check", ok: false, compileOutput: out.compileOutput,
      totalRuntimeMs: out.totalRuntimeMs };
  }
  return out;
}

const JUDGE_MODES = { submit: judgeSubmit, run: judgeRun, check: judgeCheck };

// ---- HTTP layer -------------------------------------------------------------
function validate(body) {
  const bad = (msg) => { const e = new Error(msg); e.status = 400; throw e; };
  if (!body || typeof body !== "object") bad("body must be a JSON object");
  const mode = body.mode ?? "submit"; // v1 clients send no mode
  if (!Object.hasOwn(JUDGE_MODES, mode)) bad("mode must be one of submit|run|check");
  if (!LANGUAGES.includes(body.language)) bad(`language must be one of ${LANGUAGES.join("|")}`);
  if (typeof body.source !== "string" || body.source.length === 0) bad("source must be a non-empty string");
  if (Buffer.byteLength(body.source) > MAX_SOURCE_BYTES) bad("source too large");
  let tests = [];
  if (mode === "submit") {
    if (!Array.isArray(body.tests) || body.tests.length < 1 || body.tests.length > MAX_TESTS)
      bad(`tests must be an array of 1..${MAX_TESTS}`);
    tests = body.tests.map((t, i) => {
      if (!t || typeof t !== "object") bad(`tests[${i}] must be an object`);
      const stdin = t.stdin ?? "", expectedStdout = t.expectedStdout ?? "";
      if (typeof stdin !== "string" || typeof expectedStdout !== "string")
        bad(`tests[${i}].stdin/expectedStdout must be strings`);
      if (Buffer.byteLength(stdin) > MAX_IO_BYTES || Buffer.byteLength(expectedStdout) > MAX_IO_BYTES)
        bad(`tests[${i}] stdin/expectedStdout too large`);
      return { stdin, expectedStdout };
    });
  }
  let stdin = "";
  if (mode === "run") {
    stdin = body.stdin ?? "";
    if (typeof stdin !== "string") bad("stdin must be a string");
    if (Buffer.byteLength(stdin) > MAX_IO_BYTES) bad("stdin too large");
  }
  const clamp = (v, dflt, lo, hi) =>
    Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : dflt;
  return {
    mode, language: body.language, source: body.source, tests, stdin,
    timeLimitMs: clamp(body.timeLimitMs, 2000, 100, 10000),
    memoryLimitMb: clamp(body.memoryLimitMb, 256, 16, 1024),
  };
}

function sendJson(res, status, obj) {
  const data = JSON.stringify(obj);
  res.writeHead(status, { "content-type": "application/json", "content-length": Buffer.byteLength(data) });
  res.end(data);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (req.method === "GET" && url.pathname === "/health") {
    return sendJson(res, 200, { ok: true, languages: LANGUAGES, modes: Object.keys(JUDGE_MODES), contractVersion: 2 });
  }
  if (req.method !== "POST" || url.pathname !== "/judge") {
    return sendJson(res, 404, { verdict: "judge-error", error: "not found" });
  }
  let size = 0; const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) return sendJson(res, 413, { verdict: "judge-error", error: "body too large" });
    chunks.push(chunk);
  }
  let input;
  try {
    input = validate(JSON.parse(Buffer.concat(chunks).toString("utf8")));
  } catch (err) {
    return sendJson(res, err.status || 400, { verdict: "judge-error", error: String(err.message || err) });
  }
  if (!(await acquire())) {
    return sendJson(res, 429, { verdict: "judge-error", error: "judge busy, retry" });
  }
  try {
    sendJson(res, 200, await JUDGE_MODES[input.mode](input));
  } catch (err) {
    console.error("judge failure:", err);
    sendJson(res, 500, { verdict: "judge-error", error: "internal judge error" });
  } finally {
    release();
  }
});

server.listen(PORT, "0.0.0.0", () => console.log(`judge listening on :${PORT} (prlimit=${HAS_PRLIMIT})`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
