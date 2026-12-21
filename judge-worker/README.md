# Judge service

Stdlib-only Node.js HTTP server that compiles and runs untrusted submissions
inside a Cloudflare Container. Full integration report (wrangler config,
Worker-side client, risks): `../judge-report.md`.

## Run locally

```sh
node server.js            # PORT env, default 8080
node test-judge.mjs       # verification suite (needs g++, python3, node)
docker build -t judge .   # image used by Cloudflare Containers
```

## Contract

`GET /health` → `200 {"ok":true,"languages":["cpp","java","python","go","javascript"]}`

`POST /judge`:

```json
{
  "language": "cpp | java | python | go | javascript",
  "source": "string (<= 256 KiB)",
  "tests": [{ "stdin": "string", "expectedStdout": "string" }],
  "timeLimitMs": 2000,
  "memoryLimitMb": 256
}
```

- `tests`: 1–50; `stdin`/`expectedStdout` ≤ 256 KiB each; body ≤ 1 MiB.
- `timeLimitMs` clamped to 100–10000 (default 2000), `memoryLimitMb` to
  16–1024 (default 256). Limits are per test; compilation has its own 20 s cap.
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
    "stdoutPreview": "<= ~2 KB", "stderrPreview": "<= ~2 KB", "exitCode": 0
  }],
  "totalRuntimeMs": 345
}
```

Overall `verdict` is the first failing test's verdict, else `accepted`.
All tests always run (no early exit). Errors: `400/413/429/500` with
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
`../judge-report.md`. The judge itself makes no network calls; keep
`enableInternet: false` on the container so submissions can't either.
