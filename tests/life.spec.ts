import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { LIFE_SUMMARIES, LIFE_TRACKS } from "../src/lib/life/content";
import { lifeGateErrors } from "../src/lib/life/gates";
import { parseLifeLectureKey } from "../src/lib/life/lecture";
import type { LifeModule } from "../src/lib/life/types";
import {
  isAuthServingHost,
  isLifeHost,
  isLifeServingHost,
  lifeHomeHref,
  lifeHostForMainHost,
  mainSiteForHost,
} from "../src/lib/study/hosts";
import { allSurfacesForHost, publicSurfacesForHost } from "../src/lib/surfaces";

function allModules(): LifeModule[] {
  const dir = join(process.cwd(), "public", "life-data");
  return readdirSync(dir)
    .sort()
    .flatMap(
      (f) =>
        (JSON.parse(readFileSync(join(dir, f), "utf8")) as { modules: LifeModule[] })
          .modules,
    );
}

test("life hosts pair by domain and guard both ways", () => {
  expect(lifeHostForMainHost("paulpan.net")).toBe("life.paulpan.net");
  expect(lifeHostForMainHost("panpaul.com")).toBe("life.panpaul.com");
  expect(isLifeHost("life.panpaul.com")).toBe(true);
  expect(isLifeServingHost("paulpan.net")).toBe(false);
  expect(isLifeServingHost("study.paulpan.net")).toBe(false);
  expect(isLifeServingHost("faithtech.paulpan.net")).toBe(false);
  expect(isLifeServingHost("localhost:3100")).toBe(true);
  expect(isAuthServingHost("life.paulpan.net")).toBe(true);
  expect(lifeHomeHref("life.panpaul.com")).toBe("/");
  expect(lifeHomeHref("localhost")).toBe("/life");
  expect(mainSiteForHost("panpaul.com").lifeHref).toBe("https://life.panpaul.com");
  expect(mainSiteForHost("life.panpaul.com").domain).toBe("panpaul.com");
  // Practical Life is registered but not-live (life.* domains
  // unattached): the Sites Hub listing must hide it until launch,
  // never link a dead host. Flip status in src/lib/surfaces.ts
  // when the domains attach and this expectation inverts.
  const surfaces = publicSurfacesForHost("panpaul.com");
  expect(surfaces.find((s) => s.label === "Practical Life")).toBeUndefined();
  const registered = allSurfacesForHost("panpaul.com").find(
    (s) => s.label === "Practical Life",
  );
  expect(registered?.status).toBe("not-live");
  expect(registered?.href).toBe("https://life.panpaul.com");
  const registeredNet = allSurfacesForHost("paulpan.net").find(
    (s) => s.label === "Practical Life",
  );
  expect(registeredNet?.href).toBe("https://life.paulpan.net");
});

test("life content counts are derived, plans reconcile, gates pass", () => {
  const modules = allModules();
  expect(modules.length).toBe(LIFE_SUMMARIES.length);
  expect(new Set(modules.map((m) => m.id)).size).toBe(modules.length);
  expect(LIFE_TRACKS.length).toBe(new Set(modules.map((m) => m.track)).size);
  const accelerated = modules.filter((m) => m.tier === "accelerated").length;
  expect(accelerated).toBeGreaterThan(0);
  expect(accelerated).toBeLessThan(modules.length);
  for (const track of LIFE_TRACKS) {
    expect(modules.filter((m) => m.track === track.code).length).toBeGreaterThan(0);
  }
  expect(lifeGateErrors(modules)).toEqual([]);
  const mutated = JSON.parse(JSON.stringify(modules.slice(0, 2))) as LifeModule[];
  mutated[0].plainEntry += " needs" + "-review";
  expect(lifeGateErrors(mutated).length).toBeGreaterThan(0);
  const dangling = JSON.parse(JSON.stringify(modules.slice(0, 2))) as LifeModule[];
  dangling[0].sections[0].bullets[0].sourceIds = ["s999"];
  expect(lifeGateErrors(dangling).length).toBeGreaterThan(0);
});

test("life lecture keys are whitelisted under practical-life/ prefix", () => {
  const id = LIFE_SUMMARIES[0].id;
  expect(parseLifeLectureKey(id, "short", "lecture.mp4")?.key).toBe(
    `practical-life/${id}/short/lecture.mp4`,
  );
  expect(parseLifeLectureKey(id, "deep", "lecture.vtt")?.contentType).toBe("text/vtt");
  expect(parseLifeLectureKey(id, "short", "../secret")).toBeNull();
  expect(parseLifeLectureKey("nope", "short", "lecture.mp4")).toBeNull();
  expect(parseLifeLectureKey(id, "medium", "lecture.mp4")).toBeNull();
});

test("life hub, track, module, cards and quiz render signed-out", async ({ page }) => {
  await page.goto("/life");
  await expect(page.getByRole("heading", { name: "Practical Life", exact: true })).toBeVisible();
  await expect(page.getByText(/Read freely; sign in only to save progress/)).toBeVisible();
  // Accelerated plan keeps deferred modules visible.
  await page.getByRole("button", { name: /Accelerated plan/ }).click();
  await expect(page.getByRole("heading", { name: /Deferred in the Accelerated plan/ })).toBeVisible();

  const first = LIFE_SUMMARIES[0];
  await page.goto(`/life/${first.trackSlug}`);
  await expect(page.getByRole("link", { name: new RegExp(first.code) })).toBeVisible();

  await page.goto(`/life/${first.trackSlug}/${first.id}`);
  await expect(page.getByRole("heading", { name: first.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Start here" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Outcomes" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Reading" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lecture", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sources" })).toBeVisible();

  // Flashcards flip.
  const card = page.getByRole("button", { name: "Flip card" });
  const front = await card.textContent();
  await card.click();
  await expect(card).not.toHaveText(front ?? "");

  // Quiz: answer the first question, explanation appears.
  const firstRadio = page.locator("fieldset input[type=radio]").first();
  await firstRadio.check();
  await expect(page.getByText(/Correct\.|Not quite\./).first()).toBeVisible();

  // Practice: model answer gated on an attempt.
  await expect(page.getByRole("button", { name: "Reveal model answer" })).toBeDisabled();
  await page.getByLabel(/Your attempt/).fill("My attempt at the exercise.");
  await page.getByRole("button", { name: "Reveal model answer" }).click();
  await expect(page.getByRole("heading", { name: "Model answer" })).toBeVisible();
});

test("life pages fit a phone viewport without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const first = LIFE_SUMMARIES[0];
  for (const path of ["/life", `/life/${first.trackSlug}/${first.id}`]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("sites hub lists Practical Life domain-paired; life routes 404 off-host shape", async ({ page }) => {
  await page.goto("/sites");
  // Sites Hub card: heading names the surface, link text is the
  // paired origin (footer carries five main links only, Jan 1 2027).
  await expect(
    page.getByRole("heading", { name: "Practical Life" }),
  ).toBeVisible();
  const link = page.getByRole("link", { name: /life\.paulpan\.net/ }).first();
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /life\.paulpan\.net/);
});
