import { expect, test, type Page } from "@playwright/test";
import { generateKeyPairSync, createSign } from "node:crypto";
import { readFileSync } from "node:fs";
import {
	getIdentity,
	resolveIdentityFromClaim,
	verifyAccessJwt,
} from "../src/lib/travel/auth";
import {
	amapProvider,
	baiduProvider,
	convertDatum,
	gcj02ToWgs84,
	mapProviderForCountry,
	resolveMapPlan,
	wgs84ToGcj02,
} from "../src/lib/travel/geo";
import {
	MAP_PROVIDER_REGISTRY,
	SOURCE_LINKS,
	fillTemplate,
	mapProvidersForCountry,
	sourceLink,
} from "../src/lib/travel/registry";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SOURCE_PACKS, sourcePackById } from "../src/lib/travel/source-packs";
import {
	DESTINATIONS,
	REGISTRY_EXCLUSIONS,
	SELECTION_CRITERIA,
	filterDestinations,
	prepTemplateForPack,
	seedPrepItems,
} from "../src/lib/travel/destinations";
import {
	isAuthServingHost,
	isTravelHost,
	isTravelServingHost,
} from "../src/lib/study/hosts";
import { PLACES } from "../src/lib/travel/content";

const ORIGIN = "http://127.0.0.1:3100";
const TEAM = "https://example.cloudflareaccess.com";
const AUD = "test-aud-tag";

/* ---------------- host mapping ---------------- */

test("travel host mapping: travel + localhost only, never preview", () => {
	expect(isTravelHost("travel.paulpan.net")).toBe(true);
	expect(isTravelHost("travel.panpaul.com")).toBe(true);
	expect(isTravelHost("paulpan.net")).toBe(false);
	expect(isTravelServingHost("travel.paulpan.net")).toBe(true);
	expect(isTravelServingHost("localhost:3100")).toBe(true);
	expect(isTravelServingHost("127.0.0.1:3100")).toBe(true);
	// Previews share prod D1: travel must not serve there.
	expect(isTravelServingHost("feat-x-personal-website.pau.workers.dev")).toBe(false);
	expect(isTravelServingHost("paulpan.net")).toBe(false);
	expect(isTravelServingHost("study.paulpan.net")).toBe(false);
	expect(isTravelServingHost("cooking.panpaul.com")).toBe(false);
	// No Better Auth surface on travel hosts.
	expect(isAuthServingHost("travel.paulpan.net")).toBe(false);
	expect(isAuthServingHost("travel.panpaul.com")).toBe(false);
});

/* ---------------- datum conversion ---------------- */

test("GCJ-02/BD-09 conversion: offset in China, identity outside, round-trips", () => {
	const beijing = { lat: 39.908823, lng: 116.39747 }; // Tiananmen, WGS-84
	const gcj = wgs84ToGcj02(beijing);
	const offset = Math.hypot(gcj.lat - beijing.lat, gcj.lng - beijing.lng);
	expect(offset).toBeGreaterThan(0.001);
	expect(offset).toBeLessThan(0.01);
	const back = gcj02ToWgs84(gcj);
	expect(Math.abs(back.lat - beijing.lat)).toBeLessThan(1e-6);
	expect(Math.abs(back.lng - beijing.lng)).toBeLessThan(1e-6);

	const bd = convertDatum(beijing, "wgs84", "bd09");
	const bdBack = convertDatum(bd, "bd09", "wgs84");
	expect(Math.abs(bdBack.lat - beijing.lat)).toBeLessThan(1e-5);
	expect(Math.abs(bdBack.lng - beijing.lng)).toBeLessThan(1e-5);
	expect(convertDatum(beijing, "wgs84", "gcj02")).toEqual(gcj);

	const nyc = { lat: 40.6413, lng: -73.7781 }; // JFK, outside China
	expect(wgs84ToGcj02(nyc)).toEqual(nyc);
	expect(gcj02ToWgs84(nyc)).toEqual(nyc);
});

test("map providers convert datum at the edge and deep-link", () => {
	const beijing = { lat: 39.908823, lng: 116.39747 };
	const amap = amapProvider.deepLink({ name: "天安门", point: beijing });
	const gcj = wgs84ToGcj02(beijing);
	expect(amap).toContain(`${gcj.lng},${gcj.lat}`);
	expect(amap).not.toContain(`${beijing.lng},${beijing.lat}`);
	const baidu = baiduProvider.deepLink({ name: "天安门", point: beijing });
	expect(baidu).toContain("coord_type=bd09ll");
	expect(mapProviderForCountry("CN").id).toBe("amap");
	expect(mapProviderForCountry("KR").id).toBe("naver");
	expect(mapProviderForCountry("US").id).toBe("osm");
	// Deep link is secondary; embedding is the SDK (registry-driven).
	expect(amap).toContain("uri.amap.com");
});

test("source pack registry ids match migration seed", () => {
	const sql =
		readFileSync("migrations/0013_travel_portal.sql", "utf8") +
		readFileSync("migrations/0014_travel_destinations.sql", "utf8") +
		readFileSync("migrations/0015_travel_objective_registry.sql", "utf8") +
		readFileSync("migrations/0018_travel_blind_registry.sql", "utf8");
	for (const pack of SOURCE_PACKS) {
		expect(sql, pack.id).toContain(`('${pack.id}', '${pack.countryCode}'`);
	}
	// China pack carries the local ecosystem.
	const cn = SOURCE_PACKS.find((p) => p.id === "cn");
	expect(cn?.sources.map((s) => s.name)).toEqual(
		expect.arrayContaining(["Amap", "Dianping", "Xiaohongshu", "Ctrip", "12306"]),
	);
	expect(cn?.datum).toBe("gcj02");
	// Japan/Korea packs carry their local ecosystems.
	const jp = SOURCE_PACKS.find((p) => p.id === "jp");
	expect(jp?.sources.map((s) => s.name)).toEqual(
		expect.arrayContaining(["Tabelog", "NAVITIME", "Jalan"]),
	);
	const kr = SOURCE_PACKS.find((p) => p.id === "kr");
	expect(kr?.sources.map((s) => s.name)).toEqual(
		expect.arrayContaining(["Naver Map", "KakaoMap", "CatchTable"]),
	);
});

test("destination registry matches migration seed; prep templates derive from packs", () => {
	const sql =
		readFileSync("migrations/0014_travel_destinations.sql", "utf8") +
		readFileSync("migrations/0015_travel_objective_registry.sql", "utf8") +
		readFileSync("migrations/0018_travel_blind_registry.sql", "utf8");
	for (const d of DESTINATIONS) {
		// Seeded by insert, or renamed by update (New York City).
		expect(
			sql.includes(`('${d.id}', 'owner', '${d.name}'`) ||
				sql.includes(`name = '${d.name}'`),
			d.id,
		).toBe(true);
		const prep = seedPrepItems(d, sourcePackById(d.packId));
		expect(prep.length, d.id).toBeGreaterThan(0);
		// Base checklist items are in the migration seed; pack-derived
		// extras track current pack sources (content completion).
		for (const item of prep.slice(0, 11)) {
			expect(sql, item.id).toContain(`('${item.id}', 'owner', '${d.id}'`);
		}
		// Every destination carries provenance or an explicit gap.
		expect(d.source.length, d.id).toBeGreaterThan(0);
		expect(d.researchTodos.length, d.id).toBeGreaterThan(0);
	}
	// Destinations failing objective criteria are absent.
	for (const id of [
		"merida",
		"guangzhou",
		// Not on the blind-derived registry (migration 0018).
		"hong-kong",
		"lisbon",
		"astana",
		"los-angeles",
		"toronto",
		"berlin",
		"barcelona",
		"amsterdam",
		"athens",
		"prague",
		"jerusalem",
		"bali",
		"kuala-lumpur",
	]) {
		expect(DESTINATIONS.map((d) => d.id), id).not.toContain(id);
	}
	// China pack template adds datum + payment/rail setup items.
	const cnTemplate = prepTemplateForPack(sourcePackById("cn"));
	expect(cnTemplate.some((i) => i.label.includes("GCJ02"))).toBe(true);
	expect(cnTemplate.length).toBeGreaterThan(
		prepTemplateForPack(sourcePackById("us")).length,
	);
	// Trip tables dropped by the pivot migration.
	for (const table of [
		"travel_trips",
		"travel_flight_legs",
		"travel_stays",
		"travel_ground_transport",
		"travel_decisions",
		"travel_packing_items",
	]) {
		expect(sql).toContain(`DROP TABLE IF EXISTS ${table};`);
	}
});

test("destination filter: search, region, status", () => {
	expect(
		filterDestinations(DESTINATIONS, { query: "tokyo", region: "", status: "" }).map(
			(d) => d.id,
		),
	).toEqual(["tokyo"]);
	expect(
		filterDestinations(DESTINATIONS, {
			query: "",
			region: "East Asia",
			status: "prepped",
		}).map((d) => d.id),
	).toEqual(expect.arrayContaining(["tokyo", "seoul", "taipei", "beijing"]));
	expect(
		filterDestinations(DESTINATIONS, { query: "zzzz", region: "", status: "" }),
	).toEqual([]);
});

/* ---------------- Access JWT contract ---------------- */

function makeKeys() {
	const { publicKey, privateKey } = generateKeyPairSync("rsa", {
		modulusLength: 2048,
	});
	const jwk = publicKey.export({ format: "jwk" }) as {
		kty: string;
		n: string;
		e: string;
	};
	return { privateKey, jwk: { ...jwk, kid: "test-kid", alg: "RS256" } };
}

function signJwt(
	privateKey: ReturnType<typeof generateKeyPairSync>["privateKey"],
	claims: Record<string, unknown>,
): string {
	const enc = (obj: unknown) =>
		Buffer.from(JSON.stringify(obj)).toString("base64url");
	const data = `${enc({ alg: "RS256", kid: "test-kid", typ: "JWT" })}.${enc(claims)}`;
	const signer = createSign("RSA-SHA256");
	signer.update(data);
	const signature = signer.sign(privateKey).toString("base64url");
	return `${data}.${signature}`;
}

test("Access JWT contract: valid passes, every failure is null", async () => {
	const { privateKey, jwk } = makeKeys();
	const fetchJwks = async () => [jwk];
	const now = Math.floor(Date.now() / 1000);
	const base = {
		sub: "subject-1",
		email: "personal@panpaul.com",
		aud: AUD,
		iss: TEAM,
		exp: now + 3600,
		iat: now,
		type: "app",
	};
	const opts = { teamDomain: TEAM, audiences: [AUD], fetchJwks };

	const valid = signJwt(privateKey, base);
	expect((await verifyAccessJwt(valid, opts))?.email).toBe(
		"personal@panpaul.com",
	);
	// Expired.
	expect(
		await verifyAccessJwt(signJwt(privateKey, { ...base, exp: now - 10 }), opts),
	).toBeNull();
	// Wrong audience.
	expect(
		await verifyAccessJwt(signJwt(privateKey, { ...base, aud: "other" }), opts),
	).toBeNull();
	// Wrong issuer.
	expect(
		await verifyAccessJwt(
			signJwt(privateKey, { ...base, iss: "https://evil.cloudflareaccess.com" }),
			opts,
		),
	).toBeNull();
	// Tampered payload (signature no longer matches).
	const [h, , sig] = valid.split(".");
	const forged = `${h}.${Buffer.from(
		JSON.stringify({ ...base, email: "attacker@example.com" }),
	).toString("base64url")}.${sig}`;
	expect(await verifyAccessJwt(forged, opts)).toBeNull();
	// Missing / malformed.
	expect(await verifyAccessJwt("", opts)).toBeNull();
	expect(await verifyAccessJwt("not-a-jwt", opts)).toBeNull();
	// Unknown kid.
	expect(
		await verifyAccessJwt(valid, {
			...opts,
			fetchJwks: async () => [{ ...jwk, kid: "other-kid" }],
		}),
	).toBeNull();
});

/* ---------------- identity resolution ---------------- */

function fakeDb() {
	const links = new Map<string, { user_id: string; email: string; role: string }>();
	const users = new Map([
		["personal@panpaul.com", { id: "owner", email: "personal@panpaul.com", role: "owner" }],
	]);
	return {
		links,
		prepare(sql: string) {
			let args: unknown[] = [];
			return {
				bind(...a: unknown[]) {
					args = a;
					return this;
				},
				async first() {
					if (sql.includes("travel_identity_links")) {
						return links.get(`${args[0]}:${args[1]}`) ?? null;
					}
					if (sql.includes("travel_users")) {
						return users.get(String(args[0])) ?? null;
					}
					return null;
				},
				async run() {
					if (sql.includes("INSERT OR IGNORE INTO travel_identity_links")) {
						const key = `${args[0]}:${args[1]}`;
						if (!links.has(key)) {
							links.set(key, {
								user_id: String(args[2]),
								email: "personal@panpaul.com",
								role: "owner",
							});
						}
					}
					return { meta: { changes: 1 } };
				},
			};
		},
	};
}

test("identity resolution: claim by email, pin subject, unknown gets null", async () => {
	const db = fakeDb() as unknown as D1Database;
	// First login: unknown subject, owner email -> claims owner row.
	const first = await resolveIdentityFromClaim(db, "cloudflare-access", {
		subject: "sub-1",
		email: "Personal@Panpaul.com",
	});
	expect(first).toEqual({
		userId: "owner",
		email: "personal@panpaul.com",
		role: "owner",
		provider: "cloudflare-access",
	});
	// Second login: subject pinned, email no longer consulted.
	const second = await resolveIdentityFromClaim(db, "cloudflare-access", {
		subject: "sub-1",
		email: "changed@example.com",
	});
	expect(second?.userId).toBe("owner");
	// Unknown email, unknown subject: no auto-provisioning.
	expect(
		await resolveIdentityFromClaim(db, "cloudflare-access", {
			subject: "sub-2",
			email: "stranger@example.com",
		}),
	).toBeNull();
	// Service token without a pre-seeded link: null.
	expect(
		await resolveIdentityFromClaim(db, "cloudflare-access", {
			subject: "svc-1",
			isServiceToken: true,
		}),
	).toBeNull();
});

test("getIdentity fails closed: unset Access vars, dev off-localhost", async () => {
	const req = new Request("https://travel.paulpan.net/", {
		headers: { host: "travel.paulpan.net" },
	});
	expect(
		await getIdentity(req, { env: { TRAVEL_AUTH_PROVIDER: "access" }, db: null }),
	).toBeNull();
	expect(
		await getIdentity(req, {
			env: {
				TRAVEL_AUTH_PROVIDER: "access",
				CF_ACCESS_TEAM_DOMAIN: TEAM,
				TRAVEL_ACCESS_AUDS: AUD,
			},
			db: null,
		}),
	).toBeNull(); // no JWT header
	// Dev adapter refuses production hosts even if env says dev.
	expect(
		await getIdentity(req, { env: { TRAVEL_AUTH_PROVIDER: "dev" } }),
	).toBeNull();
	const local = new Request("http://localhost:3100/", {
		headers: { host: "localhost:3100" },
	});
	expect(
		(await getIdentity(local, { env: { TRAVEL_AUTH_PROVIDER: "dev" } }))
			?.role,
	).toBe("owner");
	// Unknown provider: closed.
	expect(
		await getIdentity(local, { env: { TRAVEL_AUTH_PROVIDER: "bogus" } }),
	).toBeNull();
});

/* ---------------- HTTP surface ---------------- */

test("travel hosts: signed-out blocked, noindex, bare title, travel chrome", async ({
	request,
}) => {
	for (const host of ["travel.paulpan.net", "travel.panpaul.com"]) {
		const home = await request.get(`${ORIGIN}/`, { headers: { host } });
		expect(home.status(), host).toBe(200);
		const body = await home.text();
		expect(body, host).toContain("Sign-in required");
		expect(body, host).toContain("noindex");
		expect(body, host).toContain("<title>Travel</title>");
		expect(body, host).toContain('aria-label="Travel"');
		// No destination data leaks signed-out.
		expect(body, host).not.toContain("Hong Kong");
		for (const route of ["/knowledge", "/source-packs", "/destinations/tokyo"]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${route}`).toBe(200);
			expect(await res.text(), `${host}${route}`).toContain(
				"Sign-in required",
			);
		}
		// APIs fail closed with 403.
		const api = await request.get(`${ORIGIN}/api/travel/destinations`, {
			headers: { host },
		});
		expect(api.status(), host).toBe(403);
		const prep = await request.post(`${ORIGIN}/api/travel/prep`, {
			headers: { host },
			data: { itemId: "x", done: true },
		});
		expect(prep.status(), host).toBe(403);
		// Trip feature removed entirely: trip routes 404 even here.
		for (const route of ["/trips", "/trips/anything", "/api/travel/trips"]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
		const packing = await request.post(`${ORIGIN}/api/travel/packing`, {
			headers: { host },
			data: { itemId: "x", packed: true },
		});
		expect(packing.status(), host).toBe(404);
		// Other surfaces + auth 404 on travel hosts.
		for (const route of [
			"/system-design",
			"/dsa",
			"/recipes",
			"/quiz",
			"/sign-in",
			"/account",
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

test("travel routes 404 on every non-travel host; main nav hides Travel", async ({
	request,
}) => {
	for (const host of [
		"paulpan.net",
		"panpaul.com",
		"study.paulpan.net",
		"cooking.paulpan.net",
		"etch.panpaul.com",
		"writing.paulpan.net",
		"apologetics.panpaul.com",
		"feat-x-personal-website.pau.workers.dev",
	]) {
		for (const route of [
			"/travel",
			"/knowledge",
			"/source-packs",
			"/trips/anything",
			"/destinations/tokyo",
			"/api/travel/destinations",
			"/api/travel/trips",
		]) {
			const res = await request.get(`${ORIGIN}${route}`, {
				headers: { host },
				maxRedirects: 0,
			});
			expect(res.status(), `${host}${route}`).toBe(404);
		}
	}
	// Deliberately unlisted: no Travel link in main nav/footer.
	for (const host of ["paulpan.net", "panpaul.com"]) {
		const home = await (
			await request.get(`${ORIGIN}/`, { headers: { host } })
		).text();
		expect(home, host).not.toContain(`travel.${host}`);
		expect(home, host).not.toContain(">Travel<");
	}
	// Sitemap omits travel.
	const sitemap = await (
		await request.get(`${ORIGIN}/sitemap.xml`, {
			headers: { host: "paulpan.net" },
		})
	).text();
	expect(sitemap).not.toContain("travel.");
});

/* ---------------- clipping gate ---------------- */

async function clippingFailures(page: Page): Promise<string[]> {
	return page.evaluate(() => {
		const failures: string[] = [];
		const docOverflow =
			document.documentElement.scrollWidth - window.innerWidth;
		if (docOverflow > 1) failures.push(`document overflow ${docOverflow}px`);
		const main = document.querySelector("main.travel-main");
		if (!main) return ["no travel main"];
		const rect = main.getBoundingClientRect();
		if (rect.left < -1 || rect.right > window.innerWidth + 1) {
			failures.push("main column extends past viewport");
		}
		for (const el of main.querySelectorAll("h1, h2, h3, p, li, a, label")) {
			const node = el as HTMLElement;
			if (node.scrollWidth > node.clientWidth + 1) {
				failures.push(
					`text block overflow: <${node.tagName.toLowerCase()}> "${(node.textContent ?? "").slice(0, 40)}"`,
				);
			}
		}
		return failures;
	});
}

test("travel blocked surface passes clipping gate at 390px and 360px", async ({
	page,
}) => {
	// Blocked page is the signed-out surface; populated surfaces
	// share the same .travel-main column/cards and are audited in
	// dev-identity local runs (docs/travel.md).
	// Localhost serves travel routes for dev; with the default
	// Access provider and no JWT this is the blocked surface.
	for (const width of [390, 360]) {
		await page.setViewportSize({ width, height: 844 });
		await page.goto(`${ORIGIN}/knowledge`);
		await expect(page.locator("main.travel-main")).toBeVisible();
		await expect(page.getByText("Sign-in required")).toBeVisible();
		expect(await clippingFailures(page), `width ${width}`).toEqual([]);
	}
});

test("travel clipping gate fails on known-bad mutation (break-the-fix)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto(`${ORIGIN}/knowledge`);
	await expect(page.locator("main.travel-main")).toBeVisible();
	expect(await clippingFailures(page)).toEqual([]);
	await expect
		.poll(async () => {
			await page.evaluate(() => {
				const text = document.querySelector(
					"main.travel-main p",
				) as HTMLElement | null;
				if (text) {
					text.textContent = "x".repeat(240);
					text.style.whiteSpace = "nowrap";
					text.style.overflowWrap = "normal";
				}
			});
			return (await clippingFailures(page)).length;
		})
		.toBeGreaterThan(0);
});

test("objective registry: criteria-first coverage, no personal-interest category", () => {
	// Criteria documented in code and docs.
	expect(SELECTION_CRITERIA.length).toBeGreaterThanOrEqual(6);
	expect(REGISTRY_EXCLUSIONS.length).toBeGreaterThan(0);
	const docs = readFileSync("docs/travel.md", "utf8");
	for (const heading of [
		"Selection criteria",
		"Geographic coverage",
		"Source-ecosystem diversity",
		"Prep-complexity diversity",
		"Fully objective registry",
		"Blind derivation",
	]) {
		expect(docs, heading).toContain(heading);
	}
	// Every inhabited continent / major region represented.
	const regions = new Set(DESTINATIONS.map((d) => d.region));
	for (const region of [
		"North America",
		"South America",
		"Europe",
		"Middle East",
		"Africa",
		"South Asia",
		"Southeast Asia",
		"East Asia",
		"Central Asia",
		"Oceania",
	]) {
		expect(regions.has(region), region).toBe(true);
	}
	// Every destination states why it is in the registry.
	for (const d of DESTINATIONS) {
		expect(d.rationale.length, d.id).toBeGreaterThan(10);
		expect(sourcePackById(d.packId), d.id).not.toBeNull();
		expect(d.lat, d.id).not.toBeNull();
		expect(d.lng, d.id).not.toBeNull();
	}
	for (const d of DESTINATIONS) {
		expect(d.status, d.id).not.toBe("wishlist");
		expect(d.whyGo, d.id).not.toContain("Research TODO");
		expect(/^\d{4}-\d{2}-\d{2}$/.test(d.checkedOn), d.id).toBe(true);
	}
	// Flagged entries say so in their rationale.
	for (const id of [
		"havana",
		"moscow",
		"tehran",
		"lagos",
		"addis-ababa",
		"pyongyang",
	]) {
		expect(
			DESTINATIONS.find((d) => d.id === id)?.rationale,
			id,
		).toContain("FLAGGED");
	}
	// Source-ecosystem diversity: non-Google ecosystems present.
	const packIds = new Set(SOURCE_PACKS.map((p) => p.id));
	for (const id of ["cn", "kr", "jp", "ru", "th", "id", "ke", "in"]) {
		expect(packIds.has(id), id).toBe(true);
	}
});

test("map library adapters: selection per country, datum, key-absent fallback", () => {
	// Local ecosystem first, MapLibre/OSM elsewhere.
	expect(mapProvidersForCountry("CN").map((p) => p.id)).toEqual([
		"amap",
		"baidu",
		"tencent",
	]);
	expect(mapProvidersForCountry("KR").map((p) => p.id)).toEqual([
		"naver",
		"kakao",
	]);
	expect(mapProvidersForCountry("RU").map((p) => p.id)).toEqual(["yandex"]);
	expect(mapProvidersForCountry("FR").map((p) => p.id)).toEqual(["osm"]);
	expect(mapProviderForCountry("CN").id).toBe("amap");
	expect(mapProviderForCountry("KR").id).toBe("naver");
	expect(mapProviderForCountry("UZ").id).toBe("yandex");
	// Datum per provider.
	const datumOf = (id: string) =>
		MAP_PROVIDER_REGISTRY.find((p) => p.id === id)?.datum;
	expect(datumOf("amap")).toBe("gcj02");
	expect(datumOf("tencent")).toBe("gcj02");
	expect(datumOf("baidu")).toBe("bd09");
	expect(datumOf("kakao")).toBe("wgs84");
	expect(datumOf("yandex")).toBe("wgs84");
	// Key absent: local SDK inert, MapLibre fallback, explicit state.
	const noKey = resolveMapPlan("CN", null, new Set());
	expect(noKey.local.id).toBe("amap");
	expect(noKey.render.id).toBe("osm");
	expect(noKey.keyMissing).toBe(true);
	expect(noKey.keyEnvVar).toBe("TRAVEL_MAP_AMAP_KEY");
	// Key present (mocked env): local SDK renders.
	const withKey = resolveMapPlan(
		"CN",
		"baidu",
		new Set(["TRAVEL_MAP_BAIDU_AK"]),
	);
	expect(withKey.render.id).toBe("baidu");
	expect(withKey.keyMissing).toBe(false);
	// Keyless country always renders MapLibre, never keyMissing.
	const france = resolveMapPlan("FR", null, new Set());
	expect(france.render.id).toBe("osm");
	expect(france.keyMissing).toBe(false);
	// Every key-gated provider names its env var + registration.
	for (const def of MAP_PROVIDER_REGISTRY) {
		if (def.id === "osm") {
			expect(def.keyEnvVar).toBeNull();
		} else {
			expect(def.keyEnvVar, def.id).toMatch(/^TRAVEL_MAP_/);
			expect(def.registrationUrl, def.id).toBeTruthy();
			expect(def.freeTier.length, def.id).toBeGreaterThan(20);
			expect(def.eligibility.length, def.id).toBeGreaterThan(20);
		}
	}
});

test("URL registry: well-formed https, templates fill, source coverage", () => {
	for (const def of MAP_PROVIDER_REGISTRY) {
		for (const url of [def.homepage, def.docsUrl, def.registrationUrl]) {
			if (!url) continue;
			expect(new URL(url).protocol, `${def.id} ${url}`).toBe("https:");
		}
		const deep = fillTemplate(def.deepLinkTemplate, {
			lat: 1.5,
			lng: 2.5,
			name: "A B",
			address: "C D",
		});
		expect(deep, def.id).not.toContain("{");
		expect(new URL(deep).protocol).toBe("https:");
		if (def.sdk.loaderTemplate) {
			const loader = fillTemplate(def.sdk.loaderTemplate, {
				key: "test-key",
				lang: "en_US",
			});
			expect(loader, def.id).toContain("test-key");
			expect(loader, def.id).not.toContain("{");
		}
	}
	for (const [packId, links] of Object.entries(SOURCE_LINKS)) {
		for (const [name, link] of Object.entries(links)) {
			expect(new URL(link.url).protocol, `${packId}/${name}`).toBe("https:");
		}
	}
	// Every pack source either has a registry URL or is explicitly
	// unverified (absence in SOURCE_LINKS renders "URL unverified").
	let linked = 0;
	let unverified = 0;
	for (const pack of SOURCE_PACKS) {
		for (const source of pack.sources) {
			if (sourceLink(pack.id, source.name)) linked++;
			else unverified++;
		}
	}
	expect(linked).toBeGreaterThan(40);
	expect(unverified).toBeGreaterThan(0);
	// Docs carry the provider matrix.
	const docs = readFileSync("docs/travel.md", "utf8");
	for (const term of [
		"Map libraries",
		"TRAVEL_MAP_AMAP_KEY",
		"TRAVEL_MAP_KAKAO_JS_KEY",
		"TRAVEL_MAP_NAVER_KEY_ID",
		"TRAVEL_MAP_YANDEX_KEY",
		"TRAVEL_MAP_BAIDU_AK",
		"registry.ts",
	]) {
		expect(docs, term).toContain(term);
	}
});

test("no hard-coded external URLs in travel logic outside registry", () => {
	const roots = [
		"src/lib/travel",
		"src/components/Travel",
		"src/app/travel",
		"src/app/destinations",
		"src/app/knowledge",
		"src/app/source-packs",
	];
	const allowlist = new Set([
		"src/lib/travel/registry.ts", // the registry itself: data
		"src/lib/travel/auth.ts", // https:// scheme prefix only
	]);
	const offenders: string[] = [];
	const walk = (dir: string) => {
		for (const entry of readdirSync(dir)) {
			const path = join(dir, entry);
			if (statSync(path).isDirectory()) walk(path);
			else if (/\.(ts|tsx)$/.test(entry) && !allowlist.has(path)) {
				const text = readFileSync(path, "utf8");
				for (const match of text.matchAll(/https?:\/\/[^\s"'`]+/g)) {
					offenders.push(`${path}: ${match[0]}`);
				}
			}
		}
	};
	for (const root of roots) walk(root);
	expect(offenders).toEqual([]);
});

test("no assumed home base / residence / personal-context framing", () => {
	// Owner correction Dec 26, 2026: "you should not assume new
	// york is my home base". Registry data is origin-neutral.
	const data = JSON.stringify({ DESTINATIONS, SOURCE_PACKS }).toLowerCase();
	const surfaces = [
		"src/lib/travel/destinations.ts",
		"src/lib/travel/data-server.ts",
		"src/components/Travel/TravelApp.tsx",
		"src/components/Travel/TravelClient.tsx",
		"docs/travel.md",
	]
		.map((f) => readFileSync(f, "utf8"))
		.join("\n")
		.toLowerCase();
	for (const banned of [
		"home base",
		"home-base",
		"great neck",
		"family in california",
		"repeat-visit",
		"uber from home",
		"from office",
		"owner-interest",
		"prompt-seeded",
		"remote-work candidate",
		"current trip",
	]) {
		expect(data, banned).not.toContain(banned);
		expect(surfaces, banned).not.toContain(banned);
	}
	// Migration 0017 removes the category and failing destinations.
	const m17 = readFileSync(
		"migrations/0017_travel_fully_objective.sql",
		"utf8",
	);
	expect(m17).toContain("DROP COLUMN origin");
	expect(m17).toContain("'guangzhou'");
	expect(m17).toContain("'merida'");
	for (const id of ["new-york"]) {
		const d = DESTINATIONS.find((x) => x.id === id);
		expect(d?.status, id).toBe("prepped");
	}
	const migration = readFileSync(
		"migrations/0016_travel_no_home_base.sql",
		"utf8",
	);
	expect(migration).toContain("new-york");
	expect(migration).toContain("los-angeles");
});

test("blind-derived registry: exact destination set, migration 0018", () => {
	// Derived Dec 28, 2026 by an external agent given only the
	// generic product description + selection criteria (no
	// personal context, no prior list). This set is that output.
	const blindIds = [
		"accra", "addis-ababa", "almaty", "auckland", "bangkok",
		"beijing", "bishkek", "bogota", "buenos-aires", "cairo",
		"cape-town", "colombo", "delhi", "dhaka", "dubai", "hanoi",
		"havana", "istanbul", "jakarta", "kathmandu", "lagos",
		"lima", "london", "manila", "marrakech", "mexico-city",
		"moscow", "mumbai", "muscat", "nairobi", "new-york",
		"panama-city", "paris", "pyongyang", "reykjavik",
		"rio-de-janeiro", "riyadh", "rome", "san-jose", "santiago",
		"seoul", "shanghai", "singapore", "suva", "sydney",
		"taipei", "tashkent", "tehran", "tokyo", "ulaanbaatar",
		"vancouver",
	];
	expect(DESTINATIONS.map((d) => d.id).sort()).toEqual(blindIds);
	const m18 = readFileSync(
		"migrations/0018_travel_blind_registry.sql",
		"utf8",
	);
	for (const id of ["hong-kong", "lisbon", "astana", "los-angeles"]) {
		expect(m18, id).toContain(`'${id}'`);
	}
	// Every destination's pack exists; packs cover exactly the
	// registry countries.
	const packIds = new Set(SOURCE_PACKS.map((p) => p.id));
	for (const d of DESTINATIONS) expect(packIds.has(d.packId), d.id).toBe(true);
	expect([...packIds].sort()).toEqual(
		[...new Set(DESTINATIONS.map((d) => d.packId))].sort(),
	);
});

test("content completion: every destination + pack meets prep standard", () => {
	const flagged = new Set([
		"havana", "moscow", "tehran", "lagos", "addis-ababa", "pyongyang",
	]);
	const fields = [
		"summary", "whyGo", "bestSeason", "entryVisa", "moneyPayment",
		"connectivity", "gettingAround", "stayAreas", "safety", "budgetNotes",
	] as const;
	for (const d of DESTINATIONS) {
		for (const f of fields) {
			expect(d[f].length, `${d.id}.${f}`).toBeGreaterThan(40);
			expect(d[f], `${d.id}.${f}`).not.toContain("Research TODO");
			expect(d[f], `${d.id}.${f}`).not.toContain("skeleton");
		}
		expect(d.status, d.id).toBe(flagged.has(d.id) ? "researching" : "prepped");
		expect(d.source.length, d.id).toBeGreaterThan(10);
		const places = PLACES.filter((pl) => pl.destinationId === d.id);
		expect(places.length, d.id).toBeGreaterThanOrEqual(4);
		for (const pl of places) {
			expect(pl.lat, pl.id).not.toBeNull();
			expect(pl.checkedOn, pl.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		}
	}
	for (const pack of SOURCE_PACKS) {
		expect(pack.sources.length, pack.id).toBeGreaterThanOrEqual(4);
		expect(pack.practicalities.length, pack.id).toBeGreaterThanOrEqual(3);
		for (const src of pack.sources) {
			expect(src.note, `${pack.id}/${src.name}`).not.toContain("structure seed");
			const link = sourceLink(pack.id, src.name);
			if (link) expect(link.url, `${pack.id}/${src.name}`).toMatch(/^https:\/\//);
		}
		for (const item of pack.practicalities) {
			expect(item, pack.id).not.toContain("research TODOs");
		}
	}
	// Migration 0019 mirrors the content for prod D1.
	const m19 = readFileSync(
		"migrations/0019_travel_content_completion.sql",
		"utf8",
	);
	for (const d of DESTINATIONS) expect(m19, d.id).toContain(`'${d.id}'`);
	for (const pack of SOURCE_PACKS) expect(m19, pack.id).toContain(`'${pack.id}'`);
});
