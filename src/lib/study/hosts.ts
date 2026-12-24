// Study hub host routing. The hub is served natively at the root of
// its subdomains (hub /, section routes from the registry, /api/*);
// main hosts 404 those paths via the host guard. Both subdomains
// serve it identically; study.paulpan.net is canonical.
export const STUDY_HOSTS = ["study.paulpan.net", "study.panpaul.com"] as const;
export const MAIN_HOSTS = ["paulpan.net", "panpaul.com"] as const;
export const CANONICAL_STUDY_ORIGIN = "https://study.paulpan.net";

/** Subdomain that mirrors a main host's /study paths. */
export function studyHostForMainHost(host: string): string | null {
	if (host === "paulpan.net" || host === "www.paulpan.net")
		return "study.paulpan.net";
	if (host === "panpaul.com" || host === "www.panpaul.com")
		return "study.panpaul.com";
	return null;
}

export interface MainSite {
	/** Bare main domain for this host, e.g. "panpaul.com". */
	domain: string;
	/** Study hub origin paired with that domain. */
	studyHref: string;
}

/**
 * Main-site identity for a request host, so chrome links stay on the
 * domain being served: panpaul.com pairs with study.panpaul.com,
 * paulpan.net with study.paulpan.net. Localhost/Workers previews
 * default to paulpan.net. Section anchors are relative (/#about)
 * and need no domain at all.
 */
export function mainSiteForHost(host: string): MainSite {
	const h = host.toLowerCase().split(":")[0];
	const domain =
		h === "panpaul.com" || h === "www.panpaul.com" || h === "study.panpaul.com"
			? "panpaul.com"
			: "paulpan.net";
	return { domain, studyHref: `https://study.${domain}` };
}

export function isStudyHost(host: string): boolean {
	return (STUDY_HOSTS as readonly string[]).includes(host);
}

export interface ParentSite {
	label: string;
	href: string;
}

/**
 * Main site a study host belongs to, for the chrome's external link:
 * study.panpaul.com links back to panpaul.com, study.paulpan.net to
 * paulpan.net. Localhost/Workers previews default to paulpan.net.
 */
export function parentSiteForStudyHost(host: string): ParentSite {
	const h = host.toLowerCase().split(":")[0];
	const label = h === "study.panpaul.com" ? "panpaul.com" : "paulpan.net";
	return { label, href: `https://${label}` };
}

/**
 * Hosts allowed to serve study pages/APIs: the study subdomains, plus
 * local dev and Workers preview aliases (still Access/JWT fail-closed
 * server-side). Main hosts and anything else get 404.
 */
export function isStudyServingHost(host: string): boolean {
	const h = host.toLowerCase().split(":")[0];
	return (
		isStudyHost(h) ||
		h === "localhost" ||
		h === "127.0.0.1" ||
		h.endsWith(".workers.dev")
	);
}
