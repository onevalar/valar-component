/*!
MIT License

Copyright (c) 2026 Jakub Antalik

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
metal-fx
Copyright (c) Jakub Antalik

This product includes software developed by Paper Design, Inc.

  Paper Shaders (https://github.com/paper-design/shaders)
  Copyright (c) Paper Design, Inc.
  Licensed under the Apache License, Version 2.0
  http://www.apache.org/licenses/LICENSE-2.0

Specifically:

  * The `liquidMetal` fragment shader is consumed unmodified at build time
    from the `@paper-design/shaders` npm package and inlined into the
    distributed bundle. See src/engine/shaders.ts.

  * The sizing vertex shader in src/engine/shaders.ts (`VERT_SHADER_SRC`) is
    copied verbatim from `packages/shaders/src/vertex-shader.ts` @ 0.0.80.
    It is vendored rather than imported because the package exposes it only
    through `ShaderMount`, which owns its own canvas and animation loop.

No changes were made to either shader's source.

Paper Shaders
Copyright 2026 Paper

Powered by Paper Shaders:
https://shaders.paper.design
*/
export { default as MetalFx } from './MetalFx.svelte';
export { default as MetalText } from './MetalText.svelte';
export { default as MetalBadge } from './MetalBadge.svelte';
export { METAL_TEXT_DEFAULTS, type TextInnerShadow } from './text.js';
export { METAL_BADGE_DEFAULTS, type MetalBadgeCore } from './badge.js';
export { useMetalBend } from './useMetalBend.svelte.js';
export { BEND, BEND_DEFAULTS, setBendConfig, resetBendConfig, type BendConfig } from './engine/bend/config.js';
export { useMetalTextReflection } from './useMetalTextReflection.svelte.js';
export { paintTextRun, textMaskDataUrl } from './engine/textMask.js';

export type {
  MetalBadgeProps,
  MetalTextProps,
  MetalFxRef,
  MetalFxProps,
  MetalFxVariant,
  MetalFxTheme,
  MetalFxPreset,
  MetalFxReflectionTarget,
} from './types.js';

// Engine primitives for driving the renderer directly.
export {
  PRESETS,
  SHAPE_NONE,
  SHAPE_CIRCLE,
  SHAPE_DAISY,
  SHAPE_DIAMOND,
  SHAPE_METABALLS,
  FIT_NONE,
  FIT_CONTAIN,
  FIT_COVER,
  hexToRgb,
  hexToRgba,
  type Preset,
  type PresetMode,
  type PresetName,
  type PresetTheme,
} from './engine/presets.js';

export {
  createInstance,
  destroyInstance,
  updateInstance,
  setSharedPreset,
  setSharedPresetMode,
  getSharedPreset,
  setInstanceDeform,
  redrawInstance,
  pauseShared,
  resumeShared,
} from './engine/renderer/loop.js';

export type { MetalFxInstance, DeformFn, DeformLayers, MaskFn } from './engine/renderer/core.js';
export { RIM_DEFAULTS, type RimOptions } from './engine/rim.js';
export { isMetalFxSupported } from './engine/renderer/core.js';

// Live glow tuning — mutable singleton read by the glow engine every frame.
export {
  GLOW,
  GLOW_DEFAULTS,
  GLOW_MARKUP_KEYS,
  setGlowConfig,
  resetGlowConfig,
  subscribeGlowConfig,
  type GlowConfig,
} from './engine/glow/config.js';

// Cursor light: glint under the pointer + catch-light facing it.
export {
  CURSOR_LIGHT,
  CURSOR_LIGHT_DEFAULTS,
  setCursorLightConfig,
  resetCursorLightConfig,
  setCursorSprite,
  type CursorLightConfig,
  type CursorSprite,
} from './engine/cursor/light.js';

// Cursor-as-occluder for proximity reflections.
export {
  REFLECTION_OCCLUDER,
  REFLECTION_OCCLUDER_DEFAULTS,
  setReflectionOccluderConfig,
  resetReflectionOccluderConfig,
  type ReflectionOccluderConfig,
} from './engine/reflection/paint.js';
