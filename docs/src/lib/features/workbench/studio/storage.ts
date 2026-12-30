import {
	difference,
	draftSchema,
	openTheme,
	presetList,
	sectionsOf,
	storageKey,
	type Base,
	type ThemeSession,
	type Values,
	type Preset,
} from "./theme.js";
import { changes } from "../parameter-engine.js";
import { serializeTokenOverrides } from "../token-overrides.js";

export const activeKey = storageKey + ".active";
export const draftKey = (base: Base) => storageKey + ".draft." + base;
export const flashKey = storageKey + ".written";

export function saveDraft(store: Storage, base: Base, session: ThemeSession) {
	if (session.gesture) return;
	const patch = changes(session.spec.baseline, session.values) as Values;
	if (!Object.keys(patch).length && !session.locked.length) {
		store.removeItem(draftKey(base));
		return;
	}
	store.setItem(
		draftKey(base),
		JSON.stringify({
			base,
			expected: difference(base, session.spec.baseline),
			override: sectionsOf(patch),
			locked: session.locked,
		})
	);
}

/** Rebase only the user's edits. Never reapply unrelated values from an older library. */
export function restoreDraft(store: Storage, base: Base) {
	const raw = store.getItem(draftKey(base));
	if (!raw) return { session: openTheme(base), stale: false };
	const draft = draftSchema.parse(JSON.parse(raw));
	if (draft.base !== base) throw new Error("Invalid base");
	const session = openTheme(base, draft.override, draft.locked);
	const current = difference(base, session.spec.baseline);
	return {
		session,
		stale:
			serializeTokenOverrides({ [base]: current }) !==
			serializeTokenOverrides({ [base]: draft.expected }),
	};
}

export function readPresets(store: Storage) {
	return presetList.parse(JSON.parse(store.getItem(storageKey) ?? "[]"));
}

export function writePresets(store: Storage, list: Preset[]) {
	const result = presetList.parse(list);
	store.setItem(storageKey, JSON.stringify(result));
	return result;
}

export function downloadPreset(preset: Preset) {
	const url = URL.createObjectURL(
		new Blob([JSON.stringify(preset, null, 2) + "\n"], { type: "application/json" })
	);
	const link = document.createElement("a");
	link.href = url;
	link.download =
		"valar-" +
		preset.base +
		"-" +
		preset.name.replace(/[^\p{Letter}\p{Number}_-]/gu, "-") +
		".json";
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
