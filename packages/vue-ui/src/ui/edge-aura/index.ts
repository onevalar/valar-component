export { default as EdgeAura } from "./EdgeAura.vue";
export {
	EDGE_AURA_PALETTES,
	type EdgeAuraPaletteName,
	type EdgeAuraPaletteStop,
	type EdgeAuraPaletteStops,
} from "./palettes";
export { EDGE_AURA_PRESETS, type EdgeAuraPresetName } from "./presets";
export {
	createAuraEngine,
	defineEdgeAuraOptions,
	EDGE_AURA_DEFAULTS,
	type AuraEngine,
	type EdgeAuraOptions,
} from "./engine";
export type { EdgeAuraHandle, EdgeAuraMode, EdgeAuraState } from "./controller";
