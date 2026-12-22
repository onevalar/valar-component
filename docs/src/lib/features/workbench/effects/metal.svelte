<script lang="ts">
	import { metalSettings, syncMetalPreset } from "./metal.js";
	import {
		MetalBadge,
		MetalFx,
		useMetalBend,
		getSharedPreset,
		setSharedPreset,
	} from "../../../registry/ui/metal-fx/index.js";
	import type { Settings } from "./fixtures.js";
	import "./metal.css";

	let { settings }: { settings: Settings } = $props();
	let ring = $state<HTMLDivElement | null>(null);
	let auto = $state<HTMLDivElement>();
	const config = $derived(metalSettings(settings));
	useMetalBend(() => (config.reduced ? null : ring));
	$effect(() => syncMetalPreset(config, getSharedPreset, setSharedPreset));
</script>

{#snippet chevron()}
	<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M5 7l3 3 3-3" /></svg>
{/snippet}

<div class="fx-metal-demo" data-theme={config.theme}>
	<div class="mx-row">
		<div class="mx-chat">
			<textarea
				rows={1}
				spellcheck={false}
				placeholder="Build anything..."
				aria-label="Build anything..."></textarea>
			<div class="mx-bottom">
				<div class="mx-plus">
					<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
				</div>
				<div class="mx-spacer"></div>
				<div class="mx-chip"><span>Agent</span>{@render chevron()}</div>
				<div class="mx-chip" bind:this={auto}><span>Auto</span>{@render chevron()}</div>
				<MetalFx
					bind:ref={ring}
					variant="circle"
					theme={config.theme}
					preset={config.preset}
					paused={config.reduced}
					strength={config.strength * 0.9}
					reflectionTargets={config.reduced ? undefined : [auto]}
					innerShadow
				>
					<button type="button" aria-label="Send"
						><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" /></svg
						></button
					>
				</MetalFx>
			</div>
		</div>
	</div>
	<div class="mx-row mx-live">
		<span>Live mode</span>
		{#if config.reduced}
			<div class="mx-static">New</div>
		{:else}
			<MetalBadge theme={config.theme} strength={config.strength}>New</MetalBadge>
		{/if}
	</div>
</div>
