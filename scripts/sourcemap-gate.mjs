#!/usr/bin/env node
// Sourcemap-size gate for the temporary upload_source_maps:false
// unblock in wrangler.jsonc (Jan 1, 2027).
//
// Deploy validation rejects encoded sourcemaps over 60 MiB
// (Cloudflare API code 10021; main c9df8a9 received 79,976 KiB).
// Sourcemap upload is disabled only until content externalization
// (externalize-everything to R2/static assets) shrinks the bundle.
// Re-enable criterion: this gate passes — a forced-sourcemap
// dry-run bundle measures under 55 MiB of .map output (headroom
// under the 60 MiB encoded limit) — then remove
// "upload_source_maps": false from wrangler.jsonc.
//
// Usage:
//   node scripts/sourcemap-gate.mjs [--warn] [--outdir <dir>]
// Default: runs `wrangler deploy --dry-run --upload-source-maps`
// into a temp outdir (forcing maps on regardless of config, so the
// would-be upload size is measured even while disabled), sums the
// .map files, exits 1 above the threshold. --warn exits 0.
// --outdir measures an existing wrangler outdir instead of running
// wrangler (must have been produced with --upload-source-maps).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LIMIT_KIB = 60 * 1024; // Cloudflare encoded-sourcemap limit
const THRESHOLD_KIB = 55 * 1024; // re-enable bar: headroom under limit

const args = process.argv.slice(2);
const warnOnly = args.includes("--warn");
const outdirFlag = args.indexOf("--outdir");
let outdir = outdirFlag >= 0 ? args[outdirFlag + 1] : null;

if (!outdir) {
	outdir = mkdtempSync(join(tmpdir(), "sourcemap-gate-"));
	console.log(`Running wrangler dry-run bundle into ${outdir} ...`);
	const out = execFileSync(
		"npx",
		[
			"wrangler",
			"deploy",
			"--dry-run",
			"--upload-source-maps",
			"--outdir",
			outdir,
		],
		{ encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
	);
	const total = out.match(/Total Upload:.*$/m);
	if (total) console.log(total[0]);
}

let mapBytes = 0;
let mapFiles = 0;
const walk = (dir) => {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) walk(path);
		else if (entry.name.endsWith(".map")) {
			mapBytes += statSync(path).size;
			mapFiles += 1;
		}
	}
};
walk(outdir);

const mapKiB = mapBytes / 1024;
console.log(
	`Sourcemaps: ${mapFiles} .map file(s), ${mapKiB.toFixed(2)} KiB ` +
		`(${(mapKiB / 1024).toFixed(2)} MiB); limit ${LIMIT_KIB} KiB, ` +
		`re-enable threshold ${THRESHOLD_KIB} KiB.`,
);
if (mapFiles === 0) {
	console.error(
		"FAIL: no .map files measured — outdir was not produced with " +
			"--upload-source-maps, so this proves nothing.",
	);
	process.exit(warnOnly ? 0 : 1);
}
if (mapKiB > THRESHOLD_KIB) {
	console.error(
		"FAIL: sourcemaps still too large to re-enable upload; " +
			"keep upload_source_maps:false until externalization " +
			"brings this under the threshold.",
	);
	process.exit(warnOnly ? 0 : 1);
}
console.log(
	"PASS: sourcemaps fit with headroom; remove " +
		'"upload_source_maps": false from wrangler.jsonc.',
);
