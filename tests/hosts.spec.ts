import { expect, test } from "@playwright/test";
import {
	cookingHostForMainHost,
	etchHomeHref,
	etchHostForMainHost,
	isAuthServingHost,
	isCookingHost,
	isCookingServingHost,
	isEtchHost,
	isEtchServingHost,
	isStudyHost,
	mainSiteForHost,
	isStudyServingHost,
	parentSiteForHost,
	parentSiteForStudyHost,
	studyHostForMainHost,
} from "../src/lib/study/hosts";

const ORIGIN = "http://127.0.0.1:3100";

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
		href: "https://paulpan.net",
	});
	expect(parentSiteForStudyHost("study.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com",
	});
	expect(parentSiteForStudyHost("localhost:3100").label).toBe("paulpan.net");
	expect(parentSiteForStudyHost("feat-x.workers.dev").label).toBe("paulpan.net");
	expect(mainSiteForHost("paulpan.net")).toEqual({
		domain: "paulpan.net",
		studyHref: "https://study.paulpan.net",
		cookingHref: "https://cooking.paulpan.net",
		etchHref: "https://etch.paulpan.net",
	});
	expect(mainSiteForHost("panpaul.com")).toEqual({
		domain: "panpaul.com",
		studyHref: "https://study.panpaul.com",
		cookingHref: "https://cooking.panpaul.com",
		etchHref: "https://etch.panpaul.com",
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
		href: "https://panpaul.com",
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
		href: "https://paulpan.net",
	});
	expect(parentSiteForHost("cooking.panpaul.com")).toEqual({
		label: "panpaul.com",
		href: "https://panpaul.com",
	});
	expect(mainSiteForHost("cooking.panpaul.com").domain).toBe("panpaul.com");
	expect(mainSiteForHost("www.panpaul.com").domain).toBe("panpaul.com");
	expect(mainSiteForHost("localhost:3100").domain).toBe("paulpan.net");
	expect(mainSiteForHost("feat-x.workers.dev").domain).toBe("paulpan.net");
});

test("study subdomains serve the hub natively at the root", async ({
	request,
}) => {
	for (const host of ["study.paulpan.net", "study.panpaul.com"]) {
		for (const [route, heading] of [
			["/", "Study"],
			["/system-design", "System Design Study"],
			["/dsa", "Data Structures"],
			["/library", "Language Library"],
			["/leadership", "Leadership Study"],
			["/gpu", "GPU Systems Study"],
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

test("main-site nav and footer link Etch paired to the serving domain", async ({
	request,
}) => {
	for (const [host, etchHref] of [
		["paulpan.net", "https://etch.paulpan.net"],
		["panpaul.com", "https://etch.panpaul.com"],
	] as const) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		// Nav + footer both carry the Etch tab, paired to this domain.
		const etchLinks = home.split(`href="${etchHref}"`).length - 1;
		expect(etchLinks, host).toBeGreaterThanOrEqual(2);
		expect(home, host).toContain(">Etch<");
		const other =
			etchHref === "https://etch.paulpan.net"
				? "https://etch.panpaul.com"
				: "https://etch.paulpan.net";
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
		// External link matches the host's own parent domain, header + footer.
		expect(hub.split(`href="https://${parent}"`).length - 1, host).toBeGreaterThanOrEqual(2);
		expect(hub, host).toContain(`>${parent}<!-- -->`);
		expect(hub, host).not.toContain(`href="https://${other}"`);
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
		expect(home, host).toContain(`href="https://${parent}"`);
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
		for (const route of ["/finance/compounding", "/quiz", "/big-ideas", "/etch"]) {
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
