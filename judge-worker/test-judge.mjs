// Local verification: boots server.js on a scratch port, submits cases,
// asserts verdicts. Run: node test-judge.mjs   (needs g++, python3, node)
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const PORT = 18099;
const base = `http://127.0.0.1:${PORT}`;
const server = spawn("node", [path.join(dir, "server.js")], {
  env: { ...process.env, PORT: String(PORT) }, stdio: ["ignore", "pipe", "pipe"],
});
server.stdout.on("data", (d) => process.stdout.write(`[server] ${d}`));
server.stderr.on("data", (d) => process.stderr.write(`[server] ${d}`));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitHealth() {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(`${base}/health`); if (r.ok) return await r.json(); } catch {}
    await sleep(100);
  }
  throw new Error("server did not become healthy");
}
async function judge(body) {
  const r = await fetch(`${base}/judge`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return { status: r.status, json: await r.json() };
}

let pass = 0, fail = 0;
function check(name, cond, detail) {
  if (cond) { pass++; console.log(`PASS ${name}`); }
  else { fail++; console.log(`FAIL ${name}: ${JSON.stringify(detail)}`); }
}
const sumTests = [
  { stdin: "1 2\n", expectedStdout: "3" },
  { stdin: "10\n20\n", expectedStdout: "30\n" },
];

try {
  const health = await waitHealth();
  check("health", health.ok === true && health.contractVersion === 2 &&
    health.modes.includes("run") && health.modes.includes("check"), health);

  const py = "import sys\na,b=map(int,sys.stdin.read().split())\nprint(a+b)\n";
  let r = await judge({ language: "python", source: py, tests: sumTests, timeLimitMs: 2000, memoryLimitMb: 256 });
  check("python accepted (multi-test)", r.json.verdict === "accepted" && r.json.results.length === 2, r.json);

  r = await judge({ language: "python", source: "print(42)\n", tests: sumTests });
  check("python wrong-answer", r.json.verdict === "wrong-answer", r.json);

  r = await judge({ language: "python", source: "while True: pass\n", tests: [sumTests[0]], timeLimitMs: 500 });
  check("python time-limit", r.json.verdict === "time-limit" && r.json.results[0].runtimeMs >= 400, r.json);

  r = await judge({ language: "python", source: "def broken(:\n", tests: [sumTests[0]] });
  check("python compile-error", r.json.verdict === "compile-error" && !!r.json.compileOutput, r.json);

  r = await judge({ language: "python", source: "raise ValueError('boom')\n", tests: [sumTests[0]] });
  check("python runtime-error", r.json.verdict === "runtime-error" && r.json.results[0].exitCode !== 0, r.json);

  const cpp = "#include <bits/stdc++.h>\nusing namespace std;\nint main(){long long a,b;if(!(cin>>a>>b))return 0;cout<<a+b<<\"\\n\";}\n";
  r = await judge({ language: "cpp", source: cpp, tests: sumTests });
  check("cpp accepted", r.json.verdict === "accepted", r.json);

  r = await judge({ language: "cpp", source: "int main( { return 0; }\n", tests: [sumTests[0]] });
  check("cpp compile-error", r.json.verdict === "compile-error" && !!r.json.compileOutput, r.json);

  r = await judge({ language: "cpp", source: "int main(){while(true){}}\n", tests: [sumTests[0]], timeLimitMs: 500 });
  check("cpp time-limit", r.json.verdict === "time-limit", r.json);

  r = await judge({ language: "cpp", source: "int main(){int* p=nullptr; return *p;}\n", tests: [sumTests[0]] });
  check("cpp runtime-error (segfault)", r.json.verdict === "runtime-error", r.json);

  const js = "const d=require('fs').readFileSync(0,'utf8').trim().split(/\\s+/).map(Number);console.log(d[0]+d[1]);\n";
  r = await judge({ language: "javascript", source: js, tests: sumTests });
  check("javascript accepted", r.json.verdict === "accepted", r.json);

  r = await judge({ language: "javascript", source: "console.log(1 2)\n", tests: [sumTests[0]] });
  check("javascript compile-error", r.json.verdict === "compile-error", r.json);

  // whitespace-insensitive comparison + output flood cap + bad request
  r = await judge({ language: "python", source: "print('1   2\\n3')\n",
    tests: [{ stdin: "", expectedStdout: "1 2 3" }] });
  check("token comparison ignores whitespace layout", r.json.verdict === "accepted", r.json);

  r = await judge({ language: "python", source: "while True: print('x'*10000)\n",
    tests: [{ stdin: "", expectedStdout: "" }], timeLimitMs: 5000 });
  check("output flood -> runtime-error, bounded preview",
    r.json.verdict === "runtime-error" && r.json.results[0].stdoutPreview.length < 3000, r.json.results?.[0]);

  r = await judge({ language: "rust", source: "fn main(){}", tests: [sumTests[0]] });
  check("invalid language -> 400 judge-error", r.status === 400 && r.json.verdict === "judge-error", r);

  // ---- contract v2: run / check / first-failure disclosure ----
  r = await judge({ mode: "run", language: "python", source: py, stdin: "40 2\n" });
  check("run ok with stdout", r.json.mode === "run" && r.json.status === "ok" &&
    r.json.stdout.trim() === "42" && r.json.exitCode === 0, r.json);

  r = await judge({ mode: "run", language: "python", source: "import sys; print(sys.stdin.read().upper())", stdin: "abc" });
  check("run custom stdin", r.json.status === "ok" && r.json.stdout.includes("ABC"), r.json);

  r = await judge({ mode: "run", language: "cpp", source: "int main( { return 0; }\n", stdin: "" });
  check("run compile-error diagnostics", r.json.status === "compile-error" && !!r.json.compileOutput, r.json);

  r = await judge({ mode: "run", language: "python", source: "raise ValueError('boom')\n", stdin: "" });
  check("run runtime-error stderr+exit", r.json.status === "runtime-error" &&
    r.json.stderr.includes("boom") && r.json.exitCode !== 0, r.json);

  r = await judge({ mode: "run", language: "python", source: "while True: pass\n", stdin: "", timeLimitMs: 500 });
  check("run time-limit", r.json.status === "time-limit", r.json);

  r = await judge({ mode: "check", language: "cpp", source: cpp });
  check("check ok", r.json.mode === "check" && r.json.ok === true, r.json);

  r = await judge({ mode: "check", language: "python", source: "def broken(:\n" });
  check("check compile-error", r.json.ok === false && !!r.json.compileOutput, r.json);

  r = await judge({ mode: "bogus", language: "python", source: py });
  check("invalid mode -> 400", r.status === 400, r);

  // first failing wrong-answer test disclosed exactly once, capped
  r = await judge({ language: "python", source: "print(42)\n", tests: sumTests });
  check("submit firstFailure disclosed", r.json.firstFailure?.index === 0 &&
    r.json.firstFailure.stdin === sumTests[0].stdin &&
    r.json.firstFailure.expectedStdout === sumTests[0].expectedStdout &&
    r.json.firstFailure.actualStdout.trim() === "42", r.json);

  r = await judge({ mode: "submit", language: "python", source: py, tests: sumTests });
  check("accepted has no firstFailure", r.json.verdict === "accepted" && r.json.firstFailure === null, r.json);

  const bigExpected = "x ".repeat(5000);
  r = await judge({ language: "python", source: "print('y')\n",
    tests: [{ stdin: "z".repeat(6000), expectedStdout: bigExpected }] });
  check("firstFailure caps + truncation flags",
    r.json.firstFailure.stdin.length === 4000 && r.json.firstFailure.stdinTruncated === true &&
    r.json.firstFailure.expectedStdout.length === 4000 && r.json.firstFailure.expectedTruncated === true,
    { len: r.json.firstFailure?.stdin.length });

  // Go compiles with -trimpath against the (optional) seeded cache.
  if (spawnSync("go", ["version"]).status === 0) {
    r = await judge({ mode: "run", language: "go",
      source: 'package main\nimport "fmt"\nfunc main() { fmt.Println(7) }\n', stdin: "" });
    check("go run ok", r.json.status === "ok" && r.json.stdout.trim() === "7", r.json);
  }
} finally {
  server.kill("SIGTERM");
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
