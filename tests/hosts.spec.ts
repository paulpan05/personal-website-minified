import { expect, test } from "@playwright/test";
import {
	apologeticsHomeHref,
	apologeticsHostForMainHost,
	cookingHostForMainHost,
	etchHomeHref,
	etchHostForMainHost,
	isAuthServingHost,
	isApologeticsHost,
	isApologeticsServingHost,
	isCookingHost,
	isCookingServingHost,
	isEtchHost,
	isEtchServingHost,
	isPhysicsHost,
	isPhysicsServingHost,
	isStudyHost,
	isWritingHost,
	isWritingServingHost,
	mainSiteForHost,
	isStudyServingHost,
	parentSiteForHost,
	parentSiteForStudyHost,
	physicsHomeHref,
	physicsHostForMainHost,
	studyHostForMainHost,
	writingArticleHref,
	writingHomeHref,
	writingHostForMainHost,
} from "../src/lib/study/hosts";

// Overridable so parallel worktrees can run suites on distinct ports
// instead of reusing another chat's server on :3100.
const ORIGIN = process.env.TEST_ORIGIN ?? "http://127.0.0.1:3100";

test("host mapping", () => {
	expect(studyHostForMainHost("paulpan.net")).toBe("study.paulpan.net");
	expect(studyHostForMainHost("panpaul.com")).toBe("study.panpaul.com");
	expect(studyHostForMainHost("example.com")).toBeNull();
	expect(isStudyHost("study.paulpan.net")).toBe(true);
	expect(isStudyHost("study.panpaul.com")).toBe(true);
	expect(isStudyHost("paulpan.net")).toBe(false);
	expect(isStudyServingHost("paulpan.net")).toBe(false);
	expect(isStudyServingHost("panpaul.com")).toBe(false);
	expect(isStudyServingHost("localhost:3100")).toBe(true);
	expect(parentSiteForStudyHost("study.paulpan.net")).toEqual({
		label: "paulpan.net",
		href: "https://paulpan.net/sites",
		hubLabel: "Sites Hub",
	});
	expect(parentSiteForStudyHost("study.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com/sites",
		hubLabel: "Sites Hub",
	});
	expect(parentSiteForStudyHost("localhost:3100").label).toBe("paulpan.net");
	expect(parentSiteForStudyHost("feat-x.workers.dev").label).toBe("paulpan.net");
	expect(mainSiteForHost("paulpan.net")).toEqual({
		domain: "paulpan.net",
		studyHref: "https://study.paulpan.net",
		cookingHref: "https://cooking.paulpan.net",
		etchHref: "https://etch.paulpan.net",
		writingHref: "https://writing.paulpan.net",
		apologeticsHref: "https://apologetics.paulpan.net",
		geographyHref: "https://geography.paulpan.net",
		historyHref: "https://history.paulpan.net",
		mathHref: "https://math.paulpan.net",
		biologyHref: "https://biology.paulpan.net",
		literatureHref: "https://literature.paulpan.net",
		artHref: "https://art.paulpan.net",
		faithtechHref: "https://faithtech.paulpan.net",
		earthAstronomyHref: "https://earth-astronomy.paulpan.net",
		physicsHref: "https://physics.paulpan.net",
		economicsHref: "https://economics.paulpan.net",
		lifeHref: "https://life.paulpan.net",
		sitesHubHref: "https://paulpan.net/sites",
	});
	expect(mainSiteForHost("panpaul.com")).toEqual({
		domain: "panpaul.com",
		studyHref: "https://study.panpaul.com",
		cookingHref: "https://cooking.panpaul.com",
		etchHref: "https://etch.panpaul.com",
		writingHref: "https://writing.panpaul.com",
		apologeticsHref: "https://apologetics.panpaul.com",
		geographyHref: "https://geography.panpaul.com",
		historyHref: "https://history.panpaul.com",
		mathHref: "https://math.panpaul.com",
		biologyHref: "https://biology.panpaul.com",
		literatureHref: "https://literature.panpaul.com",
		artHref: "https://art.panpaul.com",
		faithtechHref: "https://faithtech.panpaul.com",
		earthAstronomyHref: "https://earth-astronomy.panpaul.com",
		physicsHref: "https://physics.panpaul.com",
		economicsHref: "https://economics.panpaul.com",
		lifeHref: "https://life.panpaul.com",
		sitesHubHref: "https://panpaul.com/sites",
	});
	// Etch host pairing mirrors cooking.
	expect(etchHostForMainHost("paulpan.net")).toBe("etch.paulpan.net");
	expect(etchHostForMainHost("panpaul.com")).toBe("etch.panpaul.com");
	expect(etchHostForMainHost("example.com")).toBeNull();
	expect(isEtchHost("etch.paulpan.net")).toBe(true);
	expect(isEtchHost("etch.panpaul.com")).toBe(true);
	expect(isEtchHost("study.paulpan.net")).toBe(false);
	expect(isEtchServingHost("etch.paulpan.net")).toBe(true);
	expect(isEtchServingHost("study.paulpan.net")).toBe(false);
	expect(isEtchServingHost("cooking.paulpan.net")).toBe(false);
	expect(isEtchServingHost("paulpan.net")).toBe(false);
	expect(isEtchServingHost("localhost:3100")).toBe(true);
	expect(isStudyServingHost("etch.paulpan.net")).toBe(false);
	expect(isCookingServingHost("etch.paulpan.net")).toBe(false);
	expect(isAuthServingHost("etch.panpaul.com")).toBe(true);
	expect(parentSiteForHost("etch.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com/sites",
		hubLabel: "Sites Hub",
	});
	expect(mainSiteForHost("etch.panpaul.com").domain).toBe("panpaul.com");
	// Etch home links: root on etch hosts, /etch on dev/preview
	// hosts where root is the personal homepage.
	expect(etchHomeHref("etch.paulpan.net")).toBe("/");
	expect(etchHomeHref("etch.panpaul.com")).toBe("/");
	expect(etchHomeHref("localhost:3100")).toBe("/etch");
	expect(etchHomeHref("127.0.0.1:3100")).toBe("/etch");
	expect(etchHomeHref("85592c03-personal-website.pau.workers.dev")).toBe(
		"/etch",
	);
	// Cooking host pairing mirrors study.
	expect(cookingHostForMainHost("paulpan.net")).toBe("cooking.paulpan.net");
	expect(cookingHostForMainHost("panpaul.com")).toBe("cooking.panpaul.com");
	expect(cookingHostForMainHost("example.com")).toBeNull();
	expect(isCookingHost("cooking.paulpan.net")).toBe(true);
	expect(isCookingHost("cooking.panpaul.com")).toBe(true);
	expect(isCookingHost("study.paulpan.net")).toBe(false);
	expect(isCookingServingHost("cooking.paulpan.net")).toBe(true);
	expect(isCookingServingHost("study.paulpan.net")).toBe(false);
	expect(isCookingServingHost("paulpan.net")).toBe(false);
	expect(isCookingServingHost("localhost:3100")).toBe(true);
	expect(isStudyServingHost("cooking.paulpan.net")).toBe(false);
	expect(isAuthServingHost("study.paulpan.net")).toBe(true);
	expect(isAuthServingHost("cooking.panpaul.com")).toBe(true);
	expect(isAuthServingHost("paulpan.net")).toBe(false);
	expect(parentSiteForHost("cooking.paulpan.net")).toEqual({
		label: "paulpan.net",
		href: "https://paulpan.net/sites",
		hubLabel: "Sites Hub",
	});
	expect(parentSiteForHost("cooking.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com/sites",
		hubLabel: "Sites Hub",
	});
	expect(mainSiteForHost("cooking.panpaul.com").domain).toBe("panpaul.com");
	expect(mainSiteForHost("www.panpaul.com").domain).toBe("panpaul.com");
	expect(mainSiteForHost("localhost:3100").domain).toBe("paulpan.net");
	expect(mainSiteForHost("feat-x.workers.dev").domain).toBe("paulpan.net");
	// Apologetics host pairing mirrors etch/cooking.
	expect(apologeticsHostForMainHost("paulpan.net")).toBe(
		"apologetics.paulpan.net",
	);
	expect(apologeticsHostForMainHost("panpaul.com")).toBe(
		"apologetics.panpaul.com",
	);
	expect(apologeticsHostForMainHost("example.com")).toBeNull();
	expect(isApologeticsHost("apologetics.paulpan.net")).toBe(true);
	expect(isApologeticsHost("apologetics.panpaul.com")).toBe(true);
	expect(isApologeticsHost("etch.paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("apologetics.paulpan.net")).toBe(true);
	expect(isApologeticsServingHost("etch.paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("study.paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("cooking.paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("paulpan.net")).toBe(false);
	expect(isApologeticsServingHost("localhost:3100")).toBe(true);
	expect(isStudyServingHost("apologetics.paulpan.net")).toBe(false);
	expect(isCookingServingHost("apologetics.paulpan.net")).toBe(false);
	expect(isEtchServingHost("apologetics.paulpan.net")).toBe(false);
	expect(isAuthServingHost("apologetics.panpaul.com")).toBe(true);
	expect(parentSiteForHost("apologetics.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com/sites",
		hubLabel: "Sites Hub",
	});
	expect(mainSiteForHost("apologetics.panpaul.com").domain).toBe(
		"panpaul.com",
	);
	expect(apologeticsHomeHref("apologetics.paulpan.net")).toBe("/");
	expect(apologeticsHomeHref("apologetics.panpaul.com")).toBe("/");
	expect(apologeticsHomeHref("localhost:3100")).toBe("/apologetics");
	// Writing host pairing mirrors etch/cooking. Writing has no
	// sign-in: never an auth serving host.
	expect(writingHostForMainHost("paulpan.net")).toBe("writing.paulpan.net");
	expect(writingHostForMainHost("panpaul.com")).toBe("writing.panpaul.com");
	expect(writingHostForMainHost("example.com")).toBeNull();
	expect(isWritingHost("writing.paulpan.net")).toBe(true);
	expect(isWritingHost("writing.panpaul.com")).toBe(true);
	expect(isWritingHost("etch.paulpan.net")).toBe(false);
	expect(isWritingServingHost("writing.paulpan.net")).toBe(true);
	expect(isWritingServingHost("study.paulpan.net")).toBe(false);
	expect(isWritingServingHost("cooking.paulpan.net")).toBe(false);
	expect(isWritingServingHost("etch.paulpan.net")).toBe(false);
	expect(isWritingServingHost("paulpan.net")).toBe(false);
	expect(isWritingServingHost("localhost:3100")).toBe(true);
	expect(isStudyServingHost("writing.paulpan.net")).toBe(false);
	expect(isCookingServingHost("writing.paulpan.net")).toBe(false);
	expect(isEtchServingHost("writing.paulpan.net")).toBe(false);
	expect(isAuthServingHost("writing.paulpan.net")).toBe(false);
	expect(isAuthServingHost("writing.panpaul.com")).toBe(false);
	expect(parentSiteForHost("writing.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com/sites",
		hubLabel: "Sites Hub",
	});
	expect(mainSiteForHost("writing.panpaul.com").domain).toBe("panpaul.com");
	// Writing home/article links: root + /<slug> on writing hosts,
	// /writing + /writing/<slug> on dev/preview hosts.
	expect(writingHomeHref("writing.paulpan.net")).toBe("/");
	// Physics host pairing mirrors apologetics.
	expect(physicsHostForMainHost("paulpan.net")).toBe("physics.paulpan.net");
	expect(physicsHostForMainHost("panpaul.com")).toBe("physics.panpaul.com");
	expect(physicsHostForMainHost("example.com")).toBeNull();
	expect(isPhysicsHost("physics.paulpan.net")).toBe(true);
	expect(isPhysicsHost("physics.panpaul.com")).toBe(true);
	expect(isPhysicsHost("study.paulpan.net")).toBe(false);
	expect(isPhysicsServingHost("physics.paulpan.net")).toBe(true);
	expect(isPhysicsServingHost("study.paulpan.net")).toBe(false);
	expect(isPhysicsServingHost("apologetics.paulpan.net")).toBe(false);
	expect(isPhysicsServingHost("paulpan.net")).toBe(false);
	expect(isPhysicsServingHost("localhost:3100")).toBe(true);
	expect(isAuthServingHost("physics.panpaul.com")).toBe(true);
	expect(mainSiteForHost("physics.panpaul.com").domain).toBe("panpaul.com");
	expect(physicsHomeHref("physics.paulpan.net")).toBe("/");
	expect(physicsHomeHref("physics.panpaul.com")).toBe("/");
	expect(physicsHomeHref("localhost:3100")).toBe("/physics");
	expect(writingHomeHref("writing.panpaul.com")).toBe("/");
	expect(writingHomeHref("localhost:3100")).toBe("/writing");
	expect(writingHomeHref("127.0.0.1:3100")).toBe("/writing");
	expect(
		writingArticleHref("writing.paulpan.net", "commissioning-gates-postmortems"),
	).toBe("/commissioning-gates-postmortems");
	expect(
		writingArticleHref("localhost:3100", "commissioning-gates-postmortems"),
	).toBe("/writing/commissioning-gates-postmortems");
});

test("study subdomains serve the hub natively at the root", async ({
	request,
}) => {
	for (const host of ["study.paulpan.net", "study.panpaul.com"]) {
		for (const [route, heading] of [
			["/", "Study"],
			["/system-design", "System Design"],
			["/dsa", "Data Structures"],
			["/library", "Language Library"],
			["/leadership", "Leadership"],
			["/ai-engineering", "AI Engineering"],
			["/gpu", "GPU Systems"],
			["/mobile", "Mobile"],
			["/reliability", "Reliability &amp; Cost"],
			["/agentic-engineering", "Agentic Engineering"],
			["/agentic-platforms", "Agentic Platforms"],
			["/distributed-deep", "Distributed Deep"],
			["/gpu/platforms", "GPU Platforms"],
		] as const) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${route}`).toBe(200);
			expect(await res.text(), `${host}${route}`).toContain(heading);
		}
		// No legacy path segment anywhere.
		const legacy = await request.get(`${ORIGIN}/study`, {
			headers: { host },
			maxRedirects: 0,
		});
		expect(legacy.status(), host).toBe(404);
		// API at /api/* (fail-closed signed out).
		const api = await request.get(`${ORIGIN}/api/state?section=dsa`, {
			headers: { host },
		});
		expect([401, 503], host).toContain(api.status());
	}
});

test("homepage links Etch paired to the serving domain, nav/footer do not", async ({
	request,
}) => {
	for (const [host, etchHref] of [
		["paulpan.net", "https://etch.paulpan.net"],
		["panpaul.com", "https://etch.panpaul.com"],
	] as const) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		// Homepage surfaces section carries Etch, paired; footer/nav do not.
		const etchLinks = home.split(`href="${etchHref}"`).length - 1;
		expect(etchLinks, host).toBeGreaterThanOrEqual(1);
		expect(home, host).toContain(">Etch<");
		const other =
			etchHref === "https://etch.paulpan.net"
				? "https://etch.panpaul.com"
				: "https://etch.paulpan.net";
		expect(home, host).not.toContain(`href="${other}"`);
	}
});

test("homepage links Writing paired to the serving domain, nav/footer do not", async ({
	request,
}) => {
	for (const [host, writingHref] of [
		["paulpan.net", "https://writing.paulpan.net"],
		["panpaul.com", "https://writing.panpaul.com"],
	] as const) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		// Homepage surfaces section carries Writing, paired; footer/nav do not.
		const writingLinks = home.split(`href="${writingHref}"`).length - 1;
		expect(writingLinks, host).toBeGreaterThanOrEqual(1);
		expect(home, host).toContain(">Writing<");
		const other =
			writingHref === "https://writing.paulpan.net"
				? "https://writing.panpaul.com"
				: "https://writing.paulpan.net";
		expect(home, host).not.toContain(`href="${other}"`);
	}
});

test("homepage links Apologetics paired to the serving domain, nav/footer do not", async ({
	request,
}) => {
	for (const [host, apologeticsHref] of [
		["paulpan.net", "https://apologetics.paulpan.net"],
		["panpaul.com", "https://apologetics.panpaul.com"],
	] as const) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		// Homepage surfaces section carries Apologetics, paired; footer/nav do not.
		const links = home.split(`href="${apologeticsHref}"`).length - 1;
		expect(links, host).toBeGreaterThanOrEqual(1);
		expect(home, host).toContain(">Apologetics<");
		const other =
			apologeticsHref === "https://apologetics.paulpan.net"
				? "https://apologetics.panpaul.com"
				: "https://apologetics.paulpan.net";
		expect(home, host).not.toContain(`href="${other}"`);
	}
});

test("main hosts 404 study paths, homepage unaffected", async ({
	request,
}) => {
	for (const host of ["paulpan.net", "panpaul.com"]) {
		const home = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(home.status(), host).toBe(200);
		expect(await home.text(), host).not.toContain("Today's queue");
		for (const route of [
			"/system-design",
			"/dsa",
			"/library",
			"/leadership",
			"/gpu",
			"/gpu/platforms",
			"/api/state?section=dsa",
			"/api/lecture/dsa/complexity-amortized/deep.vtt",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
});

test("study hosts get Study Hub chrome, main hosts personal chrome", async ({
	request,
}) => {
	for (const [host, parent] of [
		["study.paulpan.net", "paulpan.net"],
		["study.panpaul.com", "panpaul.com"],
	] as const) {
		const other = parent === "paulpan.net" ? "panpaul.com" : "paulpan.net";
		const hub = await (await request.get(`${ORIGIN}/`, { headers: { host } })).text();
		expect(hub, host).toContain('aria-label="Study"');
		expect(hub, host).toContain("Study Hub");
		// Sites Hub backlink matches the host's own parent domain, header + footer.
		expect(hub.split(`href="https://${parent}/sites"`).length - 1, host).toBeGreaterThanOrEqual(2);
		expect(hub, host).toContain("Sites Hub");
		expect(hub, host).not.toContain(`href="https://${other}/sites"`);
		// Canonical/metadata base is the study host itself.
		expect(hub, host).toContain(`rel="canonical" href="https://${host}"`);
		expect(hub, host).toContain("<title>Study Hub</title>");
		expect(hub, host).not.toContain("Experience");
		// Claim audit: no stale section counts or batch language; SD is
		// self-judged, library included in hub metadata description.
		expect(hub, host).not.toContain("Two vetted-source sections");
		expect(hub, host).not.toContain("batch by batch");
		expect(hub, host).toContain("language library");
		expect(hub, host).not.toContain("More About Me");
		const lib = await (
			await request.get(`${ORIGIN}/library`, { headers: { host } })
		).text();
		expect(lib, host).toContain('aria-label="Study"');
		expect(lib, host).toContain("Language Library — Study Hub");
		expect(lib, host).not.toContain("More About Me");
	}
	for (const host of ["paulpan.net", "panpaul.com"]) {
		const home = await (await request.get(`${ORIGIN}/`, { headers: { host } })).text();
		expect(home, host).toContain('aria-label="Site"');
		expect(home, host).toContain("Experience");
		expect(home, host).not.toContain('aria-label="Study"');
		// Section anchors relative (stay on served domain), Study link
		// host-derived, header + footer.
		for (const hash of ["about", "experience", "projects", "contact"]) {
			expect(home.split(`href="/#${hash}"`).length - 1, host).toBeGreaterThanOrEqual(2);
		}
		expect(home.split(`href="https://study.${host}"`).length - 1, host).toBeGreaterThanOrEqual(2);
		expect(home.split(`href="https://cooking.${host}"`).length - 1, host).toBeGreaterThanOrEqual(2);
		const otherCooking =
			host === "paulpan.net" ? "cooking.panpaul.com" : "cooking.paulpan.net";
		expect(home, host).not.toContain(otherCooking);
		const otherStudy =
			host === "paulpan.net" ? "study.panpaul.com" : "study.paulpan.net";
		expect(home, host).not.toContain(otherStudy);
		expect(home, host).not.toContain(`href="https://${host}/#`);
		// Single canonical domain on both hosts (SEO consolidation).
		expect(home, host).toContain('rel="canonical" href="https://paulpan.net"');
	}
	// Localhost/preview: study routes still get study chrome.
	const local = await (await request.get(`${ORIGIN}/dsa`)).text();
	expect(local).toContain('aria-label="Study"');
});

test("etch subdomains serve Etch at the root, 404 other apps", async ({
	request,
}) => {
	for (const [host, parent] of [
		["etch.paulpan.net", "paulpan.net"],
		["etch.panpaul.com", "panpaul.com"],
	] as const) {
		for (const [route, heading] of [
			["/", "Etch"],
			["/finance/compounding", "Compounding"],
			["/finance", "Finance"],
			["/finance/risk-diversification", "Risk and diversification"],
			["/finance/asset-allocation-rebalancing", "Asset allocation"],
			["/philosophy", "Philosophy"],
			["/philosophy/plato-cave-forms", "cave"],
			["/philosophy/rawls-veil-ignorance", "veil"],
			["/quiz", "Daily quiz"],
			["/sign-in", "Sign in"],
		] as const) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${route}`).toBe(200);
			expect(await res.text(), `${host}${route}`).toContain(heading);
		}
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		expect(home, host).toContain('aria-label="Etch"');
		expect(home, host).toContain("<title>Etch</title>");
		expect(home, host).toContain('rel="canonical" href="https://' + host);
		expect(home, host).toContain(`href="https://${parent}/sites"`);
		// noindex, like study/cooking.
		expect(home, host).toContain("noindex");
		// Study/cooking/main routes 404 on etch hosts.
		for (const route of [
			"/system-design",
			"/dsa",
			"/library",
			"/leadership",
			"/gpu",
			"/recipes",
			"/big-ideas",
			"/etch",
			"/api/recipes",
			"/api/lecture/dsa/complexity-amortized/deep.vtt",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
		// State API: big-ideas section reachable (fail-closed signed
		// out / no local DB), study sections scoped out with 404.
		const etchState = await request.get(
			`${ORIGIN}/api/state?section=big-ideas`,
			{ headers: { host } },
		);
		expect([401, 503], host).toContain(etchState.status());
		const studyState = await request.get(`${ORIGIN}/api/state?section=dsa`, {
			headers: { host },
		});
		expect(studyState.status(), host).toBe(404);
	}
});

test("main, study, and cooking hosts 404 Etch routes", async ({ request }) => {
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"study.panpaul.com",
		"cooking.paulpan.net",
		"cooking.panpaul.com",
	]) {
		for (const route of [
			"/finance/compounding",
			"/finance",
			"/finance/risk-diversification",
			"/philosophy",
			"/philosophy/plato-cave-forms",
			"/quiz",
			"/big-ideas",
			"/etch",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
	// Study hosts also scope the big-ideas progress key out of the API.
	const res = await request.get(`${ORIGIN}/api/state?section=big-ideas`, {
		headers: { host: "study.paulpan.net" },
	});
	expect(res.status()).toBe(404);
});

test("preview hosts serve Etch home at /etch with host-aware back links", async ({
	request,
}) => {
	// Default request host is 127.0.0.1 (dev/preview class): root is
	// the personal homepage, Etch home lives at /etch.
	const home = await request.get(`${ORIGIN}/etch`);
	expect(home.status()).toBe(200);
	const homeHtml = await home.text();
	expect(homeHtml).toContain('aria-label="Etch"');
	expect(homeHtml).toContain("<title>Etch</title>");
	expect(homeHtml).toContain("Visual microlearning");
	// Lesson + quiz back/wordmark links target /etch, never root.
	for (const route of ["/finance/compounding", "/quiz"]) {
		const res = await request.get(`${ORIGIN}${route}`);
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(html, route).toContain('href="/etch"');
		expect(html, route).not.toContain('href="/"');
	}
	// On etch hosts the same links target root.
	for (const route of ["/finance/compounding", "/quiz"]) {
		const res = await request.get(`${ORIGIN}${route}`, {
			headers: { host: "etch.paulpan.net" },
		});
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(html, route).toContain('href="/"');
		expect(html, route).not.toContain('href="/etch"');
	}
});

const ANCHOR_SLUG = "commissioning-gates-postmortems";

test("writing subdomains serve the series at the root, 404 other apps and auth", async ({
	request,
}) => {
	for (const [host, parent] of [
		["writing.paulpan.net", "paulpan.net"],
		["writing.panpaul.com", "panpaul.com"],
	] as const) {
		const home = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(home.status(), host).toBe(200);
		const homeHtml = await home.text();
		expect(homeHtml, host).toContain('aria-label="Writing"');
		expect(homeHtml, host).toContain("How I Work With a Personal AI Agent");
		expect(homeHtml, host).not.toContain("Draft — owner rewrite pending");
		expect(homeHtml, host).not.toContain("[OWNER");
		// Disclosure wording removed everywhere Dec 31, 2026 (owner).
		expect(homeHtml, host).not.toContain("AI drafted this series");
		expect(homeHtml, host).toContain("noindex");
		expect(homeHtml, host).toContain(`rel="canonical" href="https://${host}`);
		expect(homeHtml, host).toContain(`href="https://${parent}/sites"`);
		// Article links are root-relative slugs on writing hosts.
		expect(homeHtml, host).toContain(`href="/${ANCHOR_SLUG}"`);
		expect(homeHtml, host).not.toContain(`href="/writing/${ANCHOR_SLUG}"`);
		// No sign-in surface anywhere in the chrome; privacy exists.
		expect(homeHtml, host).not.toContain('href="/sign-in"');
		expect(homeHtml, host).toContain('href="/privacy"');

		const article = await request.get(`${ORIGIN}/${ANCHOR_SLUG}`, {
			headers: { host },
		});
		expect(article.status(), host).toBe(200);
		const articleHtml = await article.text();
		expect(articleHtml, host).toContain("Commissioning, Gates, and Postmortems");
		expect(articleHtml, host).not.toContain("Draft — owner rewrite pending");
		expect(articleHtml, host).not.toContain("[OWNER");
		expect(articleHtml, host).not.toContain("AI drafted this series");
		expect(articleHtml, host).toContain('href="/"');
		expect(articleHtml, host).not.toContain('href="/writing"');
		// Per-article share metadata: canonical self per host at the
		// article path (never the series home), og:title per piece.
		expect(articleHtml, host).toContain(
			`rel="canonical" href="https://${host}/${ANCHOR_SLUG}"`,
		);
		expect(articleHtml, host).toContain(
			'property="og:title" content="Commissioning, Gates, and Postmortems · Writing"',
		);
		expect(articleHtml.split('name="robots"').length - 1, host).toBe(1);

		// Writing privacy page serves on writing hosts (no account,
		// Cloudflare edge processing disclosed); manifest names the
		// surface; unknown slugs get the Writing 404 with
		// suggestions and no canonical-to-home.
		const privacy = await request.get(`${ORIGIN}/privacy`, {
			headers: { host },
		});
		expect(privacy.status(), host).toBe(200);
		const privacyHtml = await privacy.text();
		expect(privacyHtml, host).toContain("bot-detection script");
		expect(privacyHtml, host).toContain(
			`rel="canonical" href="https://${host}/privacy"`,
		);
		const manifest = await request.get(`${ORIGIN}/manifest.webmanifest`, {
			headers: { host },
		});
		expect(manifest.status(), host).toBe(200);
		expect(await manifest.text(), host).toContain('"short_name":"Writing"');
		const missing = await request.get(`${ORIGIN}/no-such-piece`, {
			headers: { host },
			maxRedirects: 0,
		});
		expect(missing.status(), host).toBe(404);
		const missingHtml = await missing.text();
		expect(missingHtml, host).toContain("Page not found");
		// Next streams not-found bodies as flight data (rendered
		// suggestions are asserted in the browser in
		// writing.spec.ts); the payload carries the piece links.
		expect(missingHtml, host).toContain(ANCHOR_SLUG);
		expect(missingHtml, host).toContain("Pieces in this series");
		expect(missingHtml, host).not.toContain('rel="canonical"');
		expect(missingHtml.split('name="robots"').length - 1, host).toBe(1);
		// App-level robots is identical in shape on both hosts
		// (the panpaul.com Cloudflare-managed block is dashboard
		// level, outside app code).
		const robots = await request.get(`${ORIGIN}/robots.txt`, {
			headers: { host },
		});
		const robotsBody = await robots.text();
		expect(robotsBody, host).toContain("Allow: /");
		expect(robotsBody, host).toContain(
			`Sitemap: https://${parent}/sitemap.xml`,
		);

		// Study/cooking/etch/auth/preview routes and unpublished
		// pieces all 404 on writing hosts.
		for (const route of [
			"/system-design",
			"/dsa",
			"/library",
			"/leadership",
			"/gpu",
			"/recipes",
			"/quiz",
			"/etch",
			"/finance/compounding",
			"/finance",
			"/writing",
			`/writing/${ANCHOR_SLUG}`,
			"/no-such-piece",
			"/sign-in",
			"/sign-up",
			"/account",
			"/api/recipes",
			"/api/state?section=dsa",
			"/api/auth/get-session",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
});

test("main, study, cooking, and etch hosts 404 Writing routes", async ({
	request,
}) => {
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"study.panpaul.com",
		"cooking.paulpan.net",
		"cooking.panpaul.com",
		"etch.paulpan.net",
		"etch.panpaul.com",
	]) {
		for (const route of ["/writing", `/writing/${ANCHOR_SLUG}`, `/${ANCHOR_SLUG}`]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
});

test("preview hosts serve Writing at /writing with host-aware back links", async ({
	request,
}) => {
	// Default request host is 127.0.0.1 (dev/preview class): root is
	// the personal homepage, Writing index lives at /writing.
	const home = await request.get(`${ORIGIN}/writing`);
	expect(home.status()).toBe(200);
	const homeHtml = await home.text();
	expect(homeHtml).toContain('aria-label="Writing"');
	expect(homeHtml).toContain("How I Work With a Personal AI Agent");
	expect(homeHtml).toContain(`href="/writing/${ANCHOR_SLUG}"`);
	expect(homeHtml).not.toContain(`href="/${ANCHOR_SLUG}"`);

	const article = await request.get(`${ORIGIN}/writing/${ANCHOR_SLUG}`);
	expect(article.status()).toBe(200);
	const articleHtml = await article.text();
	expect(articleHtml).toContain("Commissioning, Gates, and Postmortems");
	// Back/wordmark links target /writing, never root.
	expect(articleHtml).toContain('href="/writing"');
	expect(articleHtml).not.toContain('href="/"');

	// Published deep-dives render on previews too;
	// unknown slugs still 404.
	const deepDive = await request.get(
		`${ORIGIN}/writing/guardrails-experiment`,
	);
	expect(deepDive.status()).toBe(200);
	const unknown = await request.get(`${ORIGIN}/writing/no-such-piece`, {
		maxRedirects: 0,
	});
	expect(unknown.status()).toBe(404);
});

const APOLOGETICS_UNIT = "/apologetics/resurrection-empty-tomb-appearances";

test("apologetics subdomains serve Apologetics at the root, 404 other apps", async ({
	request,
}) => {
	test.setTimeout(120_000);
	for (const [host, parent] of [
		["apologetics.paulpan.net", "paulpan.net"],
		["apologetics.panpaul.com", "panpaul.com"],
	] as const) {
		for (const [route, heading] of [
			["/", "Apologetics"],
			[APOLOGETICS_UNIT, "empty tomb"],
			[`${APOLOGETICS_UNIT}/cards`, "Flashcards"],
			[`${APOLOGETICS_UNIT}/quiz`, "Check yourself"],
			[`${APOLOGETICS_UNIT}/practice`, "Rehearse the conversation"],
			[
				`${APOLOGETICS_UNIT}/practice/resurrection-empty-tomb-appearances-prompt-1`,
				"Dead people stay dead",
			],
			["/sign-in", "Sign in"],
			["/apologetics/objections", "What they say"],
			["/apologetics/review", "Cards to review"],
		] as const) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${route}`).toBe(200);
			expect(await res.text(), `${host}${route}`).toContain(heading);
		}
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		expect(home, host).toContain('aria-label="Apologetics"');
		expect(home, host).toContain("<title>Apologetics</title>");
		expect(home, host).toContain('rel="canonical" href="https://' + host);
		expect(home, host).toContain(`href="https://${parent}/sites"`);
		expect(home, host).toContain("noindex");
		// Footer cross-links stay on the host's own parent domain.
		expect(home, host).toContain(`href="https://study.${parent}"`);
		expect(home, host).toContain(`href="https://etch.${parent}"`);
		expect(home, host).toContain(`href="https://cooking.${parent}"`);
		// Sign-in: email/password interim; no Google button without
		// APOLOGETICS_GOOGLE_* credentials (separate project at rollout).
		const signIn = await (
			await request.get(`${ORIGIN}/sign-in`, { headers: { host } })
		).text();
		expect(signIn, host).not.toContain("Sign in with Google");
		// Study/cooking/etch/main routes 404 on apologetics hosts.
		for (const route of [
			"/system-design",
			"/dsa",
			"/library",
			"/leadership",
			"/gpu",
			"/recipes",
			"/finance/compounding",
			"/quiz",
			"/etch",
			"/apologetics",
			"/api/recipes",
			"/api/lecture/dsa/complexity-amortized/deep.vtt",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
		// State API: apologetics section reachable (fail-closed signed
		// out / no local DB), other sections scoped out with 404.
		const ownState = await request.get(
			`${ORIGIN}/api/state?section=apologetics`,
			{ headers: { host } },
		);
		expect([401, 503], host).toContain(ownState.status());
		for (const section of ["dsa", "big-ideas"]) {
			const otherState = await request.get(
				`${ORIGIN}/api/state?section=${section}`,
				{ headers: { host } },
			);
			expect(otherState.status(), `${host} ${section}`).toBe(404);
		}
	}
});

test("main, study, cooking, and etch hosts 404 Apologetics routes", async ({
	request,
}) => {
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"study.panpaul.com",
		"cooking.paulpan.net",
		"cooking.panpaul.com",
		"etch.paulpan.net",
		"etch.panpaul.com",
	]) {
		for (const route of [
			"/apologetics",
			APOLOGETICS_UNIT,
			`${APOLOGETICS_UNIT}/cards`,
			`${APOLOGETICS_UNIT}/quiz`,
			`${APOLOGETICS_UNIT}/practice`,
			`${APOLOGETICS_UNIT}/practice/resurrection-empty-tomb-appearances-prompt-1`,
			"/apologetics/objections",
			"/apologetics/review",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
	// Study and etch hosts also scope the apologetics progress key
	// out of the state API.
	for (const host of ["study.paulpan.net", "etch.paulpan.net"]) {
		const res = await request.get(`${ORIGIN}/api/state?section=apologetics`, {
			headers: { host },
		});
		expect(res.status(), host).toBe(404);
	}
});

test("preview hosts serve Apologetics home at /apologetics with host-aware back links", async ({
	request,
}) => {
	const home = await request.get(`${ORIGIN}/apologetics`);
	expect(home.status()).toBe(200);
	const homeHtml = await home.text();
	expect(homeHtml).toContain('aria-label="Apologetics"');
	expect(homeHtml).toContain("<title>Apologetics</title>");
	expect(homeHtml).toContain("Browse by topic");
	expect(homeHtml).toContain("Start here");
	expect(homeHtml).toContain('id="units"');
	// Unit/quiz/practice back links target /apologetics, never root.
	for (const route of [
		APOLOGETICS_UNIT,
		`${APOLOGETICS_UNIT}/quiz`,
		`${APOLOGETICS_UNIT}/practice`,
	]) {
		const res = await request.get(`${ORIGIN}${route}`);
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(html, route).toContain('href="/apologetics"');
		expect(html, route).not.toContain('href="/"');
	}
	// On apologetics hosts the same links target root.
	for (const route of [APOLOGETICS_UNIT, `${APOLOGETICS_UNIT}/quiz`]) {
		const res = await request.get(`${ORIGIN}${route}`, {
			headers: { host: "apologetics.paulpan.net" },
		});
		expect(res.status(), route).toBe(200);
		const html = await res.text();
		expect(html, route).toContain('href="/"');
		expect(html, route).not.toContain('href="/apologetics"');
	}
});

test("sitemap and robots pair to the serving apex", async ({ request }) => {
	for (const domain of ["paulpan.net", "panpaul.com"]) {
		const other = domain === "paulpan.net" ? "panpaul.com" : "paulpan.net";
		const sitemap = await request.get(`${ORIGIN}/sitemap.xml`, {
			headers: { host: domain },
		});
		expect(sitemap.status(), domain).toBe(200);
		const sitemapBody = await sitemap.text();
		expect(sitemapBody, domain).toContain(`<loc>https://${domain}</loc>`);
		// No cross-domain entries, no retired /blog, no noindex surfaces.
		expect(sitemapBody, domain).not.toContain(other);
		expect(sitemapBody, domain).not.toContain("/blog");
		expect(sitemapBody, domain).not.toContain("writing.");
		expect(sitemapBody, domain).not.toContain("travel.");

		const robots = await request.get(`${ORIGIN}/robots.txt`, {
			headers: { host: domain },
		});
		expect(robots.status(), domain).toBe(200);
		const robotsBody = await robots.text();
		expect(robotsBody, domain).toContain(
			`Sitemap: https://${domain}/sitemap.xml`,
		);
		expect(robotsBody, domain).not.toContain(other);
	}
});

test("homepage surfaces listing pairs domains and hides Travel", async ({
	request,
}) => {
	for (const domain of ["paulpan.net", "panpaul.com"]) {
		const other = domain === "paulpan.net" ? "panpaul.com" : "paulpan.net";
		const res = await request.get(`${ORIGIN}/`, {
			headers: { host: domain },
		});
		expect(res.status(), domain).toBe(200);
		const html = await res.text();
		expect(html, domain).toContain('id="surfaces"');
		for (const surface of [
			"study",
			"cooking",
			"etch",
			"writing",
			"apologetics",
		]) {
			expect(html, `${domain} ${surface}`).toContain(
				`href="https://${surface}.${domain}"`,
			);
			expect(html, `${domain} ${surface}`).not.toContain(
				`href="https://${surface}.${other}"`,
			);
		}
		// Travel is owner-only and hidden by design.
		expect(html, domain).not.toContain("travel.");
	}
});

test("legacy /blog is a clean 404 on both apexes", async ({ request }) => {
	for (const host of ["paulpan.net", "panpaul.com"]) {
		const res = await request.get(`${ORIGIN}/blog`, {
			headers: { host },
			maxRedirects: 0,
		});
		expect(res.status(), host).toBe(404);
	}
});

test("homepage surfaces section passes clipping gate, break-the-fix fails", async ({
	page,
}) => {
	async function surfacesFailures(): Promise<string[]> {
		return page.evaluate(() => {
			const failures: string[] = [];
			const docOverflow =
				document.documentElement.scrollWidth - window.innerWidth;
			if (docOverflow > 1) failures.push(`document overflow ${docOverflow}px`);
			const section = document.querySelector(".surfaces");
			if (!section) {
				failures.push("surfaces section missing");
				return failures;
			}
			for (const el of section.querySelectorAll("h2, h3, p, a")) {
				const htmlEl = el as HTMLElement;
				if (htmlEl.scrollWidth > htmlEl.clientWidth + 1) {
					failures.push(
						`text block overflow: "${(el.textContent ?? "").slice(0, 40)}"`,
					);
				}
			}
			return failures;
		});
	}
	for (const width of [390, 360]) {
		await page.setViewportSize({ width, height: 844 });
		await page.goto(`${ORIGIN}/`);
		await expect(page.locator(".surfaces")).toBeVisible();
		expect(await surfacesFailures(), `width ${width}`).toEqual([]);
	}
	// Known-bad mutation: an unbroken over-long surface label.
	await page.evaluate(() => {
		const label = document.querySelector(".surfaces .card h3");
		if (label) {
			label.textContent = "x".repeat(240);
			(label as HTMLElement).style.whiteSpace = "nowrap";
		}
	});
	expect((await surfacesFailures()).length).toBeGreaterThan(0);
});

test("sites hub lists public surfaces domain-paired, hides Travel, subdomain backlinks point to hub", async ({
	request,
}) => {
	for (const domain of ["paulpan.net", "panpaul.com"]) {
		const other = domain === "paulpan.net" ? "panpaul.com" : "paulpan.net";
		const res = await request.get(`${ORIGIN}/sites`, {
			headers: { host: domain },
		});
		expect(res.status(), domain).toBe(200);
		const html = await res.text();
		expect(html, domain).toContain("Sites Hub");
		for (const surface of ["study", "cooking", "etch", "writing", "apologetics"]) {
			expect(html, `${domain} ${surface}`).toContain(
				`href="https://${surface}.${domain}"`,
			);
			expect(html, `${domain} ${surface}`).not.toContain(
				`href="https://${surface}.${other}"`,
			);
		}
		expect(html, domain).not.toContain("travel.");
		// Main nav carries the Sites Hub tab.
		expect(html, domain).toContain('href="/sites"');
	}
	// Every subdomain chrome backlink points to the paired Sites Hub,
	// never the bare homepage. Known-bad mutation: a homepage backlink
	// (href="https://paulpan.net") must fail this gate.
	for (const surface of ["study", "cooking", "etch", "writing", "apologetics", "travel"]) {
		for (const domain of ["paulpan.net", "panpaul.com"]) {
			const res = await request.get(`${ORIGIN}/`, {
				headers: { host: `${surface}.${domain}` },
			});
			const html = await res.text();
			expect(html, `${surface}.${domain}`).toContain(
				`href="https://${domain}/sites"`,
			);
			expect(html, `${surface}.${domain}`).not.toContain(
				`href="https://${domain}"`,
			);
		}
	}
	// Hub 404s on surface hosts.
	for (const host of ["study.paulpan.net", "travel.panpaul.com"]) {
		const res = await request.get(`${ORIGIN}/sites`, {
			headers: { host },
			maxRedirects: 0,
		});
		expect(res.status(), host).toBe(404);
	}
});

test("main nav and footer have five links only, no individual surfaces; hub lists them", async ({
	request,
}) => {
	const surfaces = ["study","cooking","etch","writing","geography","history","math","biology","literature","art","faithtech","earth-astronomy","physics","economics","apologetics"];
	const labels = ["Study", "Cooking", "Etch", "Writing", "Geography", "Apologetics"];
	function navFailures(html: string, domain: string): string[] {
		const failures: string[] = [];
		const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)?.[0];
		if (!nav) return ["main nav missing"];
		if (!nav.includes('href="/sites"') || !nav.includes("Sites Hub"))
			failures.push("Sites Hub tab missing from main nav");
		for (const surface of surfaces) {
			if (nav.includes(`href="https://${surface}.${domain}"`))
				failures.push(`individual surface ${surface} in main nav`);
		}
		for (const label of labels) {
			if (new RegExp(`>${label}<`).test(nav))
				failures.push(`individual surface label ${label} in main nav`);
		}
		return failures;
	}
	for (const domain of ["paulpan.net", "panpaul.com"]) {
		for (const path of ["/", "/sites"]) {
			const res = await request.get(`${ORIGIN}${path}`, {
				headers: { host: domain },
			});
			expect(res.status(), `${domain}${path}`).toBe(200);
			const html = await res.text();
			expect(navFailures(html, domain), `${domain}${path}`).toEqual([]);
			// Footer: five main links only, no individual surfaces
			// (owner Jan 1, 2027); surfaces live once in Sites Hub.
			const footer =
				html.match(/<footer class="site-footer"[\s\S]*?<\/footer>/)?.[0] ??
				"";
			const footerNav =
				footer.match(/<nav class="site-links" aria-label="Footer">[\s\S]*?<\/nav>/)?.[0] ?? "";
			const footerLinks = [...footerNav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
			expect(footerLinks, `${domain}${path} footer links`).toEqual([
				"/#about", "/#experience", "/#projects", "/sites", "/#contact",
			]);
			for (const surface of surfaces) {
				expect(footer, `${domain}${path} footer ${surface}`).not.toContain(
					`href="https://${surface}.${domain}"`,
				);
			}
			if (path === "/sites") {
				for (const surface of surfaces) {
					const n = html.split(`href="https://${surface}.${domain}"`).length - 1;
					expect(n, `${domain} hub ${surface} once`).toBe(1);
				}
			}
			// Known-bad mutation: re-adding a surface to footer must fail.
			const badFooter = footerNav.replace('href="/sites"', `href="https://study.${domain}"`);
			expect(badFooter).not.toEqual(footerNav);
			expect([...badFooter.matchAll(/href="([^"]+)"/g)].map((m) => m[1])).not.toEqual(footerLinks);
			// Known-bad mutation: re-adding a Study link to the main nav
			// must fail this gate.
			const mutated = html.replace(
				'<nav class="site-nav"',
				`<nav class="site-nav"><a href="https://study.${domain}">Study</a><span data-mutation="`,
			);
			expect(
				navFailures(mutated, domain).length,
				`${domain}${path} mutation`,
			).toBeGreaterThan(0);
		}
	}
});
