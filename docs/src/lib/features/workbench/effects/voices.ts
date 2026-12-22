import type { Settings } from "./fixtures.js";

// Libraries.dev demo signal: a syllable pulse, phrase envelope and short rest.
function signal(volume: number, offset = 0) {
	return () => {
		const t = performance.now() / 1000 + offset;
		if (t % 9 > 6.6) return 0;
		const syllable = ((1 + Math.sin(2 * Math.PI * 3.1 * t)) / 2) ** 1.6;
		const phrase = 0.75 + 0.25 * Math.sin(2 * Math.PI * 0.55 * t + 1);
		const amplitude = syllable * phrase * (0.86 + 0.14 * Math.sin(23.7 * t));
		return Math.min(1, amplitude * 1.05) * (volume / 100);
	};
}

export function voiceScene({ variant, theme, reduced, value = 100 }: Settings) {
	const shared = { theme, paused: reduced };
	const level = signal(value);
	const types = variant ? (["mono", "ring"] as const) : (["ring", "mono"] as const);
	return {
		phone: {
			...shared,
			type: "mobile",
			look: variant ? "dither" : "glow",
			scale: 0.85,
			borderRadius: 44.88,
			level: signal(value, 4.5),
		},
		chat: { ...shared, look: variant ? "glow" : "dither", pixelMagnet: 0, level },
		rings: types.flatMap((type) =>
			(["listening", "processing"] as const).map((state) => ({
				label:
					(type === "mono" ? "Mono: " : "") +
					(state === "listening" ? "Listening / Speaking" : "Processing"),
				props: { ...shared, type, state, size: 150, level: state === "listening" ? level : 0 },
			}))
		),
	} as const;
}

export const prompt = "Set a timer for ten minutes and remind me to water the plants";

// Advance from the engine's smoothed amplitude, not a second animation loop.
export function dictation(update: (text: string) => void) {
	const words = prompt.split(" ");
	let count = 0;
	let lastWord = 0;
	let quietSince: number | undefined;
	return (level: number) => {
		const now = performance.now();
		if (level < 0.05) {
			quietSince ??= now;
			if (count && now - quietSince > 2500) {
				count = 0;
				update("");
			}
		} else if (level > 0.2) {
			quietSince = undefined;
			if (level > 0.22 && now - lastWord > 320 && count < words.length) {
				lastWord = now;
				update(words.slice(0, ++count).join(" "));
			}
		}
	};
}
