import { describe, it, expect } from "vitest";
import { CARD_SPEC } from "../src/lib/features/workbench/card-tuning.js";
import {
	changes,
	createParameters,
	editParameters,
	startGesture,
	finishGesture,
	travel,
	toggleLock,
	resetParameters,
} from "../src/lib/features/workbench/parameter-engine.js";
import {
	draftKey,
	saveDraft,
	restoreDraft,
	readPresets,
	writePresets,
} from "../src/lib/features/workbench/studio/storage.js";
import {
	fields,
	readTheme,
	openTheme,
	sectionsOf,
	makePreset,
	loadPreset,
	numericCss,
	numericValue,
	pickerColor,
	pickerValue,
	themeCss,
} from "../src/lib/features/workbench/studio/theme.js";
import {
	BASE_THEME_NAMES,
	tokenOverrideSchema,
	globalTokenBridgeCss,
	globalTokenRules,
} from "../src/lib/features/workbench/token-overrides.js";
import {
	componentParameters,
	versionSchemas,
	type PlaygroundSpec,
} from "../src/lib/features/workbench/tuner.js";

describe("Valar parameter sessions", () => {
	it("uses the real Card contract and the same history as global tokens", () => {
		const start = componentParameters(CARD_SPEC, {
			spacing: 16,
			smallSpacing: 12,
			headerGap: 4,
			radius: "lg",
		});
		const next = editParameters(start, { spacing: 20 });
		expect(changes(next.spec.baseline, next.values)).toEqual({ spacing: 20 });
		expect(travel(next, "undo").values).toEqual(start.values);
		expect(() => editParameters(next, { spacing: 51 })).toThrow();
		expect(() => editParameters(next, { bogus: 0 })).toThrow();
	});
	it("handles mixed value types without depending on framework state", () => {
		const s = createParameters<{ on: boolean; title: string }>({
			scope: { kind: "component", component: "sample" },
			baseline: { on: true, title: "Hi" },
			parse: (v) => v,
			fields: [
				{ key: "on", kind: "boolean", group: "options" },
				{ key: "title", kind: "text", group: "copy" },
			],
		});
		expect(
			resetParameters(editParameters(s, { on: false, title: "Demo" }), "options").values
		).toEqual({ on: true, title: "Demo" });
	});
	it("groups one drag, cancels no-ops and invalidates redo on a new edit", () => {
		const s = openTheme("neutral");
		let gesture = startGesture(s);
		for (const n of [0, 0.25, 0.5, 0.75, 1])
			gesture = editParameters(gesture, { "light.radius": n + "rem" });
		const final = finishGesture(gesture);
		expect(final.past).toHaveLength(1);
		const before = travel(final, "undo");
		expect(before.values).toEqual(s.values);
		expect(travel(before, "redo").values).toEqual(final.values);
		expect(editParameters(before, { "dark.primary": "oklch(0.4 0 0)" }).future).toHaveLength(0);
		expect(finishGesture(editParameters(gesture, s.values)).past).toHaveLength(0);
	});
	it("respects locks during multi-field edits and resets by group", () => {
		const locked = toggleLock(openTheme("neutral"), "light.primary");
		const next = editParameters(locked, {
			"light.primary": "oklch(0 0 0)",
			"dark.primary": "oklch(1 0 0)",
			"light.radius": "1rem",
		});
		expect(next.values["light.primary"]).toBe(locked.values["light.primary"]);
		expect(changes(next.spec.baseline, resetParameters(next, "colors").values)).toEqual({
			"light.radius": "1rem",
		});
		expect(travel(next, "undo").values).toEqual(locked.values);
	});
});
describe("Theme Studio", () => {
	for (const base of BASE_THEME_NAMES)
		it("round trips every field in " + base, () => {
			const session = openTheme(base);
			expect(Object.keys(session.values).sort()).toEqual(fields.map((f) => f.key).sort());
			const original = readTheme(base, true);
			const preset = makePreset("Example", base, original);
			expect(loadPreset(JSON.parse(JSON.stringify(preset)), base)).toEqual(original);
			for (const field of fields.filter((f) => f.kind === "number")) {
				for (const n of [field.min, field.max]) {
					const value = numericCss(field, n);
					expect(numericValue(value)).toBe(n);
					expect(sectionsOf({ [field.key]: value })).toBeTruthy();
				}
			}
		});
	it("rejects stale scope, illegal ranges and CSS injection without changing a draft", () => {
		const s = openTheme("neutral");
		const preset = makePreset("Test", "neutral", s.values);
		expect(() => loadPreset(preset, "stone")).toThrow();
		const patches: Record<string, string>[] = [
			{ "light.primary": "oklch(0.5 0 0 / 134%)" },
			{ "light.radius": "1rem; } body {color:red" },
			{ "light.font-sans": "url(https://invalid)" },
			{ "light.shadow-blur": "500px" },
			{ "light.motion-ease-enter": "cubic-bezier(2,0,0,1)" },
			{ "dark.spacing": "1rem" },
		];
		for (const patch of patches) expect(() => editParameters(s, patch)).toThrow();
		expect(tokenOverrideSchema.safeParse({ theme: { unknown: 1 } }).success).toBe(false);
		expect(s.values).toEqual(readTheme("neutral"));
	});
	it("keeps alpha and doesn't round-trip untouched OKLCH through sRGB", () => {
		const color = "oklch(1 0 0 / 10%)";
		expect(pickerValue(color)).toBe("#ffffff1a");
		expect(pickerColor("#ffffff1a", color)).toBe(color);
		expect(pickerColor("#ff000080", color)).toContain("/ 0.502");
	});
	it("emits the same component rules for the registry and the preview without duplicating theme variables", () => {
		const patch = {
			light: { primary: "oklch(0.5 0.2 121)", "control-height": "40px" },
			dark: { card: "oklch(0.22 0 0)" },
		};
		const values = openTheme("neutral", patch).values;
		const registry = globalTokenRules(patch, { includeVariables: false });
		expect(registry[":root:not(.dark)"]).toContain("--valar-button-primary: var(--primary)");
		expect(registry[".dark"]).toContain("--valar-card-bg: var(--card)");
		expect(Object.values(registry).join(" ")).not.toContain("oklch(");
		const preview = themeCss("neutral", values);
		for (const [selector, declarations] of Object.entries(registry)) {
			expect(preview).toContain(
				(selector === ".dark" ? ":root.dark" : selector) + " { " + declarations + " }"
			);
		}
		expect(globalTokenRules({}, { includeVariables: false })).toEqual({});
		expect(
			globalTokenRules({}, { bindAllColors: true, includeVariables: false })[".dark"]
		).toContain("--valar-button-primary: var(--primary)");
	});
	it("scopes light changes away from dark and enables geometry only on explicit changes", () => {
		const value = readTheme("neutral", true);
		expect(themeCss("neutral", value)).not.toContain("data-slot");
		const css = globalTokenBridgeCss({
			light: { primary: "oklch(1 0 0)", radius: "1rem", "control-height": "40px" },
		});
		expect(css).toContain(":root:not(.dark)");
		expect(css).toContain("var(--control-height)");
		expect(css).not.toContain("backdrop-filter");
	});
});

const specs = Object.values(
	import.meta.glob<Record<string, unknown>>("../src/lib/features/workbench/*-tuning.ts", {
		eager: true,
	})
).flatMap((module) =>
	Object.entries(module)
		.filter(([key]) => key.endsWith("_SPEC"))
		.map(([, item]) => item as PlaygroundSpec)
);
it.each(specs)("uses the existing $component editor keys and schema", (spec) => {
	const start = Object.fromEntries(
		spec.parameters.map((f) => [f.key, f.kind === "number" ? f.min : f.options[0]!.value])
	);
	const session = componentParameters(spec, start);
	expect(session.spec.scope).toEqual({ kind: "component", component: spec.component });
	expect(Object.keys(session.values)).toHaveLength(spec.parameters.length);
	// Imported files must obey the same scope as the panel, even with a non-strict source schema.
	const schema = versionSchemas(spec.component, spec.valuesSchema).version;
	const record = {
		format: 2,
		component: spec.component,
		id: "7bded121-e074-432c-acbc-17f93fdfdc64",
		name: "Local",
		createdAt: "2026-12-30T00:00:00.000Z",
		source: { style: "style-valar" },
		baseline: start,
		overrides: {},
	};
	expect(schema.parse(record)).toEqual(record);
	expect(schema.safeParse({ ...record, baseline: { ...start, "--primary": "red" } }).success).toBe(
		false
	);
	expect(schema.safeParse({ ...record, overrides: { "light.radius": "2rem" } }).success).toBe(
		false
	);
	expect(() => editParameters(session, { "--primary": "blue" })).toThrow();
});
function memory(): Storage {
	const data = new Map<string, string>();
	return {
		get length() {
			return data.size;
		},
		key: (index) => [...data.keys()][index] ?? null,
		clear: () => data.clear(),
		setItem: (key, value) => {
			data.set(key, value);
		},
		removeItem: (key) => {
			data.delete(key);
		},
		getItem: (key) => data.get(key) ?? null,
	};
}
describe("theme persistence", () => {
	it("round-trips low RGB channels exactly and retains opacity", () => {
		for (const hex of [
			"#068565",
			"#087c97",
			"#1204bb",
			"#23a2172a",
			"#b66312",
			"#d14e3f",
			"#313136",
			"#ef040200",
		]) {
			expect(pickerValue(pickerColor(hex, "oklch(0 0 0)"))).toBe(hex);
		}
	});
	it("rebases only the draft's edits when the source changes", () => {
		const store = memory();
		const next = toggleLock(
			editParameters(openTheme("neutral"), { "light.radius": "1rem" }),
			"light.radius"
		);
		saveDraft(store, "neutral", next);
		expect(restoreDraft(store, "neutral").session.values).toEqual(next.values);
		expect(restoreDraft(store, "neutral").session.locked).toEqual(["light.radius"]);
		expect(restoreDraft(store, "stone").session.values).toEqual(readTheme("stone"));
		const key = draftKey("neutral");
		const saved = JSON.parse(store.getItem(key)!);
		saved.expected.light.primary = "oklch(0.45 0.1 65)";
		store.setItem(key, JSON.stringify(saved));
		const restored = restoreDraft(store, "neutral");
		expect(restored.stale).toBe(true);
		expect(restored.session.values["light.primary"]).toBe(readTheme("neutral")["light.primary"]);
		saveDraft(store, "neutral", openTheme("neutral"));
		expect(store.getItem(key)).toBeNull();
	});
	it("validates every preset before replacing the collection", () => {
		const store = memory();
		const preset = makePreset("Day", "stone", readTheme("stone"));
		writePresets(store, [preset]);
		expect(() => writePresets(store, [{ ...preset, name: " " }])).toThrow();
		expect(() => writePresets(store, Array(51).fill(preset))).toThrow();
		expect(readPresets(store)).toEqual([preset]);
	});
	it("truncates history without dropping current edits", () => {
		let s = openTheme("neutral");
		for (let i = 0; i < 100; i++) s = editParameters(s, { "light.radius": (i % 32) / 16 + "rem" });
		expect(s.past).toHaveLength(80);
		expect(s.values["light.radius"]).toBe("0.1875rem");
	});
});
