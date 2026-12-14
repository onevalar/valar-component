<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { isReducedMotion } from "../../../groups/actions/data";
	import ActionIcon from "./ActionIcon.svelte";

	type Phase = "idle" | "loading" | "success" | "shrinking";

	let {
		idleLabel,
		loadingLabel,
		successLabel,
		disabled = false,
		successHold = 900,
		onAction,
	}: {
		idleLabel: string;
		loadingLabel: string;
		successLabel: string;
		disabled?: boolean;
		successHold?: number;
		onAction: () => void | Promise<void>;
	} = $props();

	let phase = $state<Phase>("idle");
	let widths = $state({ idle: 88, loading: 100, success: 100 });
	let measureEl = $state<HTMLDivElement | null>(null);
	let timerId: number | null = null;
	let shrinkId: number | null = null;
	let gen = 0;
	let alive = true;

	$effect(() => {
		alive = true;
		return () => {
			alive = false;
			if (timerId !== null) window.clearTimeout(timerId);
			if (shrinkId !== null) window.clearTimeout(shrinkId);
		};
	});

	$effect(() => {
		const root = measureEl;
		void idleLabel;
		void loadingLabel;
		void successLabel;
		if (!root) return;
		const measure = () => {
			const read = (sel: string) => {
				const el = root.querySelector<HTMLElement>(sel);
				return Math.max(44, Math.ceil((el?.offsetWidth ?? 60) + 28));
			};
			widths = {
				idle: read('[data-w="idle"]'),
				loading: read('[data-w="loading"]'),
				success: read('[data-w="success"]'),
			};
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(root);
		return () => ro.disconnect();
	});

	function beginShrink() {
		if (!alive) return;
		if (isReducedMotion()) {
			phase = "idle";
			return;
		}
		phase = "shrinking";
		shrinkId = window.setTimeout(() => {
			shrinkId = null;
			if (alive) phase = "idle";
		}, 280);
	}

	async function trigger() {
		if (disabled || phase !== "idle") return;
		const currentGen = ++gen;
		phase = "loading";
		try {
			await onAction();
			if (!alive || gen !== currentGen) return;
			phase = "success";
			timerId = window.setTimeout(() => {
				timerId = null;
				if (!alive || gen !== currentGen) return;
				beginShrink();
			}, Math.max(0, successHold));
		} catch {
			if (!alive || gen !== currentGen) return;
			beginShrink();
		}
	}

	const targetWidth = $derived(
		phase === "loading" ? widths.loading : phase === "success" ? widths.success : widths.idle,
	);
	const isBusy = $derived(phase !== "idle");
</script>

<div class="act-flux-wrap">
	<div bind:this={measureEl} class="act-flux-measure" aria-hidden="true">
		<span data-w="idle">{idleLabel}</span>
		<span data-w="loading"><ActionIcon name="loader" />{loadingLabel}</span>
		<span data-w="success"><ActionIcon name="check" />{successLabel}</span>
	</div>
	<Button
		variant="default"
		size="default"
		class="act-flux-btn"
		style={`width:${targetWidth}px`}
		{disabled}
		data-phase={phase}
		data-busy={isBusy ? "true" : "false"}
		aria-busy={phase === "loading" || undefined}
		aria-disabled={disabled || isBusy || undefined}
		aria-live="polite"
		onclick={() => void trigger()}
	>
		<span class="act-flux-content">
			<span class="act-flux-layer" data-visible={phase === "idle" || phase === "shrinking" ? "true" : "false"}>
				{idleLabel}
			</span>
			<span class="act-flux-layer" data-visible={phase === "loading" ? "true" : "false"}>
				<ActionIcon name="loader" class={phase === "loading" ? "act-spin" : ""} />
				{loadingLabel}
			</span>
			<span class="act-flux-layer" data-visible={phase === "success" ? "true" : "false"}>
				<ActionIcon name="check" />
				{successLabel}
			</span>
		</span>
	</Button>
</div>
