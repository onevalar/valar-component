import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	buildDiaGradient,
	buildRevealUnits,
	clamp,
	DIA_DEFAULT_COLORS,
	DIA_SWEEP_END,
	DIA_SWEEP_START,
	diaSweepEase,
	findLongest,
	MARKER_SPECS,
	MARKER_VARIANT_LIST,
	shimmerSpreadPx,
	splitInertiaWords,
	TYPOGRAPHY_GROUPS,
	TYPOGRAPHY_VARIANT_META,
} from "./logic.ts";

describe("text group shared logic", () => {
	it("computes dia-text sweep easing and gradient boundaries", () => {
		assert.equal(diaSweepEase(0), 0);
		assert.equal(diaSweepEase(0.5), 0.5);
		assert.equal(diaSweepEase(1), 1);
		assert.equal(diaSweepEase(-0.5), 0);
		assert.equal(diaSweepEase(1.5), 1);

		const startGrad = buildDiaGradient(DIA_SWEEP_START, DIA_DEFAULT_COLORS, "var(--foreground)");
		assert.match(startGrad, /transparent 100%\)$/);

		const endGrad = buildDiaGradient(DIA_SWEEP_END, DIA_DEFAULT_COLORS, "var(--foreground)");
		assert.equal(endGrad, "linear-gradient(90deg, var(--foreground), var(--foreground))");
	});

	it("splits reveal-text into words and characters with monotonic delays", () => {
		const byWord = buildRevealUnits(["Hello world", "Next"], "word", 0.1, 0.05);
		assert.equal(byWord.accessibleText, "Hello world Next");
		assert.equal(byWord.unitsByLine.length, 2);
		assert.equal(byWord.unitsByLine[0].length, 2);
		assert.equal(byWord.unitsByLine[0][0].spaceAfter, true);
		assert.equal(byWord.unitsByLine[0][1].spaceAfter, false);
		assert.equal(byWord.unitsByLine[1][0].delaySec, 0.2);

		const byChar = buildRevealUnits("Hi!", "char", 0, 0.03);
		assert.equal(byChar.unitsByLine[0].map((u) => u.unit).join(""), "Hi!");
		assert.equal(byChar.unitsByLine[0][0].spaceAfter, false);

		const empty = buildRevealUnits("", "word");
		assert.equal(empty.accessibleText, "");
		assert.equal(empty.unitsByLine.length, 0);
	});

	it("computes shimmer spread, longest item, clamp, and inertia word split", () => {
		assert.equal(shimmerSpreadPx("Hello", 3), 15);
		assert.equal(shimmerSpreadPx("", 2), 0);
		assert.equal(findLongest(["a", "longer", "mid"]), "longer");
		assert.equal(findLongest([]), "");
		assert.equal(clamp(100, -46, 46), 46);
		assert.equal(clamp(-100, -46, 46), -46);
		assert.deepEqual(splitInertiaWords("  Interfaces   remember  momentum "), [
			"Interfaces",
			"remember",
			"momentum",
		]);
		assert.deepEqual(splitInertiaWords("   "), []);
	});

	it("covers all 22 typography variants and 12 marker variants", () => {
		const allTypo = TYPOGRAPHY_GROUPS.flatMap((g) => g.variants);
		assert.equal(allTypo.length, 22);
		assert.equal(Object.keys(TYPOGRAPHY_VARIANT_META).length, 22);
		assert.equal(TYPOGRAPHY_VARIANT_META.h1.element, "h1");
		assert.equal(TYPOGRAPHY_VARIANT_META["paragraph-md"].element, "p");

		assert.equal(MARKER_VARIANT_LIST.length, 12);
		assert.equal(MARKER_SPECS.highlight.behindText, true);
		assert.equal(MARKER_SPECS.circle.strokes?.length, 2);
		assert.equal(MARKER_SPECS.crossOut.strokes?.length, 2);
		assert.equal(MARKER_SPECS.bracket.strokes?.length, 2);
		assert.equal(MARKER_SPECS.doubleUnderline.strokes?.length, 2);
		assert.equal(MARKER_SPECS.arrow.strokes?.length, 2);
	});
});
