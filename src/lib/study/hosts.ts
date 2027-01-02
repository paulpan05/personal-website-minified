// Subdomain host routing for the Study hub and the Cooking app.
// Both are served natively at the root of their subdomains by the
// same Worker; main hosts 404 their paths via the host guards
// (src/lib/study/host-guard.ts), and each app's hosts 404 the other
// app's paths. Both subdomains of an app serve it identically and
// both are production (self-canonical per serving host). This module
// is the single source of
// truth for main/parent domain pairing: *.panpaul.com pairs with
// panpaul.com, *.paulpan.net with paulpan.net.
export const STUDY_HOSTS = ["study.paulpan.net", "study.panpaul.com"] as const;
export const COOKING_HOSTS = [
	"cooking.paulpan.net",
	"cooking.panpaul.com",
] as const;
export const ETCH_HOSTS = ["etch.paulpan.net", "etch.panpaul.com"] as const;
export const WRITING_HOSTS = [
	"writing.paulpan.net",
	"writing.panpaul.com",
] as const;
export const APOLOGETICS_HOSTS = [
	"apologetics.paulpan.net",
	"apologetics.panpaul.com",
] as const;
export const GEOGRAPHY_HOSTS = [
	"geography.paulpan.net",
	"geography.panpaul.com",
] as const;

export const BIOLOGY_HOSTS = [
	"biology.paulpan.net",
	"biology.panpaul.com",
] as const;

export const HISTORY_HOSTS = [
	"history.paulpan.net",
	"history.panpaul.com",
] as const;
export const LITERATURE_HOSTS = [
	"literature.paulpan.net",
	"literature.panpaul.com",
] as const;
export const ART_HOSTS = ["art.paulpan.net", "art.panpaul.com"] as const;
export const FAITHTECH_HOSTS = [
	"faithtech.paulpan.net",
	"faithtech.panpaul.com",
] as const;
export const EARTH_ASTRONOMY_HOSTS = [
	"earth-astronomy.paulpan.net",
	"earth-astronomy.panpaul.com",
] as const;
export const PHYSICS_HOSTS = [
	"physics.paulpan.net",
	"physics.panpaul.com",
] as const;
export const TRAVEL_HOSTS = [
	"travel.paulpan.net",
	"travel.panpaul.com",
] as const;
export const MATH_HOSTS = ["math.paulpan.net", "math.panpaul.com"] as const;
export const ECONOMICS_HOSTS = [
	"economics.paulpan.net",
	"economics.panpaul.com",
] as const;
export const LIFE_HOSTS = ["life.paulpan.net", "life.panpaul.com"] as const;
/**
 * Subdomains reserved for surfaces that are NOT live yet. Their DNS
 * already resolves to this Worker (wildcard), so without an explicit
 * guard the root route falls through to the apex homepage and the
 * not-live surface silently masquerades as the personal site with a
 * 200 (chemistry/philosophy/language/practical-life, Jan 1 2027
 * audit). Every path on these hosts answers an honest 404 instead
 * (middleware host matchers + root/sites guards as fallback).
 * Launching one = remove it here, add its real host set above, and
 * flip its status in src/lib/surfaces.ts, in the same change that
 * attaches the custom domains. `practical-life.*` is the wrong name
 * for the Practical Life surface (canonical: life.*), so it stays
 * 404 even after Life launches.
 */
export const NOT_LIVE_SURFACE_HOSTS: ReadonlyArray<{
	host: string;
	label: string;
}> = [
	{ host: "chemistry.paulpan.net", label: "Chemistry" },
	{ host: "chemistry.panpaul.com", label: "Chemistry" },
	{ host: "philosophy.paulpan.net", label: "Philosophy" },
	{ host: "philosophy.panpaul.com", label: "Philosophy" },
	{ host: "language.paulpan.net", label: "Language" },
	{ host: "language.panpaul.com", label: "Language" },
	{ host: "practical-life.paulpan.net", label: "Practical Life" },
	{ host: "practical-life.panpaul.com", label: "Practical Life" },
];

/** The not-live surface a host is reserved for, or null. */
export function notLiveSurfaceForHost(
	host: string,
): { host: string; label: string } | null {
	const h = bareHost(host);
	return NOT_LIVE_SURFACE_HOSTS.find((entry) => entry.host === h) ?? null;
}

export function isNotLiveSurfaceHost(host: string): boolean {
	return notLiveSurfaceForHost(host) !== null;
}

export const MAIN_HOSTS = ["paulpan.net", "panpaul.com"] as const;
/** Sites Hub route on both apexes: the single listing of public surfaces. */
export const SITES_HUB_ROUTE = "/sites";
export const CANONICAL_STUDY_ORIGIN = "https://study.paulpan.net";
export const CANONICAL_COOKING_ORIGIN = "https://cooking.paulpan.net";
export const CANONICAL_ETCH_ORIGIN = "https://etch.paulpan.net";
export const CANONICAL_WRITING_ORIGIN = "https://writing.paulpan.net";
export const CANONICAL_APOLOGETICS_ORIGIN =
	"https://apologetics.paulpan.net";
export const CANONICAL_TRAVEL_ORIGIN = "https://travel.paulpan.net";
export const CANONICAL_GEOGRAPHY_ORIGIN = "https://geography.paulpan.net";
export const CANONICAL_HISTORY_ORIGIN = "https://history.paulpan.net";
export const CANONICAL_MATH_ORIGIN = "https://math.paulpan.net";
export const CANONICAL_BIOLOGY_ORIGIN = "https://biology.paulpan.net";
export const CANONICAL_LITERATURE_ORIGIN = "https://literature.paulpan.net";
export const CANONICAL_ART_ORIGIN = "https://art.paulpan.net";
export const CANONICAL_FAITHTECH_ORIGIN = "https://faithtech.paulpan.net";
export const CANONICAL_EARTH_ASTRONOMY_ORIGIN =
	"https://earth-astronomy.paulpan.net";
export const CANONICAL_PHYSICS_ORIGIN = "https://physics.paulpan.net";
export const CANONICAL_ECONOMICS_ORIGIN = "https://economics.paulpan.net";
export const CANONICAL_LIFE_ORIGIN = "https://life.paulpan.net";

/** Bare hostname: lowercase, port stripped. */
function bareHost(host: string): string {
	return host.toLowerCase().split(":")[0];
}

/** Study subdomain paired with a main host. */
export function studyHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "study.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "study.panpaul.com";
	return null;
}

/** Etch subdomain paired with a main host. */
export function etchHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "etch.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "etch.panpaul.com";
	return null;
}

/** Writing subdomain paired with a main host. */
export function writingHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "writing.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "writing.panpaul.com";
	return null;
}

/** Apologetics subdomain paired with a main host. */
export function apologeticsHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "apologetics.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "apologetics.panpaul.com";
	return null;
}

/** Geography subdomain paired with a main host. */
export function geographyHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "geography.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "geography.panpaul.com";
	return null;
}

/** History subdomain paired with a main host. */
export function historyHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "history.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "history.panpaul.com";
	return null;
}

/** Math subdomain paired with a main host. */
export function mathHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "math.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "math.panpaul.com";
	return null;
}

/** Biology subdomain paired with a main host. */
export function biologyHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "biology.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "biology.panpaul.com";
	return null;
}

/** Literature subdomain paired with a main host. */
export function literatureHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "literature.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "literature.panpaul.com";
	return null;
}

/** Art subdomain paired with a main host. */
export function artHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net") return "art.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com") return "art.panpaul.com";
	return null;
}

/** Earth/Astronomy subdomain paired with a main host. */
export function earthAstronomyHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "earth-astronomy.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "earth-astronomy.panpaul.com";
	return null;
}

/** Economics subdomain paired with a main host. */
export function economicsHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "economics.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "economics.panpaul.com";
	return null;
}

/** Cooking subdomain paired with a main host. */
export function cookingHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "cooking.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "cooking.panpaul.com";
	return null;
}

/** Physics subdomain paired with a main host. */
export function physicsHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "physics.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "physics.panpaul.com";
	return null;
}

/** Practical Life subdomain paired with a main host. */
export function lifeHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net") return "life.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com") return "life.panpaul.com";
	return null;
}

/** Faith Tech subdomain paired with a main host. */
export function faithtechHostForMainHost(host: string): string | null {
	const h = bareHost(host);
	if (h === "paulpan.net" || h === "www.paulpan.net")
		return "faithtech.paulpan.net";
	if (h === "panpaul.com" || h === "www.panpaul.com")
		return "faithtech.panpaul.com";
	return null;
}

export interface MainSite {
	/** Bare main domain for this host, e.g. "panpaul.com". */
	domain: string;
	/** Study hub origin paired with that domain. */
	studyHref: string;
	/** Cooking origin paired with that domain. */
	cookingHref: string;
	/** Etch origin paired with that domain. */
	etchHref: string;
	/** Writing origin paired with that domain. */
	writingHref: string;
	/** Apologetics origin paired with that domain. */
	apologeticsHref: string;
	/** Geography origin paired with that domain. */
	geographyHref: string;
	/** History origin paired with that domain. */
	historyHref: string;
	/** Math origin paired with that domain. */
	mathHref: string;
	/** Biology origin paired with that domain. */
	biologyHref: string;
	/** Literature origin paired with that domain. */
	literatureHref: string;
	/** Art origin paired with that domain. */
	artHref: string;
	/** Faith Tech origin paired with that domain. */
	faithtechHref: string;
	/** Earth/Astronomy origin paired with that domain. */
	earthAstronomyHref: string;
	/** Physics origin paired with that domain. */
	physicsHref: string;
	/** Economics & Finance origin paired with that domain. */
	economicsHref: string;
	/** Practical Life origin paired with that domain. */
	lifeHref: string;
	/** Sites Hub URL paired with that domain. */
	sitesHubHref: string;
}

/**
 * Main-site identity for a request host, so chrome links stay on the
 * domain being served: panpaul.com pairs with study.panpaul.com and
 * cooking.panpaul.com, paulpan.net with the paulpan.net subdomains.
 * Localhost/Workers previews default to paulpan.net. Section anchors
 * are relative (/#about) and need no domain at all.
 */
export function mainSiteForHost(host: string): MainSite {
	const h = bareHost(host);
	const domain =
		h === "panpaul.com" ||
		h === "www.panpaul.com" ||
		h === "study.panpaul.com" ||
		h === "cooking.panpaul.com" ||
		h === "etch.panpaul.com" ||
		h === "writing.panpaul.com" ||
		h === "apologetics.panpaul.com" ||
		h === "earth-astronomy.panpaul.com" ||
		h === "geography.panpaul.com" ||
		h === "biology.panpaul.com" ||
		h === "history.panpaul.com" ||
		h === "travel.panpaul.com" ||
		h === "math.panpaul.com" ||
		h === "literature.panpaul.com" ||
		h === "art.panpaul.com" ||
		h === "faithtech.panpaul.com" ||
		h === "physics.panpaul.com" ||
		h === "economics.panpaul.com" ||
		h === "life.panpaul.com"
			? "panpaul.com"
			: "paulpan.net";
	return {
		domain,
		studyHref: `https://study.${domain}`,
		cookingHref: `https://cooking.${domain}`,
		etchHref: `https://etch.${domain}`,
		writingHref: `https://writing.${domain}`,
		apologeticsHref: `https://apologetics.${domain}`,
		geographyHref: `https://geography.${domain}`,
		historyHref: `https://history.${domain}`,
		mathHref: `https://math.${domain}`,
		biologyHref: `https://biology.${domain}`,
		literatureHref: `https://literature.${domain}`,
		artHref: `https://art.${domain}`,
		faithtechHref: `https://faithtech.${domain}`,
		earthAstronomyHref: `https://earth-astronomy.${domain}`,
		physicsHref: `https://physics.${domain}`,
		economicsHref: `https://economics.${domain}`,
		lifeHref: `https://life.${domain}`,
		sitesHubHref: `https://${domain}${SITES_HUB_ROUTE}`,
	};
}

export function isStudyHost(host: string): boolean {
	return (STUDY_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isCookingHost(host: string): boolean {
	return (COOKING_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isEtchHost(host: string): boolean {
	return (ETCH_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isWritingHost(host: string): boolean {
	return (WRITING_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isApologeticsHost(host: string): boolean {
	return (APOLOGETICS_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isGeographyHost(host: string): boolean {
	return (GEOGRAPHY_HOSTS as readonly string[]).includes(bareHost(host));
}
export function isBiologyHost(host: string): boolean {
	return (BIOLOGY_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isHistoryHost(host: string): boolean {
	return (HISTORY_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isLiteratureHost(host: string): boolean {
	return (LITERATURE_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isArtHost(host: string): boolean {
	return (ART_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isFaithTechHost(host: string): boolean {
	return (FAITHTECH_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isEarthAstronomyHost(host: string): boolean {
	return (EARTH_ASTRONOMY_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isPhysicsHost(host: string): boolean {
	return (PHYSICS_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isEconomicsHost(host: string): boolean {
	return (ECONOMICS_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isLifeHost(host: string): boolean {
	return (LIFE_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isTravelHost(host: string): boolean {
	return (TRAVEL_HOSTS as readonly string[]).includes(bareHost(host));
}

export function isMathHost(host: string): boolean {
	return (MATH_HOSTS as readonly string[]).includes(bareHost(host));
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
 * Main site a study/cooking host belongs to, for the chrome's
 * external link: *.panpaul.com links back to panpaul.com,
 * *.paulpan.net to paulpan.net. Localhost/Workers previews default
 * to paulpan.net.
 */
export function parentSiteForHost(host: string): ParentSite {
	const h = bareHost(host);
	const label =
		h === "panpaul.com" || h.endsWith(".panpaul.com")
			? "panpaul.com"
			: "paulpan.net";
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
 * plus local dev and Workers preview aliases. Main hosts, cooking
 * hosts, and anything else get 404.
 */
export function isStudyServingHost(host: string): boolean {
	const h = bareHost(host);
	return isStudyHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve cooking pages/APIs: the cooking
 * subdomains, plus local dev and Workers preview aliases. Main
 * hosts, study hosts, and anything else get 404.
 */
export function isCookingServingHost(host: string): boolean {
	const h = bareHost(host);
	return isCookingHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve Etch pages/APIs: the etch subdomains,
 * plus local dev and Workers preview aliases. Main, study, and
 * cooking hosts get 404. Code is inert until the etch custom
 * domains are added to the Worker at rollout.
 */
export function isEtchServingHost(host: string): boolean {
	const h = bareHost(host);
	return isEtchHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve Writing pages: the writing subdomains,
 * plus local dev and Workers preview aliases. Main, study, cooking,
 * and etch hosts get 404. Code is inert until the writing custom
 * domains are added to the Worker at rollout. Writing has no
 * sign-in at all, so it is deliberately NOT an auth serving host
 * and NOT a surfaceForHost value (that type is the auth surface).
 */
export function isWritingServingHost(host: string): boolean {
	const h = bareHost(host);
	return isWritingHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve apologetics pages/APIs: the apologetics
 * subdomains, plus local dev and Workers preview aliases. Main,
 * study, cooking, and etch hosts get 404. Code is inert until the
 * apologetics custom domains are added to the Worker at rollout.
 */
export function isApologeticsServingHost(host: string): boolean {
	const h = bareHost(host);
	return isApologeticsHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve geography pages/APIs: the geography
 * subdomains, plus local dev and Workers preview aliases. Main,
 * study, cooking, etch, writing, apologetics, and travel hosts
 * get 404. Code is inert until the geography custom domains are
 * added to the Worker at rollout.
 */
export function isGeographyServingHost(host: string): boolean {
	const h = bareHost(host);
	return isGeographyHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve economics pages/APIs: the economics
 * subdomains, plus local dev and Workers preview aliases. Main,
 * study, cooking, etch, and apologetics hosts get 404. Code is
 * inert until the economics custom domains are added to the
 * Worker at rollout.
 */
export function isEconomicsServingHost(host: string): boolean {
	const h = bareHost(host);
	return isEconomicsHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve history pages/APIs: the history
 * subdomains, plus local dev and Workers preview aliases. Main,
 * study, cooking, etch, and apologetics hosts get 404. Code is
 * inert until the history custom domains are added at rollout.
 */
export function isHistoryServingHost(host: string): boolean {
	const h = bareHost(host);
	return isHistoryHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve Math pages/APIs: the math subdomains,
 * plus local dev and Workers preview aliases (preview routes live
 * under /math/* there). Main, study, cooking, etch, writing, and
 * apologetics hosts get 404. Code is inert until the math custom
 * domains are added to the Worker at rollout.
 */
export function isMathServingHost(host: string): boolean {
	const h = bareHost(host);
	return isMathHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve Art pages/APIs: the art subdomains, plus
 * local dev and Workers preview aliases. Main, study, cooking,
 * etch, and apologetics hosts get 404.
 */
export function isArtServingHost(host: string): boolean {
	const h = bareHost(host);
	return isArtHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve biology pages/APIs: the biology
 * subdomains, plus local dev and Workers preview aliases. Main,
 * study, cooking, etch, and apologetics hosts get 404.
 */
export function isBiologyServingHost(host: string): boolean {
	const h = bareHost(host);
	return isBiologyHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve Earth/Astronomy pages/APIs: the
 * earth-astronomy subdomains, plus local dev and Workers preview
 * aliases (preview home at /earth-astronomy). Main, study, cooking,
 * etch, writing, and apologetics hosts get 404.
 */
export function isEarthAstronomyServingHost(host: string): boolean {
	const h = bareHost(host);
	return isEarthAstronomyHost(h) || isDevServingHost(h);
}

/**
 * Hosts allowed to serve the shared auth surface (auth pages,
 * /account, /privacy, /api/auth): study, cooking, etch,
 * apologetics, geography, history, math, biology, literature,
 * art, faithtech, earth-astronomy, and physics subdomains, plus local
 * dev/previews. Main hosts 404.
 */
export function isAuthServingHost(host: string): boolean {
	const h = bareHost(host);
	return (
		isStudyHost(h) ||
		isCookingHost(h) ||
		isEtchHost(h) ||
		isApologeticsHost(h) ||
		isGeographyHost(h) ||
		isHistoryHost(h) ||
		isMathHost(h) ||
		isBiologyHost(h) ||
		isLiteratureHost(h) ||
		isArtHost(h) ||
		isFaithTechHost(h) ||
		isEarthAstronomyHost(h) ||
		isPhysicsHost(h) ||
		isEconomicsHost(h) ||
		isLifeHost(h) ||
		isDevServingHost(h)
	);
}

/**
 * Hosts allowed to serve Physics pages/APIs: the physics
 * subdomains, plus local dev and Workers preview aliases. Main,
 * study, cooking, etch, writing, apologetics, and sibling
 * surface hosts get 404. Code is inert until the physics custom
 * domains are added to the Worker at rollout.
 */
export function isPhysicsServingHost(host: string): boolean {
	const h = bareHost(host);
	return isPhysicsHost(h) || isDevServingHost(h);
}

/** Hosts allowed to serve Practical Life pages/APIs. */
export function isLifeServingHost(host: string): boolean {
	const h = bareHost(host);
	return isLifeHost(h) || isDevServingHost(h);
}

/** Hosts allowed to serve faithtech pages/APIs. */
export function isFaithTechServingHost(host: string): boolean {
	const h = bareHost(host);
	return isFaithTechHost(h) || isDevServingHost(h);
}

/** Which app a host belongs to, for host-aware copy/metadata. */
export function surfaceForHost(
	host: string,
): "study" | "cooking" | "etch" | "apologetics" | "geography" | "history" | "math" | "biology" | "literature" | "art" | "faithtech" | "earth-astronomy" | "physics" | "economics" | "life" | null {
	if (isMathHost(host)) return "math";
	if (isEconomicsHost(host)) return "economics";
	if (isCookingHost(host)) return "cooking";
	if (isEtchHost(host)) return "etch";
	if (isApologeticsHost(host)) return "apologetics";
	if (isGeographyHost(host)) return "geography";
	if (isBiologyHost(host)) return "biology";
	if (isHistoryHost(host)) return "history";
	if (isLiteratureHost(host)) return "literature";
	if (isArtHost(host)) return "art";
	if (isFaithTechHost(host)) return "faithtech";
	if (isEarthAstronomyHost(host)) return "earth-astronomy";
	if (isPhysicsHost(host)) return "physics";
	if (isLifeHost(host)) return "life";
	if (isStudyHost(host)) return "study";
	return null;
}

/**
 * Etch home route on dev/preview hosts, where `/` is the personal
 * homepage. Real hosts never serve it: etch hosts have home at `/`,
 * main/study/cooking 404 it like every other Etch route.
 */
export const ETCH_PREVIEW_HOME_ROUTE = "/etch";

/**
 * Where Etch home links point for a request host: `/` on etch
 * hosts, the preview home route on localhost/Workers previews.
 * Etch pages only serve on those two host classes, so no other
 * case reaches a rendered link.
 */
export function etchHomeHref(host: string): string {
	return isEtchHost(host) ? "/" : ETCH_PREVIEW_HOME_ROUTE;
}

/**
 * Writing series index route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: writing hosts have
 * the index at `/`, main/study/cooking/etch 404 it like every other
 * Writing route.
 */
export const WRITING_PREVIEW_HOME_ROUTE = "/writing";

/**
 * Where Writing home links point for a request host: `/` on writing
 * hosts, the preview home route on localhost/Workers previews.
 */
export function writingHomeHref(host: string): string {
	return isWritingHost(host) ? "/" : WRITING_PREVIEW_HOME_ROUTE;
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

/**
 * Apologetics home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: apologetics hosts
 * have home at `/`, main/study/cooking/etch 404 it like every
 * other apologetics route. Unit routes live under /apologetics/*
 * on every serving host (static segment, so they never collide
 * with Etch's /<topic>/<lesson> dynamic route on previews).
 */
export const APOLOGETICS_PREVIEW_HOME_ROUTE = "/apologetics";

/**
 * Where apologetics home links point for a request host: `/` on
 * apologetics hosts, the preview home route on localhost/Workers
 * previews. Apologetics pages only serve on those two host
 * classes, so no other case reaches a rendered link.
 */
export function apologeticsHomeHref(host: string): string {
	return isApologeticsHost(host) ? "/" : APOLOGETICS_PREVIEW_HOME_ROUTE;
}

/**
 * Geography home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: geography hosts
 * have home at `/`, every other real host 404s it. Section and
 * unit routes live under /geography/* on every serving host
 * (static segment, so they never collide with Etch's
 * /<topic>/<lesson> dynamic route on previews).
 */
export const GEOGRAPHY_PREVIEW_HOME_ROUTE = "/geography";

/** Geography home for a host: `/` on geography hosts, preview route else. */
export function geographyHomeHref(host: string): string {
	return isGeographyHost(host) ? "/" : GEOGRAPHY_PREVIEW_HOME_ROUTE;
}

/**
 * History home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: history hosts
 * have home at `/`, other real hosts 404 it like every other
 * history route. Module routes live under /history/* on every
 * serving host (static segment, no Etch dynamic-route collision).
 */
export const HISTORY_PREVIEW_HOME_ROUTE = "/history";

/** History home href for a request host: `/` on history hosts,
 * the preview home route on localhost/Workers previews. */
export function historyHomeHref(host: string): string {
	return isHistoryHost(host) ? "/" : HISTORY_PREVIEW_HOME_ROUTE;
}

/**
 * Hosts allowed to serve literature pages/APIs: the literature
 * subdomains, plus local dev and Workers preview aliases.
 */
export function isLiteratureServingHost(host: string): boolean {
	const h = bareHost(host);
	return isLiteratureHost(h) || isDevServingHost(h);
}

/**
 * Art home route on dev/preview hosts, where `/` is the personal
 * homepage. Real hosts never serve it: art hosts have home at `/`,
 * other hosts 404 it like every other Art route. Section and unit
 * routes live under /art/* on every serving host (static segment,
 * so they never collide with Etch's /<topic>/<lesson> dynamic
 * route on previews).
 */
export const ART_PREVIEW_HOME_ROUTE = "/art";

/**
 * Where Art home links point for a request host: `/` on art hosts,
 * the preview home route on localhost/Workers previews.
 */
export function artHomeHref(host: string): string {
	return isArtHost(host) ? "/" : ART_PREVIEW_HOME_ROUTE;
}

/**
 * Earth/Astronomy home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: earth-astronomy
 * hosts have home at `/` (sections `/<section>`, units
 * `/<section>/<slug>`), other real hosts 404 every earth-astronomy
 * route. On dev/previews the whole tree lives under the preview
 * prefix (`/earth-astronomy/<section>/<slug>`).
 */
export const EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE = "/earth-astronomy";

/** Base path for earth-astronomy links on a request host. */
export function earthAstronomyBasePath(host: string): string {
	return isEarthAstronomyHost(host)
		? ""
		: EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE;
}

/** Where earth-astronomy home links point for a request host. */
export function earthAstronomyHomeHref(host: string): string {
	return isEarthAstronomyHost(host)
		? "/"
		: EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE;
}

/**
 * Hosts allowed to serve the Travel portal: the travel subdomains
 * plus localhost for local development ONLY. Unlike the public
 * surfaces, Workers preview / workers.dev hosts deliberately do
 * NOT serve travel: previews share the production D1, and trip
 * data must never be reachable from a preview URL. Travel is also
 * deliberately absent from the main-site nav/footer (owner
 * decision Dec 25, 2026 — private portal; see docs/travel.md) and
 * is NOT an auth serving host (no Better Auth surface; identity
 * comes from the provider abstraction in src/lib/travel/auth.ts).
 */
/**
 * Literature home route on dev/preview hosts, where `/` is the
 * personal homepage. Literature hosts serve home at `/`; unit
 * routes live under /literature/* on every serving host (static
 * segment, never colliding with Etch's /<topic>/<lesson>).
 */
export const LITERATURE_PREVIEW_HOME_ROUTE = "/literature";

export function literatureHomeHref(host: string): string {
	return isLiteratureHost(host) ? "/" : LITERATURE_PREVIEW_HOME_ROUTE;
}

export function isTravelServingHost(host: string): boolean {
	const h = bareHost(host);
	return isTravelHost(h) || h === "localhost" || h === "127.0.0.1";
}

/**
 * Math hub route on dev/preview hosts, where `/` is the personal
 * homepage. Real hosts never serve it: math hosts have the hub at
 * `/` and sections at `/<section>`, main/study/cooking/etch/
 * writing/apologetics 404 it like every other Math route.
 */
export const MATH_PREVIEW_HOME_ROUTE = "/math";

/** Where Math home links point for a request host. */
export function mathHomeHref(host: string): string {
	return isMathHost(host) ? "/" : MATH_PREVIEW_HOME_ROUTE;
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

/** Practical Life home on dev/preview hosts; real hosts serve it at `/`. */
export const LIFE_PREVIEW_HOME_ROUTE = "/life";
export function lifeHomeHref(host: string): string {
	return isLifeHost(host) ? "/" : LIFE_PREVIEW_HOME_ROUTE;
}

/** Faith Tech home on dev/preview hosts; real hosts serve it at `/`. */
export const FAITHTECH_PREVIEW_HOME_ROUTE = "/faithtech";
export function faithtechHomeHref(host: string): string {
	return isFaithTechHost(host) ? "/" : FAITHTECH_PREVIEW_HOME_ROUTE;
}

/**
 * Physics home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it: physics hosts
 * have home at `/`, every other host 404s it like every other
 * Physics route. Section/unit routes live under /physics/* on
 * every serving host (static segment, so they never collide
 * with Etch's /<topic>/<lesson> dynamic route on previews).
 */
export const PHYSICS_PREVIEW_HOME_ROUTE = "/physics";

/**
 * Where Physics home links point for a request host: `/` on
 * physics hosts, the preview home route on localhost/Workers
 * previews. Physics pages only serve on those two host classes,
 * so no other case reaches a rendered link.
 */
export function physicsHomeHref(host: string): string {
	return isPhysicsHost(host) ? "/" : PHYSICS_PREVIEW_HOME_ROUTE;
}

/**
 * Biology hub route on dev/preview hosts, where `/` is the personal
 * homepage. Real hosts never serve it: biology hosts have the hub
 * at `/` and sections/units at `/<section>[/<unit>]` (dispatched in
 * the [topic]/[lesson] segment by host); main/study/cooking/etch
 * 404 every biology route.
 */
export const BIOLOGY_PREVIEW_HOME_ROUTE = "/biology";

/** Link base for biology pages: `/` on biology hosts, `/biology` on previews. */
export function biologyBaseHref(host: string): string {
	return isBiologyHost(host) ? "/" : BIOLOGY_PREVIEW_HOME_ROUTE;
}

/**
 * Economics home route on dev/preview hosts, where `/` is the
 * personal homepage. Real hosts never serve it as home: economics
 * hosts have home at `/`, main/study/cooking/etch/apologetics 404
 * it like every other economics route. Section routes live under
 * /economics/<slug> on every serving host (static segment, so they
 * never collide with Etch's /<topic>/<lesson> dynamic route on
 * previews).
 */
export const ECONOMICS_PREVIEW_HOME_ROUTE = "/economics";

/**
 * Where economics home links point for a request host: `/` on
 * economics hosts, the preview home route on localhost/Workers
 * previews.
 */
export function economicsHomeHref(host: string): string {
	return isEconomicsHost(host) ? "/" : ECONOMICS_PREVIEW_HOME_ROUTE;
}
