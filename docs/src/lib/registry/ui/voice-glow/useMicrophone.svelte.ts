import { untrack } from "svelte";
import { getAudioContext } from "./audio.js";

export type MicrophoneState = "idle" | "requesting" | "live" | "denied" | "unsupported" | "error";

export interface UseMicrophoneOptions {
	constraints?: MediaTrackConstraints;
	autoStart?: boolean;
}

export interface UseMicrophoneResult {
	readonly stream: MediaStream | null;
	readonly state: MicrophoneState;
	readonly error: Error | null;
	readonly supported: boolean;
	start: () => Promise<MediaStream | null>;
	stop: () => void;
}

/** Call during component initialization. Read mic.stream directly so changes stay reactive. */
export function useMicrophone(options: UseMicrophoneOptions = {}): UseMicrophoneResult {
	const supported =
		typeof navigator !== "undefined" && typeof navigator.mediaDevices?.getUserMedia === "function";
	let stream = $state.raw<MediaStream | null>(null);
	let state = $state<MicrophoneState>(supported ? "idle" : "unsupported");
	let error = $state.raw<Error | null>(null);
	let pending: Promise<MediaStream | null> | null = null;
	let generation = 0;
	let destroyed = false;

	function stop() {
		generation++;
		pending = null;
		for (const track of stream?.getTracks() ?? []) {
			track.removeEventListener("ended", stop);
			track.stop();
		}
		stream = null;
		state = supported ? "idle" : "unsupported";
	}

	async function request(id: number) {
		state = "requesting";
		error = null;
		try {
			// Resume Web Audio synchronously while still inside the user gesture.
			getAudioContext();
			const next = await navigator.mediaDevices.getUserMedia({
				audio: {
					echoCancellation: false,
					noiseSuppression: false,
					autoGainControl: false,
					...options.constraints,
				},
			});
			if (id !== generation) {
				next.getTracks().forEach((track) => track.stop());
				return null;
			}
			stream = next;
			state = "live";
			next.getAudioTracks().forEach((track) => track.addEventListener("ended", stop));
			return next;
		} catch (cause) {
			if (id === generation) {
				error = cause instanceof Error ? cause : new Error(String(cause));
				state =
					error.name === "NotAllowedError" || error.name === "SecurityError" ? "denied" : "error";
			}
			return null;
		}
	}

	function start() {
		if (!supported || destroyed) return Promise.resolve(null);
		if (stream) return Promise.resolve(stream);
		const id = generation;
		return (pending ??= request(id).finally(() => {
			if (id === generation) pending = null;
		}));
	}

	$effect(() => {
		if (options.autoStart) void untrack(start);
	});
	$effect(() => () => {
		destroyed = true;
		stop();
	});

	return {
		get stream() {
			return stream;
		},
		get state() {
			return state;
		},
		get error() {
			return error;
		},
		supported,
		start,
		stop,
	};
}
