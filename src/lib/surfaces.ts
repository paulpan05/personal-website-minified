import { mainSiteForHost } from "@/lib/study/hosts";

/**
 * Single registry of public surfaces, in nav/footer/hub order.
 * Travel is owner-only and deliberately absent (hidden by design).
 * Hrefs are derived from the serving host so paulpan.net links to
 * *.paulpan.net and panpaul.com to *.panpaul.com.
 */
export interface PublicSurface {
	label: string;
	href: string;
	blurb: string;
	audience: string;
}

export function publicSurfacesForHost(host: string): PublicSurface[] {
	const site = mainSiteForHost(host);
	return [
		{
			label: "Study",
			href: site.studyHref,
			blurb:
				"Vetted-source study sections — System Design, DSA, Leadership, AI Engineering, GPU, Mobile, Reliability, and the Language Library — with plans, flashcards, quiz, and lectures.",
			audience: "For engineers studying for depth and interviews.",
		},
		{
			label: "Cooking",
			href: site.cookingHref,
			blurb: "Public recipes, browsable signed-out.",
			audience: "For anyone cooking from the recipes.",
		},
		{
			label: "Etch",
			href: site.etchHref,
			blurb:
				"Visual microlearning: short card lessons and a daily quiz across finance, philosophy, psychology, history, science, and internet & computing.",
			audience: "For two-minute daily learning.",
		},
		{
			label: "Writing",
			href: site.writingHref,
			blurb:
				"How I work with a personal AI agent — commissioning, gates, and postmortems, with deep-dives on the failures.",
			audience: "For people building with AI agents.",
		},
		{
			label: "Earth & Astronomy",
			href: site.earthAstronomyHref,
			blurb:
				"College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and short/deep lectures.",
			audience: "For self-learners studying the planet and the cosmos.",
		},
		{
			label: "Apologetics",
			href: site.apologeticsHref,
			blurb:
				"Apologetics training for Christians: argument-shaped units with cards, quiz, and practice.",
			audience: "For Christians learning to defend the faith.",
		},
	];
}
