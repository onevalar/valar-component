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
export { default as VoiceOrb } from "./VoiceOrb.svelte";
export { useMicrophone } from "./useMicrophone.svelte.js";
export type {
	MicrophoneState,
	UseMicrophoneOptions,
	UseMicrophoneResult,
} from "./useMicrophone.svelte.js";
export { acquireAnalyser, getAudioContext, isAudioSupported } from "./audio.js";
export type { AnalyserLease } from "./audio.js";
export { VoiceFollower, SPECTRUM_N } from "./voice.js";
export {
	ACCENT_COLORS,
	EMOTION_COLORS,
	type VoiceOrbAccent,
	type VoiceOrbEmotion,
} from "./emotion.js";
export { PRESETS, resolvePreset } from "./presets.js";
export { VOICE_ORB_TYPES, type VoiceOrbType } from "./engine/registry.js";
export type { OrbTheme, VoiceOrbProps, VoiceOrbState } from "./types.js";
export type { VoiceInput, TypeFrame, TypeOpts } from "./engine/types.js";
export { default as VoiceRing } from "./VoiceRing.svelte";
export type { VoiceRingProps, VoiceRingType } from "./types.js";
