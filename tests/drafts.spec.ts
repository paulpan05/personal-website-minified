import { expect, test } from "@playwright/test";
import {
	draftStorageKey,
	isDraftKind,
	parseDraft,
	pickNewestDraft,
} from "../src/lib/study/draft-logic";

// Draft restore logic (routes + draft persistence PR). Node-only.

test("draft keys are per kind/item/language", () => {
	expect(draftStorageKey("dsa-code", "ex-1", "cpp")).not.toBe(
		draftStorageKey("dsa-code", "ex-1", "python"),
	);
	expect(draftStorageKey("system-design-rubric", "pastebin")).toBe(
		"study-draft:system-design-rubric:pastebin:",
	);
	expect(isDraftKind("dsa-code")).toBe(true);
	expect(isDraftKind("bogus")).toBe(false);
});

test("parseDraft rejects corrupt records", () => {
	expect(parseDraft(null)).toBeNull();
	expect(parseDraft("not json")).toBeNull();
	expect(parseDraft('{"payload":{}}')).toBeNull();
	expect(parseDraft('{"payload":{},"updatedAt":"nope"}')).toBeNull();
	expect(
		parseDraft('{"payload":{"a":1},"updatedAt":"2026-12-20T00:00:00Z"}'),
	).toEqual({ payload: { a: 1 }, updatedAt: "2026-12-20T00:00:00Z" });
});

test("newest draft wins; stale drafts never beat the baseline", () => {
	const older = { payload: "old", updatedAt: "2026-12-20T01:00:00Z" };
	const newer = { payload: "new", updatedAt: "2026-12-20T02:00:00Z" };
	expect(pickNewestDraft(older, newer)?.payload).toBe("new");
	expect(pickNewestDraft(newer, older)?.payload).toBe("new");
	expect(pickNewestDraft(null, newer)?.payload).toBe("new");
	expect(pickNewestDraft(null, null)).toBeNull();
	// Saved row newer than both drafts: restore nothing.
	expect(pickNewestDraft(older, newer, "2026-12-20T03:00:00Z")).toBeNull();
	expect(
		pickNewestDraft(older, newer, "2026-12-20T01:30:00Z")?.payload,
	).toBe("new");
});
