// Use TYPE_FRAMES and SILENCE for pure geometry, e.g. in a worker.
//
//   const { dots, strokes } = TYPE_FRAMES.signal(200, seconds, voice ?? SILENCE, {});
//
// What comes back is final: strokes to draw first (polylines with opacity
// per point), then dots in z-sorted order. Ink convention as thinking-orbs:
// `white` is the paper-theme ink in [0,1]; on a dark substrate a renderer
// mirrors it (`1 - white`) so near marks read bright.

export { TYPE_FRAMES, VOICE_ORB_TYPES, type VoiceOrbType } from "./registry.js";
export { SILENCE, type TypeFrame, type TypeOpts, type VoiceInput } from "./types.js";
export type { Dot, OrbFrame, Stroke } from "./types.js";
export type { FrameLight } from "./core.js";
export { finalizeFrame, makeProj, radiusScale } from "./core.js";
export { paintDots, paintFrame, paintStrokes, type OrbGlow, type OrbTint } from "./paint.js";
export { colorRamp, type OrbColors } from "./colors.js";
export { leanFrame, leanReach, LEAN_DEFAULTS, type LeanAmounts } from "./lean.js";
