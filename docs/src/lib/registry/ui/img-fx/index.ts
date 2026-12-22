/*!
 * Adapted from img-fx 0.5.2 for Svelte 5.
 * MIT License
 *
 * Copyright (c) 2026 Jakub Antalik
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
export { default as ImageGeneration } from "./image-generation.svelte";
export type {
	ImageGenerationCycleEvent,
	ImageGenerationHandle,
	ImageGenerationPreset,
	ImageGenerationProps,
	ImageGenerationTheme,
} from "./types.js";
export {
	PRESETS,
	hexToRgb,
	parseCssColor,
	type EasingKey,
	type MaskShape,
	type MosaicConfig,
	type Preset,
	type PresetMode,
	type PresetName,
	type PresetTheme,
	type RevealConfig,
} from "./presets/index.js";
export {
	createCycle,
	createInstance,
	createReveal,
	destroyInstance,
	ease,
	effectiveCardBg,
	getFrameRate,
	getMaxDpr,
	loadImage,
	pickRandomImage,
	samplePaletteFromCanvas,
	setFrameRate,
	setInstanceCardBg,
	setInstanceColors,
	setInstancePaused,
	setInstancePreset,
	setInstanceStrength,
	setInstanceVisible,
	setMaxDpr,
	setSharedFragmentShader,
	IMAGE_FRAGMENT_SHADER,
	updateInstanceSize,
	type CreateInstanceOptions,
	type CreateRevealOptions,
	type Cycle,
	type CycleEvent,
	type CycleOptions,
	type CyclePhase,
	type EaseFn,
	type Instance,
	type RevealState,
	type RevealStartOptions,
	type SampledPalette,
} from "./engine/index.js";
