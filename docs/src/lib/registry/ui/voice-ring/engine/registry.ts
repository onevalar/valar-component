// Type key → geometry builder: the portable surface. A native port draws
// exactly what these return, so its output matches the web's by
// construction rather than by re-implementation.

import { frameAura } from "./aura.js";
import { frameAuraMono } from "./auraMono.js";
import { frameOrbit } from "./orbit.js";
import { framePixel } from "./pixel.js";
import { frameSash } from "./sash.js";
import { frameSignal } from "./signal.js";
import { frameSwell } from "./swell.js";
import type { TypeFrame } from "./types.js";

/**
 * The seven orb types:
 * - `orbit`   — particles on tilted orbits in perspective; a voice zooms it toward you
 * - `sash`    — an undulating band of dotted lanes; a voice deepens the wave
 * - `signal`  — a wireframe of great circles; a voice deforms it like a skin
 * - `swell`   — a halftone sphere of drifting clouds; a voice bulges its surface
 * - `pixel`   — a ball of square pixels, halftone shaded; a voice bulges it and lights it in rings
 * - `aura-mono` — the aura's rings as two loops of grey tube; a voice opens them into a turning globe
 * - `aura`    — signal's rings drawn in light: a blooming spectrum; a voice bends and brightens it
 */
export type VoiceOrbType = "orbit" | "sash" | "signal" | "swell" | "pixel" | "aura-mono" | "aura";

export const VOICE_ORB_TYPES: readonly VoiceOrbType[] = [
	"orbit",
	"sash",
	"signal",
	"swell",
	"pixel",
	"aura-mono",
	"aura",
];

export const TYPE_FRAMES: Record<VoiceOrbType, TypeFrame> = {
	orbit: frameOrbit,
	sash: frameSash,
	signal: frameSignal,
	swell: frameSwell,
	pixel: framePixel,
	"aura-mono": frameAuraMono,
	aura: frameAura,
};
