import { designFields, type DesignField } from "./fields.js";
import type { TunerValues } from "../tuner.js";

/** Each public field owns one declaration (or a matched pair) on one or more slots.
 * No client-provided selector, token name or arbitrary utility reaches the stylesheet. */
export type Target = {
	slot: string;
	className?: string;
	match?: string;
	suffix?: string;
	motion?: boolean;
};
export type Recipe = DesignField & {
	targets: Target[];
	properties: string[];
};
export const rule = (
	field: DesignField,
	target: Target | Target[],
	property: string | string[]
): Recipe => ({
	...field,
	targets: Array.isArray(target) ? target : [target],
	properties: Array.isArray(property) ? property : [property],
});

const name = (target: Target) => target.className ?? "cn-" + target.slot;
function utility(target: Target, property: string, value: string) {
	const suffix = target.suffix ? `[&${target.suffix.replaceAll(" ", "_")}]:` : "";
	return (
		(target.motion ? "motion-safe:" : "") + suffix + `[${property}:${value.replaceAll(" ", "_")}]!`
	);
}

type Patch = Partial<TunerValues>;
export function styleDesign(fields: Recipe[]) {
	const { shape, defaults } = designFields(fields);
	// Only expanded when validating a write or decoding a previously committed style.
	let byClass: Map<string, Map<string, [string, string | number]>> | undefined;
	function index() {
		if (byClass) return byClass;
		const result = new Map<string, Map<string, [string, string | number]>>();
		for (const field of fields) {
			const values =
				field.kind === "select"
					? field.options.map((o) => o.value)
					: Array.from(
							{ length: Math.floor((field.max - field.min) / (field.step ?? 1)) + 1 },
							(_, i) => field.min + i * (field.step ?? 1)
						);
			for (const target of field.targets) {
				const key = name(target);
				if (!result.has(key)) result.set(key, new Map());
				const lookup = result.get(key)!;
				for (const value of values) {
					const css = field.format(value);
					if (!css) continue;
					for (const property of field.properties) {
						const token = utility(target, property, css);
						lookup.set(token, [field.key, value]);
					}
				}
			}
		}
		byClass = result;
		return result;
	}
	return {
		fields,
		shape,
		defaults,
		accepts: (slot: string, token: string) => index().get(slot)?.has(token) ?? false,
		read(classes: Record<string, string>): TunerValues {
			const baseline = { ...defaults };
			for (const [slot, words] of Object.entries(classes)) {
				const map = index().get(slot);
				if (!map) continue;
				for (const token of words.split(/\s+/)) {
					const entry = map.get(token);
					if (entry) baseline[entry[0]] = entry[1];
				}
			}
			return baseline;
		},
		write(patch: Patch, output: Record<string, string> = {}) {
			for (const field of fields) {
				const value = patch[field.key];
				if (value === undefined) continue;
				const css = field.format(value);
				if (!css) continue;
				for (const target of field.targets) {
					const slot = name(target);
					output[slot] = [output[slot], ...field.properties.map((p) => utility(target, p, css))]
						.filter(Boolean)
						.join(" ");
				}
			}
			return output;
		},
		preview(select: (slot: string) => string, patch: Patch) {
			const rules: string[] = [];
			for (const field of fields) {
				const value = patch[field.key];
				if (value === undefined) continue;
				const css = field.format(value);
				if (!css) continue;
				for (const t of field.targets) {
					const selector = select(t.slot) + (t.match ?? "") + (t.suffix ?? "");
					const declarations = field.properties
						.map((p) => p + ": " + css + " !important;")
						.join(" ");
					const body = selector + " { " + declarations + " }";
					rules.push(
						t.motion ? "@media (prefers-reduced-motion: no-preference) { " + body + " }" : body
					);
				}
			}
			// Important utilities already on the installed component live in cascade layers.
			// Unlayered important preview declarations would lose to them on the next edit.
			return rules.length ? "@layer base {\n" + rules.join("\n") + "\n}" : "";
		},
	};
}
