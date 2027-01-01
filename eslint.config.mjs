import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// eslint-config-next 16 ships native flat configs; the old FlatCompat
// extends ("next/core-web-vitals") breaks on its circular plugin graph.
const config = [
	{
		ignores: [
			".next/**",
			".open-next/**",
			".wrangler/**",
			"node_modules/**",
			"next-env.d.ts",
			"cloudflare-env.d.ts",
			// Separate judge Worker (own tsconfig/runtime; plain CJS service).
			"judge-worker/**",
			// Generated Art content data (scripts/import-art-content.mjs);
			// multi-MB literals OOM eslint and carry no hand-written code.
			"src/lib/art/units/**",
			"src/lib/art/index-data.ts",
			"src/lib/art/sources.ts",
			"src/lib/art/rubrics.ts",
		],
	},
	...nextCoreWebVitals,
	...nextTypescript,
];

export default config;
