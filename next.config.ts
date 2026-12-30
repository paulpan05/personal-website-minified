import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true,
	// Baseline security headers. The CSP is deliberately partial (framing, base
	// URI, plugins, form targets): a script/style policy needs per-request
	// nonces under Next's inline scripts, and a wrong one blanks the site.
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "Strict-Transport-Security", value: "max-age=31536000" },
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
					{
						key: "Content-Security-Policy",
						value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
					},
				],
			},
			{
				// Owner-only travel hosts: belt-and-braces noindex header
				// alongside per-page metadata (Access gate redirects are
				// Cloudflare-edge responses and carry neither).
				source: "/(.*)",
				has: [{ type: "host", value: "travel\\..*" }],
				headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
			},
		];
	},
};

export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
