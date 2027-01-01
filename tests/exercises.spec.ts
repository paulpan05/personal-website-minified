import { expect, test } from "@playwright/test";
import { DSA_EXERCISES } from "../content/dsa/content";
import { DSA_EXERCISES_SERVER } from "../src/lib/dsa/exercises-server";
import { AI_EXERCISES } from "../content/study/ai-engineering/exercises";
import { AI_EXERCISES_SERVER } from "../src/lib/study/ai-engineering/exercises-server";
import { GPU_EXERCISES } from "../content/study/gpu/exercises";
import { GPU_EXERCISES_SERVER } from "../src/lib/study/gpu/exercises-server";
import { MOBILE_EXERCISES } from "../content/study/mobile/exercises";
import { MOBILE_EXERCISES_SERVER } from "../src/lib/study/mobile/exercises-server";
import { DISTRIBUTED_EXERCISES } from "../content/study/distributed-deep/exercises";
import { DISTRIBUTED_EXERCISES_SERVER } from "../src/lib/study/distributed-deep/exercises-server";
import { snippetVerificationLabel } from "../src/lib/study/library";
import { LIBRARY_TABLES } from "../content/study/library-tables";

// Dec 30, 2026 external-audit Batch C (F-49..F-56): exercise spec
// determinacy. Reference execution itself is covered by
// scripts/verify-exercise-references.mjs (Python + C++ references
// against sample + hidden tests); these tests pin the spec text and
// sample/test agreement so the ambiguities cannot regress silently.

const SECTIONS = [
	["dsa", DSA_EXERCISES, DSA_EXERCISES_SERVER],
	["ai-engineering", AI_EXERCISES, AI_EXERCISES_SERVER],
	["gpu", GPU_EXERCISES, GPU_EXERCISES_SERVER],
	["mobile", MOBILE_EXERCISES, MOBILE_EXERCISES_SERVER],
	["distributed-deep", DISTRIBUTED_EXERCISES, DISTRIBUTED_EXERCISES_SERVER],
] as const;

function exercise(id: string) {
	for (const [, publics] of SECTIONS) {
		const found = publics.find((e) => e.id === id);
		if (found) return found;
	}
	throw new Error(`unknown exercise ${id}`);
}

test("every sample is also a hidden test with the same expected output", () => {
	for (const [section, publics, servers] of SECTIONS) {
		for (const pub of publics) {
			const server = servers.find((e) => e.id === pub.id);
			expect(server, `${section}/${pub.id} server data`).toBeTruthy();
			const match = server?.tests.find((t) => t.stdin === pub.sampleInput);
			expect(match, `${section}/${pub.id} sample in hidden tests`).toBeTruthy();
			expect(match?.expectedStdout).toBe(pub.sampleOutput);
		}
	}
});

test("F-50: formerly degenerate DSA samples are non-degenerate", () => {
	const samples: Record<string, string> = {
		"dsa-ex-doubling-ledger": "5\n",
		"dsa-ex-loop-census": "10\n",
		"dsa-ex-cov-binary-counter": "10\n",
		"dsa-ex-cov-btree-bounds": "2 2\n",
		"dsa-ex-queens-census": "4\n",
	};
	for (const [id, sampleInput] of Object.entries(samples)) {
		expect(exercise(id).sampleInput, id).toBe(sampleInput);
	}
});

test("F-49: DSA edge contracts are explicit and distinguishable", () => {
	const negative = exercise("dsa-ex-negative-roads");
	expect(negative.statement).toContain("INF");
	expect(negative.statement).not.toContain("-1 for unreachable");
	expect(negative.outputFormat).toContain("INF");

	const btree = exercise("dsa-ex-cov-btree-bounds");
	expect(btree.statement).toContain("h = 0");
	expect(btree.statement).toContain("never empty");

	const counter = exercise("dsa-ex-cov-binary-counter");
	expect(counter.statement).toContain("n = 0");

	const combination = exercise("dsa-ex-cov-combination-census");
	expect(combination.statement).toContain("EMPTY");
	expect(combination.statement).not.toContain("empty line");

	const merge = exercise("dsa-ex-merge-two-chains");
	expect(merge.statement).toContain("suffix a");
	expect(merge.sampleOutput).toContain("1a");
});

test("F-56: worst-case DSA bounds are tightened to feasible limits", () => {
	expect(exercise("dsa-ex-list-workbench").constraints.join(" ")).toContain(
		"q <= 5000",
	);
	expect(exercise("dsa-ex-cov-probing-table").constraints.join(" ")).toContain(
		"q <= 4000",
	);
});

test("F-51: ANN sample bounds and directedness agree with the reference", () => {
	const ann = exercise("ai-ex-ann-recall");
	expect(ann.statement).toContain("directed graph");
	expect(ann.statement).not.toContain("undirected");
	expect(ann.constraints.join(" ")).toContain("ef may exceed N");
	// Sample: N=4, ef=10 must be inside the stated bound.
	expect(ann.sampleInput).toContain("1 2 10 0");
});

test("F-52: GPU hint, sector straddle, softmax bound, rounding rule", () => {
	const tiled = exercise("gpu-ex-tiled-matmul-traffic");
	expect(tiled.hints.join(" ")).toContain("tile/4");
	expect(tiled.hints.join(" ")).not.toContain("verify:");

	const transaction = exercise("gpu-ex-transaction-counting");
	expect(transaction.statement).toContain("straddles a sector boundary");
	expect(transaction.statement).toContain("offset 31");

	const softmax = exercise("gpu-ex-online-softmax-attention");
	expect(softmax.constraints.join(" ")).toContain("n * d <= 1000000");

	const ring = exercise("gpu-ex-ring-allreduce-cost");
	expect(ring.statement).toContain("overriding the tree formula");

	for (const id of [
		"gpu-ex-roofline-verdict",
		"gpu-ex-occupancy-calculator",
		"gpu-ex-tiled-matmul-traffic",
		"gpu-ex-online-softmax-attention",
		"gpu-ex-ring-allreduce-cost",
		"ai-ex-transformer-arithmetic",
		"ai-ex-zero-memory-accounting",
		"ai-ex-precision-checkpoint-arithmetic",
		"ai-ex-speculative-quantization",
		"ai-ex-ann-recall",
		"ai-ex-tpu-xla-arithmetic",
	]) {
		expect(exercise(id).outputFormat, id).toContain("half-to-even");
	}
});

test("F-53: Mobile sync, migration, and image-sizing edges are specified", () => {
	const sync = exercise("mobile-ex-sync-conflict");
	expect(sync.statement).toContain("placeholder");
	expect(sync.statement).toContain("later update in input order wins");
	expect(sync.statement).toContain("negative");
	expect(sync.statement).toContain("two tombstones never conflict");

	const migration = exercise("mobile-ex-schema-migration");
	expect(migration.statement).toContain("9223372036854775807");
	expect(migration.statement).toContain("must not overflow");

	const image = exercise("mobile-ex-image-sizing");
	expect(image.statement).toContain("S stays 1");
	expect(image.statement).toContain("never upscales");
});

test("F-54: Paxos subsets, LSM sample, Percolator conflict priority", () => {
	const paxos = exercise("distributed-ex-paxos-simulation");
	expect(paxos.statement).toContain("subset");
	expect(paxos.sampleInput).toContain("PREPARE 1 alpha 0,1");
	expect(paxos.sampleOutput).toContain("PARTIAL");
	expect(paxos.statement).toContain("0 and -");

	const lsm = exercise("distributed-ex-lsm-engine");
	expect(lsm.sampleOutput).toContain("probes=2");
	expect(lsm.hints.join(" ")).toContain("raw counters");

	const percolator = exercise("distributed-ex-percolator-txn");
	expect(percolator.statement).toContain("first offending key");
});

test("F-55: library snippet labels are plain, top-level, and filename-free", () => {
	let unverified = 0;
	let verified = 0;
	for (const family of Object.values(LIBRARY_TABLES)) {
		for (const table of Object.values(family)) {
			if (!table) continue;
			const label = snippetVerificationLabel(table);
			expect(label, `${table.family}/${table.language}`).toBeTruthy();
			expect(label?.text).not.toContain("snippets/");
			expect(label?.text).not.toContain("NOT EXECUTED");
			const rawUnverified = /not executed/i.test(
				table.snippetVerification ?? "",
			);
			expect(label?.unverified).toBe(rawUnverified);
			if (rawUnverified) {
				unverified += 1;
				expect(label?.text).toContain("Unverified snippets");
				expect(["java", "go", "Java", "Go"]).toContain(table.language);
			} else {
				verified += 1;
			}
		}
	}
	// All 15 Java + all 15 Go tables are unverified; the rest executed.
	expect(unverified).toBe(30);
	expect(verified).toBe(45);
});
