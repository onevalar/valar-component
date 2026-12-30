import type { Locale } from "$lib/i18n/config.js";
import english from "./spec-labels.en.json" with { type: "json" };
import type { PlaygroundSpec, TunerValues } from "./tuner.js";

/** Only presentation fields change: parameter keys, option values, CSS and saved data do not. */
export function localizedSpec<V extends TunerValues, C>(
	spec: PlaygroundSpec<V, C>,
	locale: Locale
): PlaygroundSpec<V, C> {
	if (locale === "zh") return spec;
	const labels: Readonly<Record<string, string>> = english;
	const translate = (label: string) => labels[label] ?? label;
	return {
		...spec,
		group: translate(spec.group),
		description: translate(spec.description),
		tokens: spec.tokens.map(([name, label]) => [name, translate(label)]),
		parameters: spec.parameters.map((p) => {
			const copy = {
				section: p.sectionEn ?? (p.section && translate(p.section)),
				note: p.noteEn ?? (p.note && translate(p.note)),
				label: p.en ?? translate(p.label),
			};
			return p.kind === "select"
				? {
						...p,
						...copy,
						options: p.options.map((o) => ({ ...o, label: o.en ?? translate(o.label) })),
					}
				: { ...p, ...copy };
		}),
	};
}
