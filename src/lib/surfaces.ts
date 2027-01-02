import { mainSiteForHost, SURFACE_REGISTRY } from "@/lib/study/hosts";

/**
 * Sites Hub listing, derived from the single surface registry
 * (src/lib/surface-registry.json): every entry with a hub listing,
 * in hub order. Travel is owner-only and the not-live surfaces
 * (chemistry/philosophy/language) have no hub listing, so none of
 * them can ever ship a hub link. Hrefs are derived from the
 * serving host so paulpan.net links to *.paulpan.net and
 * panpaul.com to *.panpaul.com. Practical Life (life.*) is live
 * and listed.
 */
export interface PublicSurface {
	label: string;
	href: string;
	blurb: string;
	audience: string;
	/**
	 * Launch state. Only "live" surfaces are listed anywhere
	 * (Sites Hub, homepage, hub metadata): a not-live surface's
	 * subdomain may not resolve yet, so listing it ships a dead
	 * link. Flip the registry status to "live" in the same change
	 * that attaches the custom domains.
	 */
	status: "live" | "not-live";
}

/** Every hub-registered surface, live or not, in Sites Hub order. */
export function allSurfacesForHost(host: string): PublicSurface[] {
	const { domain } = mainSiteForHost(host);
	return SURFACE_REGISTRY.surfaces
		.filter((surface) => surface.hub !== null)
		.sort((a, b) => (a.hub?.order ?? 0) - (b.hub?.order ?? 0))
		.map((surface) => ({
			label: surface.label,
			href: `https://${surface.subdomain}.${domain}`,
			blurb: surface.hub?.blurb ?? "",
			audience: surface.hub?.audience ?? "",
			status: surface.status === "live" ? "live" : "not-live",
		}));
}

/**
 * Surfaces actually listed to visitors: live ones only. The Sites
 * Hub, homepage listing, and hub metadata all derive from this, so
 * a not-live surface can never ship a dead hub link.
 */
export function publicSurfacesForHost(host: string): PublicSurface[] {
	return allSurfacesForHost(host).filter((surface) => surface.status === "live");
}
