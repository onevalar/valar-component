import { expect, it } from "vitest";
import { UI_CATALOG, validateUi } from "$lib/agent/ui-catalog.js";
import { galleryExamples } from "../src/routes/[[lang]]/(app)/(layout)/gallery/examples.js";

it("translates every gallery sample without mutating the catalog or translating names", () => {
	const originals = UI_CATALOG.map(({ name, useWhen, example }) => ({
		name,
		useWhen,
		result: validateUi(example),
	}));
	const english = galleryExamples("en");
	expect(english.map(({ type }) => type)).toEqual(UI_CATALOG.map(({ type }) => type));
	for (const { type, name, useWhen, result } of english) {
		expect(result.ok, type).toBe(true);
		expect(name).toBeTruthy();
		expect(useWhen).toBeTruthy();
		// Personal names and avatar initials are intentionally identical in both locales.
		expect(
			JSON.stringify({ name, useWhen, result }).replace(/林岚|林|王|张三|李四/g, ""),
			type
		).not.toMatch(/\p{Script=Han}/u);
	}
	expect(
		galleryExamples("zh").map(({ name, useWhen, result }) => ({ name, useWhen, result }))
	).toEqual(originals);
	expect(english.find(({ type }) => type === "SelectField")?.result).toMatchObject({
		root: {
			props: {
				options: [
					{ value: "zh", label: "Chinese" },
					{ value: "en", label: "English" },
				],
			},
		},
	});
	expect(english.find(({ type }) => type === "Table")?.result).toMatchObject({
		root: {
			props: {
				rows: [
					{ name: "张三", tokens: 12000 },
					{ name: "李四", tokens: 8000 },
				],
			},
		},
	});
});
