import { expect, test } from "@playwright/test";
import { RUBRIC_SCORING } from "../src/lib/study/rubric-scoring";
import { SYSTEM_DESIGN_RUBRICS } from "../src/lib/study/system-design/rubrics";
import { LEADERSHIP_RUBRICS } from "../src/lib/study/leadership/rubrics";
import { AI_RUBRICS } from "../src/lib/study/ai-engineering/rubrics";
import { GPU_RUBRICS } from "../src/lib/study/gpu/rubrics";
import { MOBILE_RUBRICS } from "../src/lib/study/mobile/rubrics";
import { RELIABILITY_RUBRICS } from "../src/lib/study/reliability/rubrics";
import { DISTRIBUTED_RUBRICS } from "../src/lib/study/distributed-deep/rubrics";
import { AGENTIC_RUBRICS } from "../src/lib/study/agentic-engineering/content";
import { PLATFORM_RUBRICS } from "../src/lib/study/agentic-platforms/content";
import { APOLOGETICS_RUBRICS } from "../src/lib/apologetics/content";
import { loadHistoryRubrics } from "../src/lib/history/rubrics";
import { loadLiteratureRubrics } from "../src/lib/literature/content";
import { loadArtRubrics } from "../src/lib/art/rubrics";
import { loadPhysicsRubrics } from "../src/lib/physics/rubrics";
import { RUBRICS as ECON_MICRO_RUBRICS } from "../src/lib/economics/section-01-rubrics";
import { RUBRICS as ECON_MACRO_RUBRICS } from "../src/lib/economics/section-02-rubrics";
import { RUBRICS as ECON_MONEY_RUBRICS } from "../src/lib/economics/section-11-rubrics";
import { RUBRICS as ECON_PERSONAL_RUBRICS } from "../src/lib/economics/section-16-rubrics";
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
  "econ-micro-theory": ECON_MICRO_RUBRICS,
  "econ-macroeconomics": ECON_MACRO_RUBRICS,
  "econ-money-banking": ECON_MONEY_RUBRICS,
  "econ-personal-finance": ECON_PERSONAL_RUBRICS,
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
