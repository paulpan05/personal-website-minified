import { expect, test } from "@playwright/test";
import {
	googleCredentialsForHost,
	type GoogleCredentialsEnv,
} from "../src/lib/study/google-credentials";

// Per-surface Google projects (Dec 24, 2026): each surface's SSO is
// enabled only by its own credential pair, never another surface's.
const ALL: GoogleCredentialsEnv = {
	GOOGLE_CLIENT_ID: "study-id",
	GOOGLE_CLIENT_SECRET: "study-secret",
	COOKING_GOOGLE_CLIENT_ID: "cooking-id",
	COOKING_GOOGLE_CLIENT_SECRET: "cooking-secret",
	ETCH_GOOGLE_CLIENT_ID: "etch-id",
	ETCH_GOOGLE_CLIENT_SECRET: "etch-secret",
	APOLOGETICS_GOOGLE_CLIENT_ID: "apologetics-id",
	APOLOGETICS_GOOGLE_CLIENT_SECRET: "apologetics-secret",
	PHYSICS_GOOGLE_CLIENT_ID: "physics-id",
	PHYSICS_GOOGLE_CLIENT_SECRET: "physics-secret",
};

test("google credential selection is per-surface", () => {
	for (const host of ["study.paulpan.net", "study.panpaul.com"]) {
		expect(googleCredentialsForHost(host, ALL), host).toEqual({
			clientId: "study-id",
			clientSecret: "study-secret",
		});
	}
	for (const host of ["cooking.paulpan.net", "cooking.panpaul.com"]) {
		expect(googleCredentialsForHost(host, ALL), host).toEqual({
			clientId: "cooking-id",
			clientSecret: "cooking-secret",
		});
	}
	for (const host of ["etch.paulpan.net", "etch.panpaul.com"]) {
		expect(googleCredentialsForHost(host, ALL), host).toEqual({
			clientId: "etch-id",
			clientSecret: "etch-secret",
		});
	}
	for (const host of ["apologetics.paulpan.net", "apologetics.panpaul.com"]) {
		expect(googleCredentialsForHost(host, ALL), host).toEqual({
			clientId: "apologetics-id",
			clientSecret: "apologetics-secret",
		});
	}
	for (const host of ["physics.paulpan.net", "physics.panpaul.com"]) {
		expect(googleCredentialsForHost(host, ALL), host).toEqual({
			clientId: "physics-id",
			clientSecret: "physics-secret",
		});
	}
});

test("study credentials alone do not enable cooking, etch, or apologetics", () => {
	const studyOnly: GoogleCredentialsEnv = {
		GOOGLE_CLIENT_ID: "study-id",
		GOOGLE_CLIENT_SECRET: "study-secret",
	};
	expect(googleCredentialsForHost("study.paulpan.net", studyOnly)).toEqual({
		clientId: "study-id",
		clientSecret: "study-secret",
	});
	expect(googleCredentialsForHost("cooking.paulpan.net", studyOnly)).toBeNull();
	expect(googleCredentialsForHost("cooking.panpaul.com", studyOnly)).toBeNull();
	expect(googleCredentialsForHost("etch.paulpan.net", studyOnly)).toBeNull();
	expect(googleCredentialsForHost("etch.panpaul.com", studyOnly)).toBeNull();
	expect(
		googleCredentialsForHost("apologetics.paulpan.net", studyOnly),
	).toBeNull();
	expect(
		googleCredentialsForHost("apologetics.panpaul.com", studyOnly),
	).toBeNull();
	expect(googleCredentialsForHost("physics.paulpan.net", studyOnly)).toBeNull();
	expect(googleCredentialsForHost("physics.panpaul.com", studyOnly)).toBeNull();
});

test("physics credentials alone do not enable other surfaces", () => {
	const physicsOnly: GoogleCredentialsEnv = {
		PHYSICS_GOOGLE_CLIENT_ID: "physics-id",
		PHYSICS_GOOGLE_CLIENT_SECRET: "physics-secret",
	};
	expect(googleCredentialsForHost("physics.paulpan.net", physicsOnly)).toEqual({
		clientId: "physics-id",
		clientSecret: "physics-secret",
	});
	expect(googleCredentialsForHost("study.paulpan.net", physicsOnly)).toBeNull();
	expect(googleCredentialsForHost("etch.paulpan.net", physicsOnly)).toBeNull();
	expect(
		googleCredentialsForHost("apologetics.paulpan.net", physicsOnly),
	).toBeNull();
	expect(
		googleCredentialsForHost("physics.paulpan.net", {
			PHYSICS_GOOGLE_CLIENT_ID: "physics-id",
		}),
	).toBeNull();
});

test("cooking/etch credentials alone do not enable other surfaces", () => {
	const cookingOnly: GoogleCredentialsEnv = {
		COOKING_GOOGLE_CLIENT_ID: "cooking-id",
		COOKING_GOOGLE_CLIENT_SECRET: "cooking-secret",
	};
	expect(googleCredentialsForHost("cooking.paulpan.net", cookingOnly)).toEqual({
		clientId: "cooking-id",
		clientSecret: "cooking-secret",
	});
	expect(googleCredentialsForHost("study.paulpan.net", cookingOnly)).toBeNull();
	expect(googleCredentialsForHost("etch.paulpan.net", cookingOnly)).toBeNull();

	const etchOnly: GoogleCredentialsEnv = {
		ETCH_GOOGLE_CLIENT_ID: "etch-id",
		ETCH_GOOGLE_CLIENT_SECRET: "etch-secret",
	};
	expect(googleCredentialsForHost("etch.panpaul.com", etchOnly)).toEqual({
		clientId: "etch-id",
		clientSecret: "etch-secret",
	});
	expect(googleCredentialsForHost("study.panpaul.com", etchOnly)).toBeNull();
	expect(googleCredentialsForHost("cooking.panpaul.com", etchOnly)).toBeNull();
});

test("both id and secret are required per surface", () => {
	expect(
		googleCredentialsForHost("study.paulpan.net", {
			GOOGLE_CLIENT_ID: "study-id",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("cooking.paulpan.net", {
			COOKING_GOOGLE_CLIENT_SECRET: "cooking-secret",
		}),
	).toBeNull();
	expect(
		googleCredentialsForHost("etch.paulpan.net", {
			ETCH_GOOGLE_CLIENT_ID: "etch-id",
			ETCH_GOOGLE_CLIENT_SECRET: "",
		}),
	).toBeNull();
	expect(googleCredentialsForHost("study.paulpan.net", {})).toBeNull();
});

test("dev-serving hosts keep study credentials; main/unknown get none", () => {
	for (const host of ["localhost:3100", "127.0.0.1:3100", "feat-x.workers.dev"]) {
		expect(googleCredentialsForHost(host, ALL), host).toEqual({
			clientId: "study-id",
			clientSecret: "study-secret",
		});
	}
	for (const host of ["paulpan.net", "panpaul.com", "example.com"]) {
		expect(googleCredentialsForHost(host, ALL), host).toBeNull();
	}
	// Host matching is case/port-insensitive like the other guards.
	expect(googleCredentialsForHost("Cooking.PaulPan.net:443", ALL)).toEqual({
		clientId: "cooking-id",
		clientSecret: "cooking-secret",
	});
});

test("cooking sign-in has no Google button without cooking secrets", async ({
	request,
}) => {
	// Test server runs without any Google secrets: the cooking
	// surface must stay inert (email/password only).
	for (const host of ["cooking.paulpan.net", "cooking.panpaul.com"]) {
		for (const route of ["/sign-in", "/sign-up"]) {
			const res = await request.get(`http://127.0.0.1:3100${route}`, {
				headers: { host },
			});
			expect(res.status(), `${host}${route}`).toBe(200);
			expect(await res.text(), `${host}${route}`).not.toContain(
				"Sign in with Google",
			);
		}
	}
});
