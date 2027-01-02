import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { assembleApologeticsUnit } from "../src/lib/apologetics/content";
import type { GlossaryTerm } from "../src/lib/apologetics/glossary";
import type { ApologeticsLectureEntry } from "../src/lib/apologetics/lecture";
import type { ApologeticsUnit, UnitEntry } from "../src/lib/apologetics/types";

// Test-only full-corpus access: Apologetics content ships as
// static assets in public/apologetics-content/ and is loaded
// server-side at runtime; specs read the same files directly
// and assemble entry layers exactly as the server loader does.
const dir = join(process.cwd(), "public/apologetics-content");
const read = <T>(name: string): T =>
	JSON.parse(readFileSync(join(dir, name), "utf8")) as T;

export const APOLOGETICS_UNITS: ApologeticsUnit[] = readdirSync(dir)
	.filter((f) => f.startsWith("track-") && f.endsWith(".json"))
	.sort()
	.flatMap((f) => {
		const data = read<{
			units: ApologeticsUnit[];
			entry: Record<string, UnitEntry>;
		}>(f);
		return data.units.map((unit) =>
			assembleApologeticsUnit(unit, data.entry[unit.id]),
		);
	});

export const APOLOGETICS_GLOSSARY: GlossaryTerm[] =
	read<{ terms: GlossaryTerm[] }>("glossary.json").terms;

const bsb = read<{
	meta: {
		attribution: string;
		termsUrl: string;
		sourceSha256: string;
		[key: string]: unknown;
	};
	verses: Record<string, string | null>;
	locators: Record<string, string[]>;
}>("bsb.json");
export const BSB_META = bsb.meta;
export const BSB_VERSES = bsb.verses;
export const BSB_LOCATORS = bsb.locators;

export const APOLOGETICS_LECTURE_MANIFEST: ApologeticsLectureEntry[] =
	read<{ entries: ApologeticsLectureEntry[] }>("lecture-manifest.json")
		.entries;

export function apologeticsLectureFor(unitId: string) {
	return APOLOGETICS_LECTURE_MANIFEST.find((e) => e.unitId === unitId);
}
