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
			label: "Geography",
			href: site.geographyHref,
			blurb:
				"College geography — physical, human, and regional geography plus GIS, cartography, and methods — with maps, plans, flashcards, quiz, practice, and lectures.",
			audience: "For self-learners studying place, space, and human-environment systems.",
		},
		{
			label: "History",
			href: site.historyHref,
			blurb:
				"College-level world history, c. 15,000 BCE to 2000: every region, cited study layers, maps, timelines, flashcards, quiz, and source-criticism practice.",
			audience: "For anyone studying history itself, in depth.",
		},
		{
			label: "Math",
			href: site.mathHref,
			blurb:
				"University mathematics from proof foundations through calculus, linear algebra, discrete mathematics, and probability — plans, flashcards, quiz, and practice from vetted textbooks.",
			audience: "For self-learners and engineers building real fluency.",
		},
		{
			label: "Biology",
			href: site.biologyHref,
			blurb:
				"College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.",
			audience: "For self-learners studying biology at college depth.",
		},
		{
			label: "Literature",
			href: site.literatureHref,
			blurb:
				"College-level literature across the world's traditions — close reading, form, theory, and criticism in named editions and translations, with plans, flashcards, quiz, practice, and lectures.",
			audience: "For readers studying literature in depth.",
		},
		{
			label: "Art",
			href: site.artHref,
			blurb:
				"Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums — with cited study layers, cards, quiz, and lectures.",
			audience: "For self-learners who want to see, make, and judge art.",
		},
		{
			label: "Faith Tech",
			href: site.faithtechHref,
			blurb:
				"Technology in service of the church: theology of technology, Bible software, AI ethics, church media, missions, discipleship, privacy, and tentmaking.",
			audience: "For Christians building and governing church and mission technology.",
		},
		{
			label: "Earth & Astronomy",
			href: site.earthAstronomyHref,
			blurb:
				"College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and short/deep lectures.",
			audience: "For self-learners studying the planet and the cosmos.",
		},
		{
			label: "Physics",
			href: site.physicsHref,
			blurb:
				"College physics from foundations to advanced theory: entry explanations, derivations, computed diagrams, flashcards, quiz, and practice.",
			audience: "For self-learners and engineers studying physics in depth.",
		},
		{
			label: "Economics & Finance",
			href: site.economicsHref,
			blurb:
				"Economics and finance from first principles — micro and macro theory, money and banking, personal finance — with plain-language entries, cited study layers, flashcards, quiz, and practice.",
			audience: "For anyone learning how economies and finance actually work.",
		},
		{
			label: "Practical Life",
			href: site.lifeHref,
			blurb:
				"The practical competence of adult life — health, money, home, work, law and safety, relationships, digital life, and life administration — with cited reading, diagrams, cards, quiz, practice, and lectures.",
			audience: "For adults who want everyday competence taught in depth.",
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
