import { mainSiteForHost } from "@/lib/study/hosts";

/**
 * Single registry of public surfaces, in Sites Hub order.
 * Travel is owner-only and deliberately absent (hidden by design).
 * Hrefs are derived from the serving host so paulpan.net links to
 * *.paulpan.net and panpaul.com to *.panpaul.com.
 */
export interface PublicSurface {
	label: string;
	href: string;
	blurb: string;
	audience: string;
	/**
	 * Launch state. Only "live" surfaces are listed anywhere
	 * (Sites Hub, homepage, hub metadata): a not-live surface's
	 * subdomain may not resolve yet (life.* was NXDOMAIN while the
	 * hub linked it, Jan 1 2027 audit), so listing it ships a dead
	 * link. Flip to "live" in the same change that attaches the
	 * custom domains.
	 */
	status: "live" | "not-live";
}

/** Every registered surface, live or not, in Sites Hub order. */
export function allSurfacesForHost(host: string): PublicSurface[] {
	const site = mainSiteForHost(host);
	return [
		{
			label: "Study",
			href: site.studyHref,
			blurb:
				"Vetted-source study sections — System Design, DSA, Leadership, AI Engineering, GPU, Mobile, Reliability, and the Language Library — with plans, flashcards, quiz, and lectures.",
			audience: "For engineers studying for depth and interviews.",
			status: "live",
		},
		{
			label: "Cooking",
			href: site.cookingHref,
			blurb: "Public recipes, browsable signed-out.",
			audience: "For anyone cooking from the recipes.",
			status: "live",
		},
		{
			label: "Etch",
			href: site.etchHref,
			blurb:
				"Visual microlearning: short card lessons and a daily quiz across finance, philosophy, psychology, history, science, and internet & computing.",
			audience: "For two-minute daily learning.",
			status: "live",
		},
		{
			label: "Writing",
			href: site.writingHref,
			blurb:
				"How I work with a personal AI agent — commissioning, gates, and postmortems, with deep-dives on the failures.",
			audience: "For people building with AI agents.",
			status: "live",
		},
		{
			label: "Geography",
			href: site.geographyHref,
			blurb:
				"College geography — physical, human, and regional geography plus GIS, cartography, and methods — with maps, plans, flashcards, quiz, practice, and lectures.",
			audience: "For self-learners studying place, space, and human-environment systems.",
			status: "live",
		},
		{
			label: "History",
			href: site.historyHref,
			blurb:
				"College-level world history, c. 15,000 BCE to 2000: every region, cited study layers, maps, timelines, flashcards, quiz, and source-criticism practice.",
			audience: "For anyone studying history itself, in depth.",
			status: "live",
		},
		{
			label: "Math",
			href: site.mathHref,
			blurb:
				"University mathematics from proof foundations through calculus, linear algebra, discrete mathematics, and probability — plans, flashcards, quiz, and practice from vetted textbooks.",
			audience: "For self-learners and engineers building real fluency.",
			status: "live",
		},
		{
			label: "Biology",
			href: site.biologyHref,
			blurb:
				"College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.",
			audience: "For self-learners studying biology at college depth.",
			status: "live",
		},
		{
			label: "Literature",
			href: site.literatureHref,
			blurb:
				"College-level literature across the world's traditions — close reading, form, theory, and criticism in named editions and translations, with plans, flashcards, quiz, practice, and lectures.",
			audience: "For readers studying literature in depth.",
			status: "live",
		},
		{
			label: "Art",
			href: site.artHref,
			blurb:
				"Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums — with cited study layers, cards, quiz, and lectures.",
			audience: "For self-learners who want to see, make, and judge art.",
			status: "live",
		},
		{
			label: "Faith Tech",
			href: site.faithtechHref,
			blurb:
				"Technology in service of the church: theology of technology, Bible software, AI ethics, church media, missions, discipleship, privacy, and tentmaking.",
			audience: "For Christians building and governing church and mission technology.",
			status: "live",
		},
		{
			label: "Earth & Astronomy",
			href: site.earthAstronomyHref,
			blurb:
				"College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and short/deep lectures.",
			audience: "For self-learners studying the planet and the cosmos.",
			status: "live",
		},
		{
			label: "Physics",
			href: site.physicsHref,
			blurb:
				"College physics from foundations to advanced theory: entry explanations, derivations, computed diagrams, flashcards, quiz, and practice.",
			audience: "For self-learners and engineers studying physics in depth.",
			status: "live",
		},
		{
			label: "Economics & Finance",
			href: site.economicsHref,
			blurb:
				"Economics and finance from first principles — micro and macro theory, money and banking, personal finance — with plain-language entries, cited study layers, flashcards, quiz, and practice.",
			audience: "For anyone learning how economies and finance actually work.",
			status: "live",
		},
		{
			label: "Practical Life",
			href: site.lifeHref,
			blurb:
				"The practical competence of adult life — health, money, home, work, law and safety, relationships, digital life, and life administration — with cited reading, diagrams, cards, quiz, practice, and lectures.",
			audience: "For adults who want everyday competence taught in depth.",
			// Code-complete but life.* custom domains are not attached
			// yet (NXDOMAIN, Jan 1 2027 audit) — hidden until live.
			status: "not-live",
		},
		{
			label: "Apologetics",
			href: site.apologeticsHref,
			blurb:
				"Apologetics training for Christians: argument-shaped units with cards, quiz, and practice.",
			audience: "For Christians learning to defend the faith.",
			status: "live",
		},
	];
}

/**
 * Surfaces actually listed to visitors: live ones only. The Sites
 * Hub, homepage listing, and hub metadata all derive from this, so
 * a not-live surface can never ship a dead hub link.
 */
export function publicSurfacesForHost(host: string): PublicSurface[] {
	return allSurfacesForHost(host).filter((surface) => surface.status === "live");
}
