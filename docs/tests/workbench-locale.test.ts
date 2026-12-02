import { expect, it } from "vitest";
import { localizedSpec } from "../src/lib/features/workbench/spec-copy.js";
import type { TunerSpec } from "../src/lib/features/workbench/tuner.js";

const modules = import.meta.glob<Record<string, unknown>>(
	"../src/lib/features/workbench/*-tuning.ts",
	{ eager: true }
);
const specs = Object.values(modules).flatMap((module) =>
	Object.entries(module)
		.filter(([name]) => name.endsWith("_SPEC"))
		.map(([, value]) => value as TunerSpec)
);

it.each(specs)(
	"localizes $component controls without changing keys, values or token names",
	(source) => {
		expect(localizedSpec(source, "zh")).toBe(source);
		const en = localizedSpec(source, "en");
		expect(en.tokens.map(([name]) => name)).toEqual(source.tokens.map(([name]) => name));
		expect(en.parameters.map((p) => p.key)).toEqual(source.parameters.map((p) => p.key));
		const values = (spec: TunerSpec) =>
			spec.parameters.flatMap((p) => (p.kind === "select" ? p.options.map((o) => o.value) : []));
		expect(values(en)).toEqual(values(source));
		// DialKit indexes controls by display label; translations must also be unique per panel.
		expect(new Set(en.parameters.map((p) => p.label)).size).toBe(en.parameters.length);
		const copy = [
			en.group,
			en.description,
			...en.tokens.map(([, label]) => label),
			...en.parameters.flatMap((p) => [
				p.label,
				...(p.kind === "select" ? p.options.map((o) => o.label) : []),
			]),
		];
		for (const text of copy) expect(text).not.toMatch(/\p{Script=Han}/u);
	}
);
