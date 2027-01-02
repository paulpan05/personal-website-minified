import registry from "../surface-registry.json";

/**
 * Subdomain host routing, derived from the single surface registry
 * (src/lib/surface-registry.json): every surface, its canonical
 * subdomain on both main domains, launch status (live / owner-only /
 * not-live), indexability, Sites Hub listing, Google OAuth env
 * prefix, content directory, and dev/preview route live there and
 * nowhere else. Add or launch a surface by editing the registry in
 * the same change that attaches its custom domains; this module,
 * src/lib/surfaces.ts, and every consumer derive from it.
 *
 * Both subdomains of a surface serve it identically and both are
 * production (self-canonical per serving host); *.panpaul.com pairs
 * with panpaul.com, *.paulpan.net with paulpan.net. Main hosts 404
 * surface paths via the host guards (src/lib/study/host-guard.ts).
 */
export interface SurfaceRegistryEntry {
	id: string;
	label: string;
	/** Canonical subdomain label, or null for the apex main site. */
	subdomain: string | null;
	status: "live" | "owner-only" | "not-live";
	indexable: boolean;
	/** Sites Hub listing, or null when unlisted (apex, owner-only,
	 * not-live surfaces are never listed). */
	hub: { order: number; blurb: string; audience: string } | null;
	/** Prefix of the surface's <PREFIX>_GOOGLE_CLIENT_ID/SECRET pair,
	 * with no trailing underscore ("" for Study's bare GOOGLE_*), or
	 * null when the surface has no Google sign-in (apex, Writing,
	 * Travel). Consumers build `${prefix}_GOOGLE_CLIENT_ID`. */
	authEnvPrefix: string | null;
	/** Static content asset directory, or null when content is not
	 * a public/ asset tree (D1-backed or not built yet). */
	contentDir: string | null;
	/** Home route on dev/preview hosts, or null when the surface
	 * has no preview route (serves at / on its own hosts only). */
	previewRoute: string | null;
}

export const SURFACE_REGISTRY: {
	mainHosts: string[];
	sitesHubRoute: string;
	surfaces: SurfaceRegistryEntry[];
} = registry as {
	mainHosts: string[];
	sitesHubRoute: string;
	surfaces: SurfaceRegistryEntry[];
};

const byId = new Map(SURFACE_REGISTRY.surfaces.map((s) => [s.id, s]));

function entry(id: string): SurfaceRegistryEntry {
	const found = byId.get(id);
	if (!found) throw new Error(`surface-registry: unknown surface "${id}"`);
	return found;
}

/** Bare hostname: lowercase, port stripped. */
function bareHost(host: string): string {
	return host.toLowerCase().split(":")[0];
}

/** Both production hosts of a surface, mainHosts order. */
function hostsFor(id: string): readonly [string, string] {
	const { subdomain } = entry(id);
	const [first, second] = SURFACE_REGISTRY.mainHosts;
	return [`${subdomain}.${first}`, `${subdomain}.${second}`] as const;
}

function isHostOf(id: string, host: string): boolean {
	return (hostsFor(id) as readonly string[]).includes(bareHost(host));
}

/** Surface subdomain paired with a main host, or null. */
function hostForMainHost(id: string, host: string): string | null {
	const h = bareHost(host);
	for (const main of SURFACE_REGISTRY.mainHosts) {
		if (h === main || h === `www.${main}`)
			return `${entry(id).subdomain}.${main}`;
	}
	return null;
}

function previewRouteFor(id: string): string {
	const route = entry(id).previewRoute;
	if (!route) throw new Error(`surface-registry: "${id}" has no previewRoute`);
	return route;
}

/** Home link for a surface: `/` on its own hosts, preview route else. */
function homeHrefFor(id: string, host: string): string {
	return isHostOf(id, host) ? "/" : previewRouteFor(id);
}

export const STUDY_HOSTS = hostsFor("study");
export const COOKING_HOSTS = hostsFor("cooking");
export const ETCH_HOSTS = hostsFor("etch");
export const WRITING_HOSTS = hostsFor("writing");
export const APOLOGETICS_HOSTS = hostsFor("apologetics");
export const GEOGRAPHY_HOSTS = hostsFor("geography");
export const BIOLOGY_HOSTS = hostsFor("biology");
export const HISTORY_HOSTS = hostsFor("history");
export const LITERATURE_HOSTS = hostsFor("literature");
export const ART_HOSTS = hostsFor("art");
export const FAITHTECH_HOSTS = hostsFor("faithtech");
export const EARTH_ASTRONOMY_HOSTS = hostsFor("earth-astronomy");
export const PHYSICS_HOSTS = hostsFor("physics");
export const TRAVEL_HOSTS = hostsFor("travel");
export const MATH_HOSTS = hostsFor("math");
export const ECONOMICS_HOSTS = hostsFor("economics");
export const LIFE_HOSTS = hostsFor("life");

/**
 * Hosts reserved for surfaces that are NOT live yet
 * (chemistry/philosophy/language). Their DNS already resolves to
 * this Worker (wildcard), so without an explicit guard the root
 * route falls through to the apex homepage and the not-live
 * surface silently masquerades as the personal site with a 200.
 * Every path on these hosts answers an honest 404 instead
 * (middleware host check + root/sites guards as fallback).
 * Launching one = flip its status to "live" (and add its hub
 * listing) in the registry, in the same change that attaches the
 * custom domains. No other subdomain is a surface host: a host
 * absent from the registry is junk and must never be linked,
 * routed, or listed anywhere.
 */
export const NOT_LIVE_SURFACE_HOSTS: ReadonlyArray<{
	host: string;
	label: string;
}> = SURFACE_REGISTRY.surfaces
	.filter((s) => s.status === "not-live")
	.flatMap((s) =>
		SURFACE_REGISTRY.mainHosts.map((main) => ({
			host: `${s.subdomain}.${main}`,
			label: s.label,
		})),
	);

/** The not-live surface a host is reserved for, or null. */
export function notLiveSurfaceForHost(
	host: string,
): { host: string; label: string } | null {
	const h = bareHost(host);
	return NOT_LIVE_SURFACE_HOSTS.find((e) => e.host === h) ?? null;
}

export function isNotLiveSurfaceHost(host: string): boolean {
	return notLiveSurfaceForHost(host) !== null;
}

/**
 * Every host this Worker legitimately serves under the main
 * domains: both apexes, their www aliases, and both hosts of
 * every registry surface (live, owner-only, and not-live alike —
 * not-live hosts get their own honest 404 above). Anything else
 * under a main domain is an unregistered subdomain: wildcard DNS
 * resolves it here, so without a general guard it falls through
 * to the apex homepage with a 200 and masquerades as the personal
 * site. No unregistered name is ever special-cased or listed
 * anywhere; registering a surface in the registry is the only
 * way a subdomain becomes legitimate.
 */
const REGISTERED_HOSTS: ReadonlySet<string> = new Set([
	...SURFACE_REGISTRY.mainHosts,
	...SURFACE_REGISTRY.mainHosts.map((main) => `www.${main}`),
	...SURFACE_REGISTRY.surfaces
		.filter((s) => s.subdomain !== null)
		.flatMap((s) =>
			SURFACE_REGISTRY.mainHosts.map((main) => `${s.subdomain}.${main}`),
		),
]);

export function isRegisteredHost(host: string): boolean {
	return REGISTERED_HOSTS.has(bareHost(host));
}

/** A subdomain of a main domain that no registry surface owns. */
export function isUnregisteredSubdomainHost(host: string): boolean {
	const h = bareHost(host);
	return (
		SURFACE_REGISTRY.mainHosts.some((main) => h.endsWith(`.${main}`)) &&
		!REGISTERED_HOSTS.has(h)
	);
}

/**
 * URL path prefixes of the externalized content corpora, derived
 * from the registry contentDirs (public/<dir> serves at /<dir>).
 * These ship as static assets loaded server-side through the
 * ASSETS binding; the raw files must never serve publicly, so
 * middleware 404s them and wrangler run_worker_first routes them
 * to the Worker first (gate-checked against this same list).
 */
export const CONTENT_PATH_PREFIXES: readonly string[] =
	SURFACE_REGISTRY.surfaces
		.filter((s) => s.contentDir !== null)
		.map((s) => `/${(s.contentDir as string).replace(/^public\//, "")}`);

export function isContentAssetPath(path: string): boolean {
	return CONTENT_PATH_PREFIXES.some(
		(prefix) => path === prefix || path.startsWith(`${prefix}/`),
	);
}

/** Sites Hub route on both apexes: the single listing of public surfaces. */
export const SITES_HUB_ROUTE = SURFACE_REGISTRY.sitesHubRoute;


/** Study subdomain paired with a main host. */
export function studyHostForMainHost(host: string): string | null {
	return hostForMainHost("study", host);
}

/** Cooking subdomain paired with a main host. */
export function cookingHostForMainHost(host: string): string | null {
	return hostForMainHost("cooking", host);
}

/** Etch subdomain paired with a main host. */
export function etchHostForMainHost(host: string): string | null {
	return hostForMainHost("etch", host);
}

/** Writing subdomain paired with a main host. */
export function writingHostForMainHost(host: string): string | null {
	return hostForMainHost("writing", host);
}

/** Apologetics subdomain paired with a main host. */
export function apologeticsHostForMainHost(host: string): string | null {
	return hostForMainHost("apologetics", host);
}

/** Geography subdomain paired with a main host. */
export function geographyHostForMainHost(host: string): string | null {
	return hostForMainHost("geography", host);
}

/** Biology subdomain paired with a main host. */
export function biologyHostForMainHost(host: string): string | null {
	return hostForMainHost("biology", host);
}

/** History subdomain paired with a main host. */
export function historyHostForMainHost(host: string): string | null {
	return hostForMainHost("history", host);
}

/** Literature subdomain paired with a main host. */
export function literatureHostForMainHost(host: string): string | null {
	return hostForMainHost("literature", host);
}

/** Art subdomain paired with a main host. */
export function artHostForMainHost(host: string): string | null {
	return hostForMainHost("art", host);
}

/** FaithTech subdomain paired with a main host. */
export function faithtechHostForMainHost(host: string): string | null {
	return hostForMainHost("faithtech", host);
}

/** EarthAstronomy subdomain paired with a main host. */
export function earthAstronomyHostForMainHost(host: string): string | null {
	return hostForMainHost("earth-astronomy", host);
}

/** Physics subdomain paired with a main host. */
export function physicsHostForMainHost(host: string): string | null {
	return hostForMainHost("physics", host);
}

/** Math subdomain paired with a main host. */
export function mathHostForMainHost(host: string): string | null {
	return hostForMainHost("math", host);
}

/** Economics subdomain paired with a main host. */
export function economicsHostForMainHost(host: string): string | null {
	return hostForMainHost("economics", host);
}

/** Life subdomain paired with a main host. */
export function lifeHostForMainHost(host: string): string | null {
	return hostForMainHost("life", host);
}

export interface MainSite {
	/** Bare main domain for this host, e.g. "panpaul.com". */
	domain: string;
	/** study origin paired with that domain. */
	studyHref: string;
	/** cooking origin paired with that domain. */
	cookingHref: string;
	/** etch origin paired with that domain. */
	etchHref: string;
	/** writing origin paired with that domain. */
	writingHref: string;
	/** apologetics origin paired with that domain. */
	apologeticsHref: string;
	/** geography origin paired with that domain. */
	geographyHref: string;
	/** history origin paired with that domain. */
	historyHref: string;
	/** math origin paired with that domain. */
	mathHref: string;
	/** biology origin paired with that domain. */
	biologyHref: string;
	/** literature origin paired with that domain. */
	literatureHref: string;
	/** art origin paired with that domain. */
	artHref: string;
	/** faithtech origin paired with that domain. */
	faithtechHref: string;
	/** earth-astronomy origin paired with that domain. */
	earthAstronomyHref: string;
	/** physics origin paired with that domain. */
	physicsHref: string;
	/** economics origin paired with that domain. */
	economicsHref: string;
	/** life origin paired with that domain. */
	lifeHref: string;
	/** Sites Hub URL paired with that domain. */
	sitesHubHref: string;
}

/**
 * Main-site identity for a request host, so chrome links stay on the
 * domain being served: panpaul.com pairs with its subdomains,
 * paulpan.net with the paulpan.net subdomains. Localhost/Workers
 * previews and unknown hosts default to the first main host.
 * Section anchors are relative (/#about) and need no domain at all.
 */
export function mainSiteForHost(host: string): MainSite {
	const h = bareHost(host);
	const [, second] = SURFACE_REGISTRY.mainHosts;
	const onSecond =
		h === second ||
		h === `www.${second}` ||
		SURFACE_REGISTRY.surfaces.some(
			(s) =>
				s.subdomain !== null &&
				s.status !== "not-live" &&
				h === `${s.subdomain}.${second}`,
		);
	const domain = onSecond ? second : SURFACE_REGISTRY.mainHosts[0];
	const href = (id: string) => `https://${entry(id).subdomain}.${domain}`;
	return {
		domain,
		studyHref: href("study"),
		cookingHref: href("cooking"),
		etchHref: href("etch"),
		writingHref: href("writing"),
		apologeticsHref: href("apologetics"),
		geographyHref: href("geography"),
		historyHref: href("history"),
		mathHref: href("math"),
		biologyHref: href("biology"),
		literatureHref: href("literature"),
		artHref: href("art"),
		faithtechHref: href("faithtech"),
		earthAstronomyHref: href("earth-astronomy"),
		physicsHref: href("physics"),
		economicsHref: href("economics"),
		lifeHref: href("life"),
		sitesHubHref: `https://${domain}${SITES_HUB_ROUTE}`,
	};
}


export function isStudyHost(host: string): boolean {
	return isHostOf("study", host);
}

export function isCookingHost(host: string): boolean {
	return isHostOf("cooking", host);
}

export function isEtchHost(host: string): boolean {
	return isHostOf("etch", host);
}

export function isWritingHost(host: string): boolean {
	return isHostOf("writing", host);
}

export function isApologeticsHost(host: string): boolean {
	return isHostOf("apologetics", host);
}

export function isGeographyHost(host: string): boolean {
	return isHostOf("geography", host);
}

export function isBiologyHost(host: string): boolean {
	return isHostOf("biology", host);
}

export function isHistoryHost(host: string): boolean {
	return isHostOf("history", host);
}

export function isLiteratureHost(host: string): boolean {
	return isHostOf("literature", host);
}

export function isArtHost(host: string): boolean {
	return isHostOf("art", host);
}

export function isFaithTechHost(host: string): boolean {
	return isHostOf("faithtech", host);
}

export function isEarthAstronomyHost(host: string): boolean {
	return isHostOf("earth-astronomy", host);
}

export function isPhysicsHost(host: string): boolean {
	return isHostOf("physics", host);
}

export function isTravelHost(host: string): boolean {
	return isHostOf("travel", host);
}

export function isMathHost(host: string): boolean {
	return isHostOf("math", host);
}

export function isEconomicsHost(host: string): boolean {
	return isHostOf("economics", host);
}

export function isLifeHost(host: string): boolean {
	return isHostOf("life", host);
}

export interface ParentSite {
	/** Bare parent domain, e.g. "panpaul.com" (also used for auth mail). */
	label: string;
	/** Sites Hub URL on the parent domain: subdomain chrome links here,
	 * not to the homepage (owner direction Dec 30, 2026). */
	href: string;
	/** Display label for the back link. */
	hubLabel: string;
}

/**
 * Main site a surface host belongs to, for the chrome's external
 * link: *.panpaul.com links back to panpaul.com, *.paulpan.net to
 * paulpan.net. Localhost/Workers previews default to paulpan.net.
 */
export function parentSiteForHost(host: string): ParentSite {
	const h = bareHost(host);
	const [, second] = SURFACE_REGISTRY.mainHosts;
	const label =
		h === second || h.endsWith(`.${second}`)
			? second
			: SURFACE_REGISTRY.mainHosts[0];
	return { label, href: `https://${label}${SITES_HUB_ROUTE}`, hubLabel: "Sites Hub" };
}

/** Back-compat alias: same pairing for study hosts. */
export function parentSiteForStudyHost(host: string): ParentSite {
	return parentSiteForHost(host);
}

/** Local dev / Workers preview aliases serve every app (fail-closed
 * server-side where persistence is involved). */
export function isDevServingHost(host: string): boolean {
	const h = bareHost(host);
	return h === "localhost" || h === "127.0.0.1" || h.endsWith(".workers.dev");
}


/**
 * Hosts allowed to serve study pages/APIs: the study subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isStudyServingHost(host: string): boolean {
	return isStudyHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve cooking pages/APIs: the cooking subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isCookingServingHost(host: string): boolean {
	return isCookingHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve etch pages/APIs: the etch subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isEtchServingHost(host: string): boolean {
	return isEtchHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve writing pages/APIs: the writing subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404. Writing has no
 * sign-in at all, so it is deliberately NOT an auth serving host
 * and NOT a surfaceForHost value (that type is the auth surface).
 */
export function isWritingServingHost(host: string): boolean {
	return isWritingHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve apologetics pages/APIs: the apologetics subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isApologeticsServingHost(host: string): boolean {
	return isApologeticsHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve geography pages/APIs: the geography subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isGeographyServingHost(host: string): boolean {
	return isGeographyHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve biology pages/APIs: the biology subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isBiologyServingHost(host: string): boolean {
	return isBiologyHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve history pages/APIs: the history subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isHistoryServingHost(host: string): boolean {
	return isHistoryHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve literature pages/APIs: the literature subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isLiteratureServingHost(host: string): boolean {
	return isLiteratureHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve art pages/APIs: the art subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isArtServingHost(host: string): boolean {
	return isArtHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve faithtech pages/APIs: the faithtech subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isFaithTechServingHost(host: string): boolean {
	return isFaithTechHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve earth-astronomy pages/APIs: the earth-astronomy subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isEarthAstronomyServingHost(host: string): boolean {
	return isEarthAstronomyHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve physics pages/APIs: the physics subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isPhysicsServingHost(host: string): boolean {
	return isPhysicsHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve math pages/APIs: the math subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isMathServingHost(host: string): boolean {
	return isMathHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve economics pages/APIs: the economics subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isEconomicsServingHost(host: string): boolean {
	return isEconomicsHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve life pages/APIs: the life subdomains,
 * plus local dev and Workers preview aliases. Main and sibling
 * surface hosts get 404.
 */
export function isLifeServingHost(host: string): boolean {
	return isLifeHost(host) || isDevServingHost(host);
}

/**
 * Hosts allowed to serve the shared auth surface (auth pages,
 * /account, /privacy, /api/auth): every live surface with its own
 * Google OAuth env prefix in the registry (Writing and the
 * owner-only Travel portal have none), plus local dev/previews.
 * Main hosts 404.
 */
export function isAuthServingHost(host: string): boolean {
	const h = bareHost(host);
	return (
		SURFACE_REGISTRY.surfaces.some(
			(s) =>
				s.status === "live" &&
				s.authEnvPrefix !== null &&
				s.subdomain !== null &&
				isHostOf(s.id, h),
		) || isDevServingHost(h)
	);
}

/** Which auth surface a host belongs to, for host-aware copy/metadata. */
export function surfaceForHost(
	host: string,
): "study" | "cooking" | "etch" | "apologetics" | "geography" | "history" | "math" | "biology" | "literature" | "art" | "faithtech" | "earth-astronomy" | "physics" | "economics" | "life" | null {
	const found = SURFACE_REGISTRY.surfaces.find(
		(s) =>
			s.status === "live" &&
			s.authEnvPrefix !== null &&
			s.subdomain !== null &&
			isHostOf(s.id, host),
	);
	return (found?.id ?? null) as ReturnType<typeof surfaceForHost>;
}


/**
 * Etch home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: etch hosts have
 * home at `/`, other hosts 404 it like every other etch route.
 */
export const ETCH_PREVIEW_HOME_ROUTE = previewRouteFor("etch");

/** Where etch home links point for a request host. */
export function etchHomeHref(host: string): string {
	return homeHrefFor("etch", host);
}

/**
 * Writing home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: writing hosts have
 * home at `/`, other hosts 404 it like every other writing route.
 */
export const WRITING_PREVIEW_HOME_ROUTE = previewRouteFor("writing");

/** Where writing home links point for a request host. */
export function writingHomeHref(host: string): string {
	return homeHrefFor("writing", host);
}

/**
 * Apologetics home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: apologetics hosts have
 * home at `/`, other hosts 404 it like every other apologetics route.
 */
export const APOLOGETICS_PREVIEW_HOME_ROUTE = previewRouteFor("apologetics");

/** Where apologetics home links point for a request host. */
export function apologeticsHomeHref(host: string): string {
	return homeHrefFor("apologetics", host);
}

/**
 * Geography home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: geography hosts have
 * home at `/`, other hosts 404 it like every other geography route.
 */
export const GEOGRAPHY_PREVIEW_HOME_ROUTE = previewRouteFor("geography");

/** Where geography home links point for a request host. */
export function geographyHomeHref(host: string): string {
	return homeHrefFor("geography", host);
}

/**
 * Biology home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: biology hosts have
 * home at `/`, other hosts 404 it like every other biology route.
 */
export const BIOLOGY_PREVIEW_HOME_ROUTE = previewRouteFor("biology");

/**
 * History home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: history hosts have
 * home at `/`, other hosts 404 it like every other history route.
 */
export const HISTORY_PREVIEW_HOME_ROUTE = previewRouteFor("history");

/** Where history home links point for a request host. */
export function historyHomeHref(host: string): string {
	return homeHrefFor("history", host);
}

/**
 * Literature home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: literature hosts have
 * home at `/`, other hosts 404 it like every other literature route.
 */
export const LITERATURE_PREVIEW_HOME_ROUTE = previewRouteFor("literature");

/** Where literature home links point for a request host. */
export function literatureHomeHref(host: string): string {
	return homeHrefFor("literature", host);
}

/**
 * Art home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: art hosts have
 * home at `/`, other hosts 404 it like every other art route.
 */
export const ART_PREVIEW_HOME_ROUTE = previewRouteFor("art");

/** Where art home links point for a request host. */
export function artHomeHref(host: string): string {
	return homeHrefFor("art", host);
}

/**
 * FaithTech home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: faithtech hosts have
 * home at `/`, other hosts 404 it like every other faithtech route.
 */
export const FAITHTECH_PREVIEW_HOME_ROUTE = previewRouteFor("faithtech");

/** Where faithtech home links point for a request host. */
export function faithtechHomeHref(host: string): string {
	return homeHrefFor("faithtech", host);
}

/**
 * EarthAstronomy home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: earth-astronomy hosts have
 * home at `/`, other hosts 404 it like every other earth-astronomy route.
 */
export const EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE = previewRouteFor("earth-astronomy");

/** Where earth-astronomy home links point for a request host. */
export function earthAstronomyHomeHref(host: string): string {
	return homeHrefFor("earth-astronomy", host);
}

/**
 * Physics home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: physics hosts have
 * home at `/`, other hosts 404 it like every other physics route.
 */
export const PHYSICS_PREVIEW_HOME_ROUTE = previewRouteFor("physics");

/** Where physics home links point for a request host. */
export function physicsHomeHref(host: string): string {
	return homeHrefFor("physics", host);
}

/**
 * Math home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: math hosts have
 * home at `/`, other hosts 404 it like every other math route.
 */
export const MATH_PREVIEW_HOME_ROUTE = previewRouteFor("math");

/** Where math home links point for a request host. */
export function mathHomeHref(host: string): string {
	return homeHrefFor("math", host);
}

/**
 * Economics home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: economics hosts have
 * home at `/`, other hosts 404 it like every other economics route.
 */
export const ECONOMICS_PREVIEW_HOME_ROUTE = previewRouteFor("economics");

/** Where economics home links point for a request host. */
export function economicsHomeHref(host: string): string {
	return homeHrefFor("economics", host);
}

/**
 * Life home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: life hosts have
 * home at `/`, other hosts 404 it like every other life route.
 */
export const LIFE_PREVIEW_HOME_ROUTE = previewRouteFor("life");

/** Where life home links point for a request host. */
export function lifeHomeHref(host: string): string {
	return homeHrefFor("life", host);
}

/** Link base for biology pages: `/` on biology hosts, `/biology` on previews. */
export function biologyBaseHref(host: string): string {
	return homeHrefFor("biology", host);
}

/** Base path for earth-astronomy links on a request host. */
export function earthAstronomyBasePath(host: string): string {
	return isEarthAstronomyHost(host)
		? ""
		: EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE;
}

/**
 * Where a Writing article link points for a request host:
 * `/<slug>` on writing hosts, `/writing/<slug>` on dev/previews.
 * Host-derived, never a hardcoded domain.
 */
export function writingArticleHref(host: string, slug: string): string {
	return isWritingHost(host)
		? `/${slug}`
		: `${WRITING_PREVIEW_HOME_ROUTE}/${slug}`;
}

/** Section link for a request host: `/<section>` on math hosts,
 * `/math/<section>` on dev/previews. */
export function mathSectionHref(host: string, sectionId: string): string {
	return isMathHost(host)
		? `/${sectionId}`
		: `${MATH_PREVIEW_HOME_ROUTE}/${sectionId}`;
}

/** Unit link for a request host: `/<section>/<unit>` on math
 * hosts, `/math/<section>/<unit>` on dev/previews. */
export function mathUnitHref(
	host: string,
	sectionId: string,
	unitId: string,
): string {
	return `${mathSectionHref(host, sectionId)}/${unitId}`;
}

/**
 * Hosts allowed to serve the Travel portal: the travel subdomains
 * plus localhost for local development ONLY. Unlike the public
 * surfaces, Workers preview / workers.dev hosts deliberately do
 * NOT serve travel: previews share the production D1, and trip
 * data must never be reachable from a preview URL. Travel is
 * owner-only and deliberately absent from the Sites Hub, main-site
 * nav/footer, and sitemap, and is NOT an auth serving host (no
 * Better Auth surface; identity comes from the provider
 * abstraction in src/lib/travel/auth.ts).
 */
export function isTravelServingHost(host: string): boolean {
	const h = bareHost(host);
	return isTravelHost(h) || h === "localhost" || h === "127.0.0.1";
}

