import { expect, test } from "@playwright/test";
import { BIG_IDEAS_FULL_LESSONS as BIG_IDEAS_LESSONS } from "./etch-content";
import { synthesisJustificationText } from "../src/lib/study/citations";
import { SOURCE_BY_ID } from "../src/lib/study/sources";

// Etch copy/privacy/metadata gates (external audit Dec 30, 2026:
// F5 source claim + doubled Synthesis label, F6 analytics disclosure,
// F9 surface-aware privacy/manifest, F10 discoverability signals).

const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";
const ETCH_HOSTS = ["etch.paulpan.net", "etch.panpaul.com"];

test("no rendered Etch citation doubles the Synthesis label", () => {
	// The renderer prints "Synthesis: " + synthesisJustificationText(
	// justification). Scan every card/quiz item in the registry: the
	// rendered line must never contain "Synthesis: Synthesis:".
	// Break-the-fix mutation (verified Dec 30, 2026): making
	// synthesisJustificationText return its input unchanged fails
	// this test on the items whose data justification already
	// carries the label.
	let synthesisItems = 0;
	for (const lesson of BIG_IDEAS_LESSONS) {
		for (const item of [...lesson.cards, ...lesson.quiz]) {
			if (!item.synthesis) continue;
			synthesisItems += 1;
			const rendered = `Synthesis: ${synthesisJustificationText(item.synthesis.justification)}`;
			expect(rendered, `${lesson.id}`).not.toMatch(
				/synthesis:\s*synthesis:/i,
			);
			expect(rendered.length).toBeGreaterThan("Synthesis: ".length);
		}
	}
	// Guard against the scan silently covering nothing.
	expect(synthesisItems).toBeGreaterThan(0);
	// Unit-level: labels in data are stripped, plain text untouched,
	// and a justification merely mentioning synthesis mid-sentence
	// keeps its wording.
	expect(synthesisJustificationText("Synthesis: derived figure.")).toBe(
		"derived figure.",
	);
	expect(
		synthesisJustificationText("synthesis: Synthesis: derived figure."),
	).toBe("derived figure.");
	expect(synthesisJustificationText("No source states this.")).toBe(
		"No source states this.",
	);
});

test("etch privacy is Etch-titled, Etch-scoped, and discloses analytics", async ({
	request,
}) => {
	for (const host of ETCH_HOSTS) {
		const res = await request.get(`${ORIGIN}/privacy`, {
			headers: { host },
		});
		expect(res.status(), host).toBe(200);
		const html = await res.text();
		expect(html, host).toContain("Privacy Policy · Etch");
		expect(html, host).toContain("Etch is a visual microlearning site");
		expect(html, host).toContain("Lesson progress data");
		// No other-surface sections on Etch.
		expect(html, host).not.toContain("Recipe data");
		expect(html, host).not.toContain("Code you submit for judging");
		expect(html, host).not.toContain("code-judging");
		expect(html, host).not.toContain("lecture and library media");
		expect(html, host).not.toContain("editor settings");
		expect(html, host).not.toContain("clearing site data for the Study Hub");
		// Per-host signed-out storage note.
		expect(html, host).toContain("Browser storage is per host");
		// F6 + re-audit: Web Analytics disclosed as zone-dependent
		// (no beacon marker in live HTML Dec 30, 2026), network
		// error reporting disclosed; no false denial either way.
		expect(html, host).toContain("if enabled for the zone, its Web Analytics beacon");
		expect(html, host).toContain("network-error-reporting headers");
		expect(html, host).not.toContain("third-party analytics");
	}
});

test("study and cooking privacy keep their surface content", async ({
	request,
}) => {
	const study = await (
		await request.get(`${ORIGIN}/privacy`, {
			headers: { host: "study.paulpan.net" },
		})
	).text();
	expect(study).toContain("Privacy Policy · Study Hub");
	expect(study).toContain("Study data");
	expect(study).toContain("Code you submit for judging");
	expect(study).toContain("Cloudflare Web Analytics");

	const cooking = await (
		await request.get(`${ORIGIN}/privacy`, {
			headers: { host: "cooking.paulpan.net" },
		})
	).text();
	expect(cooking).toContain("Privacy Policy · Cooking");
	expect(cooking).toContain("Recipe data");
});

test("manifest names Etch on etch hosts, Paul Pan elsewhere", async ({
	request,
}) => {
	for (const host of ETCH_HOSTS) {
		const res = await request.get(`${ORIGIN}/manifest.json`, {
			headers: { host },
		});
		expect(res.status(), host).toBe(200);
		const manifest = await res.json();
		expect(manifest.name, host).toBe("Etch");
		expect(manifest.short_name, host).toBe("Etch");
		expect(manifest.icons.length, host).toBeGreaterThan(0);
	}
	const apex = await (
		await request.get(`${ORIGIN}/manifest.json`, {
			headers: { host: "paulpan.net" },
		})
	).json();
	expect(apex.name).toBe("Paul Pan");
	expect(apex.short_name).toBe("Paul Pan");
});

test("etch robots/sitemap are coherent with intentional noindex", async ({
	request,
}) => {
	for (const host of ETCH_HOSTS) {
		const robots = await (
			await request.get(`${ORIGIN}/robots.txt`, { headers: { host } })
		).text();
		// Allow so crawlers can fetch pages and see the noindex;
		// no Sitemap directive (nothing indexable to list).
		expect(robots, host).toContain("Allow: /");
		expect(robots, host).not.toContain("Sitemap:");
		expect(robots, host).not.toContain("Disallow: /");

		const sitemap = await (
			await request.get(`${ORIGIN}/sitemap.xml`, { headers: { host } })
		).text();
		expect(sitemap, host).not.toContain("<loc>");
		expect(sitemap, host).not.toContain("paulpan.net</loc>");
		expect(sitemap, host).not.toContain("panpaul.com</loc>");
	}
	// Apex behavior unchanged: sitemap lists the apex, robots names it.
	const apexSitemap = await (
		await request.get(`${ORIGIN}/sitemap.xml`, {
			headers: { host: "paulpan.net" },
		})
	).text();
	expect(apexSitemap).toContain("<loc>https://paulpan.net</loc>");
	const apexRobots = await (
		await request.get(`${ORIGIN}/robots.txt`, {
			headers: { host: "paulpan.net" },
		})
	).text();
	expect(apexRobots).toContain("Sitemap: https://paulpan.net/sitemap.xml");
});

test("etch pages carry surface-correct OG and self canonical", async ({
	request,
}) => {
	const host = "etch.paulpan.net";
	const home = await (
		await request.get(`${ORIGIN}/`, { headers: { host } })
	).text();
	expect(home).toContain('property="og:title" content="Etch"');
	expect(home).toContain('name="robots" content="noindex, nofollow"');
	expect(home).toContain(`rel="canonical" href="https://${host}"`);

	const track = BIG_IDEAS_LESSONS[0].trackId;
	const lesson = BIG_IDEAS_LESSONS[0];
	const trackHtml = await (
		await request.get(`${ORIGIN}/${track}`, { headers: { host } })
	).text();
	expect(trackHtml).toContain("· Etch\"");
	expect(trackHtml).toContain(`rel="canonical" href="https://${host}/${track}"`);

	const lessonHtml = await (
		await request.get(`${ORIGIN}/${track}/${lesson.id}`, {
			headers: { host },
		})
	).text();
	expect(lessonHtml).toContain(
		`property="og:title" content="${lesson.title} · Etch"`,
	);
	expect(lessonHtml).toContain(
		`rel="canonical" href="https://${host}/${track}/${lesson.id}"`,
	);
});

test("Etch citation labels spell out encyclopedia shorthand", () => {
	// F9 sample: "SEP Plato metaphysics, §1 background" assumed the
	// reader knows SEP. Every source an Etch card/quiz item cites
	// must carry a shortLabel that does not lead with the SEP/IEP
	// abbreviation. (Study/apologetics labels are out of scope.)
	const cited = new Set<string>();
	for (const lesson of BIG_IDEAS_LESSONS) {
		for (const item of [...lesson.cards, ...lesson.quiz]) {
			for (const ref of item.sourceRefs ?? []) cited.add(ref.sourceId);
		}
	}
	expect(cited.size).toBeGreaterThan(0);
	for (const id of cited) {
		const entry = SOURCE_BY_ID.get(id);
		expect(entry, id).toBeTruthy();
		expect(entry!.shortLabel, id).not.toMatch(/^(SEP|IEP)\b/);
	}
});

test("no review-pending disclosure in Etch content, UI, or docs", async () => {
	// Owner approved all needs-review disclosures Dec 31, 2026;
	// Etch content stands as reviewed. Inventory found zero such
	// disclosures in Etch scope; this gate keeps it that way.
	const { readdirSync, readFileSync, statSync } = await import("node:fs");
	const { join } = await import("node:path");
	const REVIEW_PENDING =
		/AI[- ]drafted|AI[- ]generated|not human-reviewed|not yet (owner-)?reviewed|awaiting (owner )?review|needs review|review pending|pending review|unreviewed|not reviewed|review-pending/i;
	// Mutation: the gate pattern must catch known-bad phrasing.
	for (const bad of [
		"AI-drafted, not yet owner-reviewed.",
		"awaiting owner review",
		"needs review before publication",
		"review pending",
		"unreviewed draft",
		"AI-generated content",
		"not human-reviewed",
	]) {
		expect(bad).toMatch(REVIEW_PENDING);
	}
	const roots = [
		"src/lib/big-ideas",
		"public/etch-content",
		"src/components/Etch",
		"src/app/etch",
		"docs/etch.md",
		"src/lib/surfaces.ts",
		"src/app/privacy/page.tsx",
	];
	const files: string[] = [];
	const walk = (p: string) => {
		if (statSync(p).isDirectory()) {
			for (const e of readdirSync(p)) walk(join(p, e));
		} else if (/\.(ts|tsx|md|json)$/.test(p)) files.push(p);
	};
	for (const r of roots) walk(r);
	expect(files.length).toBeGreaterThan(0);
	for (const f of files) {
		expect(readFileSync(f, "utf8"), f).not.toMatch(REVIEW_PENDING);
	}
	// Rendered registry strings (cards/quiz) carry none either.
	for (const lesson of BIG_IDEAS_LESSONS) {
		expect(JSON.stringify(lesson), lesson.id).not.toMatch(REVIEW_PENDING);
	}
});
