import { getContext, setContext } from "svelte";
import type { TunerVersion } from "./tuner.js";

const TUNER_HOST_KEY = Symbol("valar-component-tuner-host");
const SUPPRESS_INLINE_TUNER_KEY = Symbol("valar-suppress-inline-tuner");

export interface HostedTunerController {
	readonly id: string;
	readonly title: string;
	readonly mounted: boolean;
	readonly loading: boolean;
	readonly editing: boolean;
	readonly selected: string;
	readonly versions: TunerVersion[];
	readonly active: TunerVersion | undefined;
	readonly message: string;
	begin: () => void;
	selectVersion: (value: string) => void;
	download: () => void;
	setOpenButton: (element: HTMLElement | null) => void;
}

export interface TunerHost {
	readonly active: HostedTunerController | null;
	register: (controller: HostedTunerController) => () => void;
}

export function createTunerHost(): TunerHost {
	let active = $state<HostedTunerController | null>(null);
	return {
		get active() {
			return active;
		},
		register(controller) {
			active = controller;
			return () => {
				if (active?.id === controller.id) {
					active = null;
				}
			};
		},
	};
}

export function provideTunerHost(host: () => TunerHost | null) {
	setContext<() => TunerHost | null>(TUNER_HOST_KEY, host);
}

export function getTunerHost(): TunerHost | null {
	return getContext<(() => TunerHost | null) | undefined>(TUNER_HOST_KEY)?.() ?? null;
}

export function provideSuppressInlineTuner(suppress: () => boolean) {
	setContext<() => boolean>(SUPPRESS_INLINE_TUNER_KEY, suppress);
}

export function isInlineTunerSuppressed(): boolean {
	return getContext<(() => boolean) | undefined>(SUPPRESS_INLINE_TUNER_KEY)?.() ?? false;
}
