# Judge service

Stdlib-only Node.js HTTP server that compiles and runs untrusted submissions
inside a Cloudflare Container. Integration (wrangler config,
Worker-side client, deploy order, risks): `../docs/study.md`,
"Code judge" section.

## Run locally

```sh
node server.js            # PORT env, default 8080
node test-judge.mjs       # verification suite (needs g++, python3, node)
docker build -t judge .   # image used by Cloudflare Containers
```

## Contract

`GET /health` → `200 {"ok":true,"languages":[...],"modes":["submit","run","check"],"contractVersion":2}`

`POST /judge`:

```json
{
  "mode": "submit | run | check (optional, default submit = v1)",
  "language": "cpp | java | python | go | javascript",
  "source": "string (<= 256 KiB)",
  "tests": [{ "stdin": "string", "expectedStdout": "string" }],
  "stdin": "string (run mode only)",
  "timeLimitMs": 2000,
  "memoryLimitMb": 256
}
```

- `submit`: `tests` 1–50, each `stdin`/`expectedStdout` ≤ 256 KiB; body ≤ 1 MiB.
- `run`: single execution against `stdin`, returns stdout/stderr/exit/
  signal/runtime (each capped at 4000 chars + truncation flags), or
  compile diagnostics. Nothing is stored by the site.
- `check`: compile only; returns `{ok, compileOutput}`.
- Old (v1) site clients send no `mode` and keep working unchanged.
- `timeLimitMs` clamped to 100–10000 (default 2000), `memoryLimitMb` to
  16–1024 (default 256). Limits are per test; compilation has its own 20 s cap (Go: 40 s).
  The image prebuilds the Go stdlib into a read-only cache that each
  submission symlinks into its private `GOCACHE`.
- Java source must define class `Main`. Go is single-file, stdlib only.
- Output comparison is whitespace-insensitive token equality:
  `"1  2\n3"` matches `"1 2 3"`, but `"1.0"` does not match `"1"`.

Response `200`:

```json
{
  "verdict": "accepted | wrong-answer | time-limit | compile-error | runtime-error | judge-error",
  "compileOutput": "only on compile-error, <= ~8 KB",
  "results": [{
    "index": 0, "verdict": "...", "runtimeMs": 12,
    "stdoutPreview": "<= ~2 KB", "stderrPreview": "<= ~2 KB",
    "exitCode": 0, "signal": null
  }],
  "firstFailure": {
    "index": 0, "stdin": "...", "expectedStdout": "...",
    "actualStdout": "...", "stdinTruncated": false, "...": "..."
  },
  "totalRuntimeMs": 345
}
```

Overall `verdict` is the first failing test's verdict, else `accepted`.
All tests always run (no early exit). On a wrong answer, exactly one
failing test (the first) is disclosed in `firstFailure` — input,
expected, and actual output, each capped at 4000 chars with truncation
flags — so the verdict is debuggable; every other test stays hidden.
This is an accepted tradeoff for this study tool:
repeated submissions can enumerate tests one failure at a time. Errors: `400/413/429/500` with
`{"verdict":"judge-error","error":"..."}`; `429` means retry (queue full).

## How it runs code

Compile once (`g++ -O2 -std=c++17`, `javac`, `go build`; `py_compile` /
`node --check` syntax checks for Python/JS), then run each test in a fresh
per-submission temp dir that is deleted afterwards. Each run: own process
group (group-killed on timeout), stdin fed, stdout/stderr capped at 256 KiB
(exceeding → `runtime-error`), minimal env (no secrets), `prlimit` CPU /
file-size / fd / process-count caps, plus heap caps (`-Xmx`, Node
`--max-old-space-size`, Go `GOMEMLIMIT`, `RLIMIT_AS` for C++/Python).
Max 2 concurrent submissions per container (`JUDGE_MAX_CONCURRENT`), queue 8.

The container is the sandbox boundary — see the security notes in
`../docs/study.md`. The judge itself makes no network calls; keep
`enableInternet: false` on the container so submissions can't either.
