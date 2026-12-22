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
export { default, default as VoiceBeam } from "./VoiceBeam.svelte";

export { useMicrophone } from "./useMicrophone.svelte.js";
export type {
	UseMicrophoneOptions,
	UseMicrophoneResult,
	MicrophoneState,
} from "./useMicrophone.svelte.js";

export { getAudioContext, isAudioSupported } from "./audio.js";
export { parseRgb } from "./color.js";

export {
	voiceDefaults,
	voiceTypePresets,
	voiceTypeStyle,
	resolveVoiceDefaults,
	resolveVoiceStyle,
	pixelGlowDefault,
	pixelDustDefault,
	pixelDomeDefault,
} from "./presets.js";
export type { VoiceGeometry, VoiceTypeStyle } from "./presets.js";

export type {
	VoiceBeamProps,
	VoiceBeamType,
	VoiceBeamTheme,
	VoiceBeamLook,
	VoiceBeamDotShape,
	VoiceBeamLinePattern,
	VoiceBeamColorVariant,
	VoiceBeamLevel,
	VoiceBeamMotion,
	VoiceThemeColors,
} from "./types.js";

/* Looks that plug in as objects (Libraries Pro's mosaic, dots and lines). */
export type {
	VoiceLook,
	VoicePixelLook,
	VoicePixelKit,
	VoiceSurfaceLook,
	VoiceSurfaceFrame,
	VoiceLookConfig,
} from "./look.js";

export { themePresets, voicePalettes, voiceLobes, LOBE_SPACING, LOBE_SPAN } from "./styles.js";
export type { VoiceLobe } from "./styles.js";
