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
		],
	},
	...nextCoreWebVitals,
	...nextTypescript,
];

export default config;
