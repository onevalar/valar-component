import { getContext, setContext, untrack } from "svelte";
import type { TunerVersion } from "./tuner.js";

const TUNER_HOST_KEY = Symbol("valar-component-tuner-host");
const SUPPRESS_INLINE_TUNER_KEY = Symbol("valar-suppress-inline-tuner");

export interface HostedTunerController {
	readonly id: string;
	/** Component slug the tuner belongs to, such as `button` or `button-group`. */
	readonly component: string;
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

/**
 * One page hosts one header tuner. A page can embed demos of other components
 * (for example the Button page shows a Button Group), so the tuner whose
 * component matches the page slug wins; otherwise the first one registered stays.
 */
export function createTunerHost(pageSlug: () => string = () => ""): TunerHost {
	let controllers = $state<HostedTunerController[]>([]);
	const active = $derived(
		controllers.find((controller) => controller.component === pageSlug()) ?? controllers[0] ?? null
	);
	return {
		get active() {
			return active;
		},
		register(controller) {
			untrack(() => {
				controllers = [...controllers.filter((item) => item.id !== controller.id), controller];
			});
			return () => {
				untrack(() => {
					controllers = controllers.filter((item) => item.id !== controller.id);
				});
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
