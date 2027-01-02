import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
	issueMediaToken,
	verifyMediaToken,
	MEDIA_TOKEN_TTL_SEC,
} from "../src/lib/study/media-token";

// Signed expiring media URLs: issue/verify, tamper/expiry rejection.

process.env.BETTER_AUTH_SECRET = "test-secret-for-media-token-spec";

const SCOPE = "lectures/dsa/complexity-amortized";
const NOW = 1_800_000_000;

test("valid token verifies for its scope only", async () => {
	const token = await issueMediaToken(SCOPE, NOW);
	expect(token).not.toBeNull();
	expect(token!.exp).toBe(NOW + MEDIA_TOKEN_TTL_SEC);
	expect(
		await verifyMediaToken(SCOPE, String(token!.exp), token!.sig, NOW + 60),
	).toBe(true);
	expect(
		await verifyMediaToken(
			"lectures/dsa/other-unit",
			String(token!.exp),
			token!.sig,
			NOW + 60,
		),
	).toBe(false);
});

test("missing, tampered, and expired tokens are rejected", async () => {
	const token = await issueMediaToken(SCOPE, NOW);
	expect(await verifyMediaToken(SCOPE, null, null, NOW)).toBe(false);
	expect(await verifyMediaToken(SCOPE, String(token!.exp), null, NOW)).toBe(false);
	const tampered = token!.sig.slice(0, -1) + (token!.sig.endsWith("A") ? "B" : "A");
	expect(
		await verifyMediaToken(SCOPE, String(token!.exp), tampered, NOW),
	).toBe(false);
	expect(
		await verifyMediaToken(
			SCOPE,
			String(token!.exp),
			token!.sig,
			token!.exp + 1,
		),
	).toBe(false);
	// Far-future expiry (forged long-lived link) is rejected too.
	expect(
		await verifyMediaToken(SCOPE, String(NOW + 99999999), token!.sig, NOW),
	).toBe(false);
});

test("player removes download affordance", () => {
	const src = readFileSync("src/components/shared/LecturePlayer.tsx", "utf8");
	expect(src).toContain('controlsList="nodownload"');
	expect(src).toContain("disablePictureInPicture");
	expect(src).toContain("onContextMenu");
	expect(src).toContain("/api/media-token?scope=");
});
