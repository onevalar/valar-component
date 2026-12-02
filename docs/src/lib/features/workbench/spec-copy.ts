import type { Locale } from "$lib/i18n/config.js";
import english from "./spec-labels.en.json" with { type: "json" };
import type { TunerSpec, TunerValues } from "./tuner.js";

/** Only presentation fields change: parameter keys, option values, CSS and saved data do not. */
export function localizedSpec<V extends TunerValues, C>(
	spec: TunerSpec<V, C>,
	locale: Locale
): TunerSpec<V, C> {
	if (locale === "zh") return spec;
	const labels: Readonly<Record<string, string>> = english;
	const translate = (label: string) => labels[label] ?? label;
	return {
		...spec,
		group: translate(spec.group),
		description: translate(spec.description),
		tokens: spec.tokens.map(([name, label]) => [name, translate(label)]),
		parameters: spec.parameters.map((p) =>
			p.kind === "select"
				? {
						...p,
						label: translate(p.label),
						options: p.options.map((o) => ({ ...o, label: translate(o.label) })),
					}
				: { ...p, label: translate(p.label) }
		),
	};
}
