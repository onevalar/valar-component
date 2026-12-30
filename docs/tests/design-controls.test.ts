import { readFileSync } from "node:fs";
import { parseStyleCss } from "@valar/svelte-parity/inject-style-classes";
import { compile as compileSvelte } from "svelte/compiler";
import { compile as compileTailwind } from "tailwindcss";
import { describe, expect, it } from "vitest";
import { BUTTON_SPEC, buttonOverrideClasses } from "../src/lib/features/workbench/button-tuning.js";
import { CARD_SPEC, cardOverrideClasses } from "../src/lib/features/workbench/card-tuning.js";
import { auraFields } from "../src/lib/features/workbench/design/aura.js";
import { buttonDesign } from "../src/lib/features/workbench/design/button.js";
import { cardDesign } from "../src/lib/features/workbench/design/card.js";
import { composerVariable, composerFields } from "../src/lib/features/workbench/design/composer.js";
import {
	EDGE_AURA_SPEC,
	auraDefaults,
	auraPalette,
	auraOptions,
} from "../src/lib/features/workbench/edge-aura-tuning.js";
import {
	ISSUE_COMPOSER_SPEC,
	composerDefaults,
	composerStyle,
} from "../src/lib/features/workbench/issue-composer-tuning.js";
import { editParameters, travel } from "../src/lib/features/workbench/parameter-engine.js";
import {
	applyStyleOverrides,
	styleOverridePayloadSchema,
} from "../src/lib/features/workbench/style-overrides.js";
import {
	componentParameters,
	versionSchemas,
	type TunerValues,
	type TunerParameter,
} from "../src/lib/features/workbench/tuner.js";

function limits(p: TunerParameter) {
	return p.kind === "select" ? p.options.map((o) => o.value) : [p.min, p.max];
}
const source = (file: string) =>
	readFileSync(new URL("../src/lib/registry/ui/" + file, import.meta.url), "utf8");

describe("Design inventory and legacy versions", () => {
	for (const spec of [CARD_SPEC, BUTTON_SPEC, EDGE_AURA_SPEC, ISSUE_COMPOSER_SPEC]) {
		it(spec.title + " keeps the original v2 values and validates all design fields", () => {
			const defs = spec.extensionDefaults!;
			const keys = spec.parameters.map((p) => p.key);
			const inventory: Record<string, number[]> = {
				card: [62, 58],
				button: [147, 134],
				"edge-aura": [58, 53],
				"issue-composer": [98, 93],
			};
			expect([keys.length, Object.keys(defs).length]).toEqual(inventory[spec.component]);
			expect(new Set(keys).size).toBe(keys.length);
			const old: TunerValues = Object.fromEntries(
				spec.parameters
					.filter((p) => !Object.hasOwn(defs, p.key))
					.map((p) => [p.key, limits(p)[0]!])
			);
			const input = {
				format: 2,
				component: spec.component,
				id: crypto.randomUUID(),
				name: "Initial",
				createdAt: new Date().toISOString(),
				source: { style: "style-valar" },
				baseline: old,
				overrides: {},
			};
			const { version } = versionSchemas<TunerValues>(spec.component, spec.valuesSchema, defs);
			const parsed = version.parse(input);
			expect(parsed.baseline).toEqual({ ...defs, ...old });
			expect(parsed.overrides).toEqual({});
			const extension = Object.keys(defs)[0]!;
			const intermediate = { ...old, [extension]: defs[extension] };
			expect(version.parse({ ...input, baseline: intermediate }).baseline).toEqual(parsed.baseline);
			expect(version.safeParse({ ...input, baseline: defs }).success).toBe(false);
			expect(
				version.safeParse({ ...input, baseline: { ...old, "--primary": "red" } }).success
			).toBe(false);
			expect(version.safeParse({ ...input, overrides: { "--primary": "red" } }).success).toBe(
				false
			);
			const more = spec.parameters.filter((p) => Object.hasOwn(defs, p.key));
			expect(more.map((p) => p.key).sort()).toEqual(Object.keys(defs).sort());
			for (const field of more) {
				expect(field.section && field.en && field.sectionEn, field.key).toBeTruthy();
				if (field.when) expect(keys).toContain(field.when[0]);
				for (const value of limits(field)) {
					expect(
						version.safeParse({ ...input, overrides: { [field.key]: value } }).success,
						field.key + "=" + value
					).toBe(true);
				}
				expect(
					version.safeParse({
						...input,
						overrides: {
							[field.key]: field.kind === "number" ? field.max + 1 : "--not-a-component-value",
						},
					}).success
				).toBe(false);
			}
		});
	}
});

describe("Card and Button local CSS", () => {
	for (const [label, design] of [
		["Card", cardDesign],
		["Button", buttonDesign],
	] as const) {
		it(label + " validates, previews and reads each declared choice on its own slot", async () => {
			const candidates = new Set<string>();
			for (const f of design.fields)
				for (const value of limits(f)) {
					const patch = { [f.key]: value };
					const out = design.write(patch);
					const css = f.format(value);
					if (!css) {
						expect(out).toEqual({});
						continue;
					}
					const payload = styleOverridePayloadSchema.parse({ style: "valar", classes: out });
					const map = parseStyleCss(applyStyleOverrides("", payload));
					expect(design.read(map), f.key + " = " + value).toEqual({ ...design.defaults, ...patch });
					const preview = design.preview((slot) => ".demo " + slot, patch);
					for (const prop of f.properties)
						expect(preview).toContain(prop + ": " + css + " !important;");
					for (const classList of Object.values(out))
						for (const token of classList.split(/\s+/)) candidates.add(token);
				}
			const compiler = await compileTailwind(".demo { @apply " + [...candidates].join(" ") + "; }");
			expect(compiler.build([])).not.toContain("@apply");
		});
		it(
			label + " can apply a complete set of changes and replace the same properties again",
			async () => {
				let text = "";
				for (const order of [0, -1]) {
					const patch = Object.fromEntries(
						design.fields.map((p) => [
							p.key,
							limits(p)
								.filter((v) => p.format(v))
								.at(order)!,
						])
					);
					const classes = design.write(patch);
					const payload = styleOverridePayloadSchema.parse({ style: "valar", classes });
					text = applyStyleOverrides(text, payload);
					const saved = parseStyleCss(text);
					expect(design.read(saved)).toEqual({ ...design.defaults, ...patch });
					for (const [name, value] of Object.entries(classes))
						expect(saved[name]?.split(/\s+/).sort(), name).toEqual(value.split(/\s+/).sort());
					const compiler = await compileTailwind(text);
					expect(compiler.build([])).not.toContain("@apply");
				}
			}
		);
	}
});
it("fits the development endpoint even when every field uses its longest declaration", () => {
	for (const [spec, write] of [
		[CARD_SPEC, cardOverrideClasses],
		[BUTTON_SPEC, buttonOverrideClasses],
	] as const) {
		const patch: TunerValues = {};
		for (const field of spec.parameters) {
			const length = (value: string | number) =>
				JSON.stringify(write({ [field.key]: value })).length;
			patch[field.key] = limits(field).reduce((longest, next) =>
				length(next) > length(longest) ? next : longest
			);
		}
		const payload = styleOverridePayloadSchema.parse({ style: "valar", classes: write(patch) });
		expect(JSON.stringify(payload).length).toBeLessThanOrEqual(20_000);
	}
});
it("rejects unregistered colors, token writes, unrelated slots and oversized legacy changes", () => {
	for (const [slot, value] of [
		["cn-button", "[--primary:red]!"],
		["cn-card", "[background-color:#000]!"],
		["cn-card", "[color:var(--not-a-color)]!"],
		["cn-input", "[color:var(--primary)]!"],
		["cn-input", "rounded-md ".repeat(80)],
	]) {
		expect(
			styleOverridePayloadSchema.safeParse({ style: "valar", classes: { [slot!]: value } }).success
		).toBe(false);
	}
});
describe("Component props and copyable examples", () => {
	it("maps every Composer design property to a style consumed by the shipped component", () => {
		const component = source("issue-composer/issue-composer.svelte").replace(/var\(\s+/g, "var(");
		expect(ISSUE_COMPOSER_SPEC.overrideClasses).toBeUndefined();
		expect(composerStyle({})).toBe("");
		for (const p of composerFields) {
			const key = composerVariable(p.key);
			expect(component, p.key).toContain("var(" + key);
			for (const value of limits(p)) {
				if (value === p.initial) continue;
				const patch = { [p.key]: value };
				const result = composerStyle(patch);
				expect(result, p.key).toBe(key + ":" + p.format(value) + ";");
				expect(ISSUE_COMPOSER_SPEC.usage!({ ...composerDefaults, ...patch })).toContain(
					key + '="' + p.format(value) + '"'
				);
			}
		}
		expect(() => composerStyle({ titleColor: "var(--primary)" })).toThrow();
		const wide = {
			...composerDefaults,
			...Object.fromEntries(composerFields.map((p) => [p.key, limits(p).at(-1)!])),
		};
		const snippet = ISSUE_COMPOSER_SPEC.usage!(wide);
		const script =
			'<script>import IssueComposer from "./issue-composer.svelte";let open = $state(false);function onCreate() {}</script>';
		expect(compileSvelte(script + snippet, { filename: "Create.svelte" }).warnings).toEqual([]);
	});
	it("emits every applicable Aura option and resolves theme stops from the canvas", () => {
		const tokens = ["primary", "chart-1", "chart-3", "chart-5"].map((name, i) => ({
			name: "--" + name,
			value: ["#091827", "#203040", "#7396df", "#feea12"][i]!,
			label: name,
		}));
		const sample = {
			...auraDefaults,
			seedMode: "fixed",
			originMode: "fixed",
			throttle: "on",
			whitenMode: "manual",
			highlight: "on",
			normalize: "manual",
			palette: "theme",
			keyXSpan: 50,
			keyXMin: 0,
		} as typeof auraDefaults;
		const example = (v: typeof sample) => EDGE_AURA_SPEC.usage!(v, { tokens, dark: false });
		expect(EDGE_AURA_SPEC.overrideClasses).toBeUndefined();
		const stops = auraPalette(sample, tokens);
		expect(stops).toEqual([
			[0, [9, 24, 39]],
			[0.25, [32, 48, 64]],
			[0.5, [115, 150, 223]],
			[0.75, [254, 234, 18]],
			[1, [9, 24, 39]],
		]);
		expect(example(sample)).toContain(JSON.stringify(stops));
		const script = '<script>import EdgeAura from "./edge-aura.svelte";</script>';
		expect(compileSvelte(script + example(sample), { filename: "Aura.svelte" }).warnings).toEqual(
			[]
		);
		expect(auraOptions(sample, true).palette?.background).toBe("dark");
		expect(auraOptions({ ...sample, keyXSpan: 100, keyXMin: 30 }, false).input?.keyXSpan).toBe(0.7);
		expect(auraOptions(auraDefaults, false).motion?.highlight).toBeUndefined();
		expect(auraOptions(auraDefaults, false).palette?.coreWhiten).toBeUndefined();
		expect(auraOptions(auraDefaults, false).palette?.normalizeTarget).toBeUndefined();
		for (const p of auraFields) {
			const values = limits(p);
			const before = { ...sample, [p.key]: values[0]! };
			const after = { ...sample, [p.key]: values.at(-1)! };
			expect(example(before), p.key).not.toBe(example(after));
		}
	});
});
it("keeps the design reference synchronized with actual controls, ranges and dependencies", async () => {
	const specs = [CARD_SPEC, BUTTON_SPEC, EDGE_AURA_SPEC, ISSUE_COMPOSER_SPEC];
	const code = (s: string) => "`" + s + "`";
	const lines = [
		"# Playground 设计参数索引",
		"",
		"按组件分组，列出 " +
			specs.reduce((n, s) => n + s.parameters.length, 0) +
			" 个可保存的字段。不同尺寸和变体分别计数。使用方式和哪些项会随预览切换，见[组件设计属性清单](PLAYGROUND_COMPONENTS.md)。",
		"",
		"数值依次为下限、上限与步长。标有联动的范围在编辑时会根据相关参数收窄。初始值对应未定制的扩展字段，标记为「库内读取」的值随本地组件版本变化。选择「样式自带」会保留该部位的原有样式。全局 token 均只读。",
		"",
		"此文件由组件定义生成。维护者修改参数后，在 " +
			code("docs") +
			" 目录运行 " +
			code("pnpm exec vitest run tests/design-controls.test.ts -u") +
			" 并复核差异。",
		"",
	];
	const menus = new Map<string, number>();
	for (const spec of specs)
		for (const p of spec.parameters) {
			if (p.kind === "select") {
				const list = p.options.map((v) => v.label).join("、");
				menus.set(list, (menus.get(list) ?? 0) + 1);
			}
		}
	const reused = [...menus].filter(([list, n]) => n > 2 && list.length > 20).map(([list]) => list);
	lines.push("## 共用选项", "", ...reused.map((list, i) => "- **" + (i + 1) + "**　" + list), "");
	for (const spec of specs) {
		const defaults: TunerValues =
			spec === EDGE_AURA_SPEC
				? auraDefaults
				: spec === ISSUE_COMPOSER_SPEC
					? composerDefaults
					: spec.extensionDefaults!;
		lines.push(
			"## " + spec.title,
			"",
			"共 " +
				spec.parameters.length +
				" 项。" +
				(spec === ISSUE_COMPOSER_SPEC
					? "传入组件的 CSS 属性以 " +
						code("--issue-composer-") +
						" 开头，字段名改为小写连字符格式。"
					: ""),
			""
		);
		const sections = new Map<string, string[]>();
		for (const p of spec.parameters) {
			const section = p.section ?? spec.group;
			const initial = defaults[p.key];
			const label =
				(p.kind === "select" ? p.options.find((o) => o.value === initial)?.label : initial) ??
				"库内读取";
			const range =
				p.kind === "number"
					? [p.min, p.max, p.step ?? 1].join(" / ")
					: p.options.map((v) => v.label).join("、");
			const i = reused.indexOf(range);
			const condition = p.when ? " · " + code(p.when[0] + "=" + p.when.slice(1).join("/")) : "";
			const line = [
				"",
				p.label,
				code(p.key),
				String(label),
				(i === -1 ? range : "选项 " + (i + 1)) + condition + (p.bounds ? " · 联动" : ""),
				"",
			]
				.join(" | ")
				.trim();
			if (!sections.has(section)) sections.set(section, []);
			sections.get(section)!.push(line);
		}
		for (const [name, rows] of sections)
			lines.push(
				"### " + name,
				"",
				"| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |",
				"| --- | --- | --- | --- |",
				...rows,
				""
			);
	}
	await expect(lines.join("\n")).toMatchFileSnapshot("../../standards/PLAYGROUND_FIELDS.md");
});
it("clamps dependent dimensions on imports and keeps the adjustment within one undo step", () => {
	const initial = componentParameters(ISSUE_COMPOSER_SPEC, composerDefaults);
	const compact = editParameters(initial, { height: 220 });
	const large = editParameters(compact, { headerHeight: 84, footerHeight: 88 });
	expect(large.values.height).toBe(268);
	expect(travel(large, "undo").values).toEqual(compact.values);
	const imported = componentParameters(EDGE_AURA_SPEC, auraDefaults, { keyXMin: 40, keyXSpan: 90 });
	expect(imported.values.keyXSpan).toBe(60);
	const thin = editParameters(imported, {
		band: 8,
		inset: 30,
		coreSigmaBase: 0.2,
		coreSigmaVar: 3,
	});
	expect(thin.values).toMatchObject({ inset: 3, coreSigmaVar: 0.1 });
	expect(travel(thin, "undo").values).toEqual(imported.values);
	expect(EDGE_AURA_SPEC.valuesSchema.safeParse(thin.values).success).toBe(true);
	const preset = Object.fromEntries(
		BUTTON_SPEC.parameters.map((p) => [p.key, p.kind === "select" ? p.options[0]!.value : p.min])
	);
	const baseline = BUTTON_SPEC.valuesSchema.parse({
		...preset,
		...buttonDesign.defaults,
		"default.height": 32,
	});
	const small = componentParameters(BUTTON_SPEC, baseline, {
		"default.height": 16,
		"default.iconSize": 22,
		"default.textSize": "xl",
	});
	expect(small.values["default.height"]).toBeGreaterThanOrEqual(26);
});
