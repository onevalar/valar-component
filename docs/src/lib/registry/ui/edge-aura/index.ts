export { default as EdgeAura } from "./edge-aura.svelte";
export {
	EDGE_AURA_PALETTES,
	type EdgeAuraPaletteName,
	type EdgeAuraPaletteStop,
	type EdgeAuraPaletteStops,
} from "./palettes.js";
export { EDGE_AURA_PRESETS, type EdgeAuraPresetName } from "./presets.js";
export {
	createAuraEngine,
	defineEdgeAuraOptions,
	EDGE_AURA_DEFAULTS,
	type AuraEngine,
	type EdgeAuraOptions,
} from "./engine.js";
export type { EdgeAuraHandle, EdgeAuraMode, EdgeAuraState } from "./controller.js";
