import { expect, test } from "@playwright/test";
import { FAITHTECH_CONTENT_PIN, FAITHTECH_SECTIONS, FAITHTECH_SOURCES, FAITHTECH_SUMMARIES } from "../src/lib/faithtech/content";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { faithtechGateErrors } from "../src/lib/faithtech/gates";
import { parseFaithtechLectureKey } from "../src/lib/faithtech/lecture";
import { faithtechHomeHref, faithtechHostForMainHost, isAuthServingHost, isFaithTechHost, isFaithTechServingHost, mainSiteForHost } from "../src/lib/study/hosts";
import { publicSurfacesForHost } from "../src/lib/surfaces";

test("faithtech hosts pair by domain and guard both ways", () => {
  expect(faithtechHostForMainHost("paulpan.net")).toBe("faithtech.paulpan.net");
  expect(faithtechHostForMainHost("panpaul.com")).toBe("faithtech.panpaul.com");
  expect(isFaithTechHost("faithtech.panpaul.com")).toBe(true);
  expect(isFaithTechServingHost("paulpan.net")).toBe(false);
  expect(isFaithTechServingHost("study.paulpan.net")).toBe(false);
  expect(isFaithTechServingHost("localhost:3100")).toBe(true);
  expect(isAuthServingHost("faithtech.paulpan.net")).toBe(true);
  expect(faithtechHomeHref("faithtech.panpaul.com")).toBe("/");
  expect(faithtechHomeHref("localhost")).toBe("/faithtech");
  expect(mainSiteForHost("panpaul.com").faithtechHref).toBe("https://faithtech.panpaul.com");
  const surfaces = publicSurfacesForHost("panpaul.com");
  expect(surfaces.find((s) => s.label === "Faith Tech")?.href).toBe("https://faithtech.panpaul.com");
});

test("faithtech content counts are derived and gates pass with fixtures failing", () => {
  const FAITHTECH_UNITS = readdirSync(join(process.cwd(), "public/faithtech-content"))
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(readFileSync(join(process.cwd(), "public/faithtech-content", f), "utf8")))
    .sort((a: { section: number; id: string }, b: { section: number; id: string }) => a.section - b.section || a.id.localeCompare(b.id));
  expect(FAITHTECH_UNITS.length).toBe(FAITHTECH_SUMMARIES.length);
  expect(FAITHTECH_UNITS.filter((u) => u.accelerated).length).toBeGreaterThan(0);
  expect(new Set(FAITHTECH_UNITS.map((u) => u.id)).size).toBe(FAITHTECH_UNITS.length);
  expect(FAITHTECH_SECTIONS.length).toBe(new Set(FAITHTECH_UNITS.map((u) => u.section)).size);
  const sourceIds = new Set(FAITHTECH_SOURCES.map((s) => s.id));
  expect(faithtechGateErrors(FAITHTECH_UNITS, sourceIds)).toEqual([]);
  const mutated = JSON.parse(JSON.stringify(FAITHTECH_UNITS.slice(0, 2)));
  mutated[0].entry += " needs" + "-review";
  expect(faithtechGateErrors(mutated, sourceIds).length).toBeGreaterThan(0);
  // Claim-status labels in label position are rejected; ordinary prose
  // ("framing:" heading a colon phrase, bare settled/majority/contested)
  // passes. Mirrors scripts/faithtech-gates.mjs fixtures; both read
  // src/lib/faithtech/gate-patterns.json.
  const labelForms = [
    " Settled: the claim stands.",
    " [contested]",
    " (majority)",
    " status: framing",
    " The claim — settled.",
  ];
  for (const form of labelForms) {
    const m = JSON.parse(JSON.stringify(FAITHTECH_UNITS.slice(0, 2)));
    m[0].entry += form;
    expect(faithtechGateErrors(m, sourceIds).some((e) => e.includes("claim-status"))).toBe(true);
  }
  const proseForms = [
    " Design-ethics framing: ranking as a moral choice.",
    " The question was settled by the majority, though the reading remains contested in prose.",
    " The picture is not settled: a court held otherwise. The review must already have settled: who decides.",
  ];
  for (const form of proseForms) {
    const m = JSON.parse(JSON.stringify(FAITHTECH_UNITS.slice(0, 2)));
    m[0].entry += form;
    expect(faithtechGateErrors(m, sourceIds).some((e) => e.includes("claim-status"))).toBe(false);
  }
});

test("faithtech lecture keys are whitelisted under faithtech/ prefix", () => {
  const unit = FAITHTECH_SUMMARIES[0];
  expect(parseFaithtechLectureKey(unit.id, "short", "lecture.mp4")?.key).toBe(`faithtech/${unit.id}/short/lecture.mp4`);
  expect(parseFaithtechLectureKey(unit.id, "short", "../secret")).toBeNull();
  expect(parseFaithtechLectureKey("nope", "short", "lecture.mp4")).toBeNull();
});

test("faithtech externalized pin agrees and raw corpus 404s", async ({ request }) => {
  expect(FAITHTECH_CONTENT_PIN.counts.units).toBe(FAITHTECH_SUMMARIES.length);
  expect(FAITHTECH_CONTENT_PIN.counts.sections).toBe(FAITHTECH_SECTIONS.length);
  const origin = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
  const raw = await request.get(
    `${origin}/faithtech-content/${FAITHTECH_SECTIONS[0].slug}.json`,
  );
  expect(raw.status()).toBe(404);
});
