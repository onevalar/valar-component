/*!
 * liquid-gooey 0.2.2 — Svelte adaptation of Jakubantalik/Libraries.dev
 * MIT License
 *
 * Copyright (c) 2026 Jakub
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import LiquidItem from "./liquid-item.svelte";
import Root from "./liquid.svelte";

export const Liquid = Object.assign(Root, { Item: LiquidItem });
export { LiquidItem };
export type {
	LiquidProps,
	LiquidItemProps,
	LiquidEffect,
	BendTuning,
	MoveTuning,
	MorphTuning,
	DissolveOptions,
} from "./tuning.js";
export { IMAGE_MELT_DEFAULTS, type ImageMeltOptions } from "./image-melt.js";
export {
	EVOLVE_DEFAULTS,
	MOVE_DEFAULTS,
	ObserveEngine,
	type EvolveOptions,
	type MoveOptions,
} from "./observer.js";
export {
	easingFunction,
	presets,
	type SpringConfig,
	type Transition,
	type TransitionPreset,
} from "./spring.js";
export type { CornerRadii } from "./geometry.js";
