import { expect, test } from "@playwright/test";
import {
	isStudyHost,
	isStudyServingHost,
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
	}
	// Localhost/preview: study routes still get study chrome.
	const local = await (await request.get(`${ORIGIN}/dsa`)).text();
	expect(local).toContain('aria-label="Study"');
});
