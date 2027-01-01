/**
 * Label/body agreement gate (Jan 1, 2027; AP6 Muse/GitHub Copilot
 * class, expanded to every Study section).
 *
 * A unit's displayed label (title/heading), slug (id), reading,
 * cards, quiz and practice must all describe the same subject as
 * its body bullets. The failure class: a generator/template fills
 * the heading and templated stems from one subject while the body
 * is another (AP6 headed "Muse", body GitHub Copilot), or swaps
 * two units' labels. Checks are mechanical and section-agnostic:
 *
 * 1. ids are unique kebab slugs; titles unique within a section.
 * 2. Every card/quiz/practice unitId resolves to a unit in the
 *    same section (no orphan or cross-section mapping).
 * 3. Card fronts / quiz stems are not duplicated across units
 *    (a label swap duplicates the victim unit's templated stems).
 * 4. Title-vs-body: the title's distinctive tokens (before any
 *    ':' subtitle, stopwords removed) must be evidenced in the
 *    unit's own reading+bullets+sources; and no *other* unit's
 *    full title head may head this unit's title, reading opener,
 *    card fronts or quiz stems while being absent from its body
 *    subject evidence. Comparative mentions inside bullets are
 *    legitimate and not gated.
 * 5. Slug-vs-title: at least one slug token (len>=3) appears in
 *    the title or body, catching slug/body remapping.
 *
 * Lecture/chapter agreement is gated where lecture scripts live
 * (pipeline gate); this module gates the shipped content mapping
 * that lecture metadata keys derive from (section + unit id).
 */

export interface LabelUnit {
	id: string;
	title: string;
	reading: string;
	notes: readonly { text: string }[];
	tradeoffs?: readonly { text: string }[];
	pitfalls?: readonly { text: string }[];
	sources?: readonly { title: string }[];
}
export interface LabelCard {
	id: string;
	unitId: string;
	front: string;
}
export interface LabelQuiz {
	id: string;
	unitId: string;
	question: string;
}
export interface LabelPractice {
	id: string;
	unitId?: string;
	title: string;
}
export interface LabelSection {
	section: string;
	units: readonly LabelUnit[];
	cards?: readonly LabelCard[];
	quiz?: readonly LabelQuiz[];
	practice?: readonly LabelPractice[];
}

const STOP = new Set([
	"the", "and", "for", "with", "from", "into", "your", "you", "what",
	"how", "why", "when", "where", "which", "does", "are", "is", "a",
	"an", "of", "to", "in", "on", "at", "by", "vs", "deep", "unit",
]);

export function titleHead(title: string): string {
	return title.split(/[:—–]/)[0].trim();
}

function tokens(text: string): string[] {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9+#]+/g, " ")
		.split(/\s+/)
		.filter((t) => t.length >= 3 && !STOP.has(t));
}

function stem(t: string): string {
	return t.replace(/(ing|es|s)$/, "");
}
function evidenced(token: string, body: string): boolean {
	return body.includes(token) || body.includes(stem(token));
}
function bodyText(unit: LabelUnit): string {
	return [
		unit.reading,
		...unit.notes.map((b) => b.text),
		...(unit.tradeoffs ?? []).map((b) => b.text),
		...(unit.pitfalls ?? []).map((b) => b.text),
		...(unit.sources ?? []).map((s) => s.title),
	]
		.join("\n")
		.toLowerCase();
}

export function labelAgreementErrors(input: LabelSection): string[] {
	const errors: string[] = [];
	const { section, units } = input;
	const byId = new Map<string, LabelUnit>();
	const titles = new Map<string, string>();
	for (const unit of units) {
		if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(unit.id)) {
			errors.push(`${section}/${unit.id}: id is not a kebab slug`);
		}
		if (byId.has(unit.id)) errors.push(`${section}/${unit.id}: duplicate unit id`);
		byId.set(unit.id, unit);
		const prevTitle = titles.get(unit.title);
		if (prevTitle) {
			errors.push(
				`${section}/${unit.id}: title duplicates ${prevTitle}: "${unit.title}"`,
			);
		}
		titles.set(unit.title, unit.id);
		if (!unit.reading.trim()) errors.push(`${section}/${unit.id}: empty reading`);
		if (unit.notes.length === 0) errors.push(`${section}/${unit.id}: empty body`);
	}

	// Title head evidenced in own body; slug token evidenced.
	for (const unit of units) {
		const body = bodyText(unit);
		const headTokens = tokens(unit.title);
		const slugEvidence = unit.id.split("-").filter((t) => t.length >= 3 && evidenced(t, body));
		const evidencedTokens = headTokens.filter((t) => evidenced(t, body));
		if (headTokens.length > 0 && evidencedTokens.length === 0 && slugEvidence.length === 0) {
			errors.push(
				`${section}/${unit.id}: title head "${titleHead(unit.title)}" has no token evidenced in reading/body/sources`,
			);
		}
		const slugTokens = unit.id.split("-").filter((t) => t.length >= 3);
		const titleLower = unit.title.toLowerCase();
		if (
			slugTokens.length > 0 &&
			!slugTokens.some((t) => titleLower.includes(t) || body.includes(t))
		) {
			errors.push(
				`${section}/${unit.id}: no slug token evidenced in title/body (slug/body remap?)`,
			);
		}
	}

	// Another unit's title head must not head this unit's label
	// surfaces (title, reading opener, card fronts, quiz stems).
	const headCounts = new Map<string, number>();
	for (const u of units) {
		const h = titleHead(u.title);
		headCounts.set(h, (headCounts.get(h) ?? 0) + 1);
	}
	const heads = units
		.map((u) => ({ id: u.id, head: titleHead(u.title) }))
		.filter(
			(h) =>
				h.head.length >= 4 &&
				!(
					(headCounts.get(h.head) ?? 0) > 1 &&
					units
						.filter((u) => titleHead(u.title) === h.head)
						.every((u, _i, arr) => u.id.split("-")[0] === arr[0].id.split("-")[0])
				),
		);
	const checkSurface = (
		unit: LabelUnit,
		kind: string,
		text: string,
	) => {
		for (const other of heads) {
			if (other.id === unit.id) continue;
			if (
				text.startsWith(`${other.head}:`) ||
				text.startsWith(`${other.head} —`) ||
				text.includes(`does ${other.head} `) ||
				text.includes(`is ${other.head},`) ||
				text.includes(`in ${other.head}?`)
			) {
				errors.push(
					`${section}/${unit.id}: ${kind} is headed/named by another unit "${other.head}" (${other.id}): "${text.slice(0, 120)}"`,
				);
			}
		}
	};
	for (const unit of units) {
		checkSurface(unit, "title", unit.title);
		checkSurface(unit, "reading", unit.reading);
	}

	const checkItems = (
		kind: "card" | "quiz",
		items: readonly (LabelCard | LabelQuiz)[],
		textOf: (i: LabelCard | LabelQuiz) => string,
	) => {
		const seen = new Map<string, string>();
		for (const item of items) {
			const unit = byId.get(item.unitId);
			if (!unit) {
				errors.push(
					`${section}/${item.id}: ${kind} unitId "${item.unitId}" resolves to no unit in section`,
				);
				continue;
			}
			const text = textOf(item);
			checkSurface(unit, kind, text);
			const prev = seen.get(text);
			if (prev && prev !== item.unitId) {
				errors.push(
					`${section}: ${kind} text duplicated across units ${prev} and ${item.unitId}: "${text.slice(0, 120)}"`,
				);
			}
			seen.set(text, item.unitId);
		}
	};
	checkItems("card", input.cards ?? [], (i) => (i as LabelCard).front);
	checkItems("quiz", input.quiz ?? [], (i) => (i as LabelQuiz).question);

	for (const p of input.practice ?? []) {
		if (p.unitId && !byId.has(p.unitId)) {
			errors.push(
				`${section}/${p.id}: practice unitId "${p.unitId}" resolves to no unit in section`,
			);
		}
	}
	return errors;
}
