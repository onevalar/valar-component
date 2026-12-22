import type { Settings } from "./fixtures.js";

const presets = ["chromatic", "silver", "gold"] as const;

export function metalSettings({ theme, value, variant, reduced }: Settings) {
	// The example receives 90% and attenuates the circle a second time.
	const strength = (0.9 * value) / 100;
	return { theme, reduced, strength, preset: presets[variant] ?? "chromatic" };
}

// MetalBadge initializes the same renderer as the circle, with its own chromatic default.
export function syncMetalPreset(
	{ preset, theme, reduced }: ReturnType<typeof metalSettings>,
	getPreset: () => unknown,
	setPreset: (preset: (typeof presets)[number], theme: Settings["theme"]) => void
) {
	if (reduced || preset === "chromatic") return;
	const frame = requestAnimationFrame(() => {
		if (getPreset()) setPreset(preset, theme);
	});
	return () => cancelAnimationFrame(frame);
}
