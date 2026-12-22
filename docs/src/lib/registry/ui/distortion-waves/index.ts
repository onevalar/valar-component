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
*/
export { default as DistortionWave } from "./DistortionWave.svelte";
export type { DistortionWaveHandle, DistortionWaveProps } from "./DistortionWave.svelte";

export { WaveController } from "./controller.js";
export type { PaletteLike, PlayOptions, SourceLike, WaveOptions, WaveStyleInput } from "./controller.js";

export {
  bezierEase,
  COVER_ZONE,
  defaultStyle,
  duration,
  hexToRgb,
  LIGHT,
  LIGHT_PALETTES,
  lightPalette,
  lightSinglePalette,
  lightStyle,
  LUMPS,
  makeParticles,
  newFront,
  PALETTES,
  particleAt,
  rgbToHex,
  rimLumps,
  singlePalette,
  smooth,
  waveFront,
} from "./model.js";
export type { Appearance, Front, Palette, PaletteName, Particle, Point, Rect, RGB, Spot, WaveStyle, WaveType } from "./model.js";

export { WaveRenderer } from "./renderer.js";
export type { DotBuffer, FrameOptions, RendererOptions, ScreenSlot } from "./renderer.js";

export { backgroundOf, onLightSurface, snapshot } from "./capture.js";
export type { CaptureFunction, CaptureRequest, Snapshot, SnapshotOptions } from "./capture.js";
