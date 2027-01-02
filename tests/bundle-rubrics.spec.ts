import { expect, test } from "@playwright/test";
import { RUBRIC_SCORING } from "../src/lib/study/rubric-scoring";
import { SYSTEM_DESIGN_RUBRICS } from "../content/study/system-design/rubrics";
import { LEADERSHIP_RUBRICS } from "../content/study/leadership/rubrics";
import { AI_RUBRICS } from "../content/study/ai-engineering/rubrics";
import { GPU_RUBRICS } from "../content/study/gpu/rubrics";
import { MOBILE_RUBRICS } from "../content/study/mobile/rubrics";
import { RELIABILITY_RUBRICS } from "../content/study/reliability/rubrics";
import { DISTRIBUTED_RUBRICS } from "../content/study/distributed-deep/rubrics";
import { AGENTIC_RUBRICS } from "../content/study/agentic-engineering/content";
import { PLATFORM_RUBRICS } from "../content/study/agentic-platforms/content";
import { APOLOGETICS_UNITS } from "./apologetics-content";
const APOLOGETICS_RUBRICS = APOLOGETICS_UNITS.flatMap((u) => u.rubrics);
import { loadHistoryRubrics } from "../src/lib/history/rubrics";
import { loadLiteratureRubrics } from "../src/lib/literature/content";
import { loadArtRubrics } from "../src/lib/art/rubrics";
import { loadPhysicsRubrics } from "../src/lib/physics/rubrics";
import { readFileSync } from "node:fs";
import { join } from "node:path";
// Economics rubrics ship as static assets; read them directly.
const econRubrics = (nn: string): PromptRubric[] =>
  JSON.parse(
    readFileSync(
      join(process.cwd(), `public/economics-content/section-${nn}-rubrics.json`),
      "utf8",
    ),
  ).RUBRICS;
import type { PromptRubric } from "../src/lib/study/types";

/**
 * Bundle-size gate (Dec 31, 2026): /api/state scores from the
 * generated scoring-only projection (rubric-scoring.ts), never by
 * importing full surface content into the state-handler chunk.
 * This test fails when the projection drifts from the content
 * modules — regenerate with
 * `node scripts/generate-rubric-scoring.mjs`.
 */
const FULL: Record<string, PromptRubric[] | (() => Promise<PromptRubric[]>)> = {
  "system-design": SYSTEM_DESIGN_RUBRICS,
  leadership: LEADERSHIP_RUBRICS,
  "ai-engineering": AI_RUBRICS,
  gpu: GPU_RUBRICS,
  mobile: MOBILE_RUBRICS,
  reliability: RELIABILITY_RUBRICS,
  "distributed-deep": DISTRIBUTED_RUBRICS,
  "agentic-engineering": AGENTIC_RUBRICS,
  "agentic-platforms": PLATFORM_RUBRICS,
  apologetics: APOLOGETICS_RUBRICS,
  history: loadHistoryRubrics,
  literature: loadLiteratureRubrics,
  art: loadArtRubrics,
  physics: loadPhysicsRubrics,
  "econ-micro-theory": econRubrics("01"),
  "econ-macroeconomics": econRubrics("02"),
  "econ-econometrics": econRubrics("03"),
  "econ-game-theory": econRubrics("04"),
  "econ-behavioral": econRubrics("05"),
  "econ-firms-competition-law": econRubrics("06"),
  "econ-labor-health-education": econRubrics("07"),
  "econ-public-finance-environment": econRubrics("08"),
  "econ-trade-development": econRubrics("09"),
  "econ-history-systems-cities": econRubrics("10"),
  "econ-money-banking": econRubrics("11"),
  "econ-corporate-finance": econRubrics("12"),
  "econ-investments": econRubrics("13"),
  "econ-fixed-income-derivatives": econRubrics("14"),
  "econ-institutions-regulation": econRubrics("15"),
  "econ-personal-finance": econRubrics("16"),
};

test("rubric scoring projection matches content rubrics", async () => {
  expect(Object.keys(RUBRIC_SCORING).sort()).toEqual(
    Object.keys(FULL).sort(),
  );
  for (const [section, exported] of Object.entries(FULL)) {
    const rubrics = typeof exported === "function" ? await exported() : exported;
    const projected = rubrics.map((r) => ({
      promptId: r.promptId,
      totalPoints: r.totalPoints,
      criteria: r.criteria.map((c) => ({
        id: c.id,
        points: c.points,
        ...(c.gate ? { gate: true } : {}),
      })),
    }));
    expect(RUBRIC_SCORING[section], section).toEqual(projected);
  }
});
