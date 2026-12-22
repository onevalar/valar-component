<script lang="ts">
	import Gooey from "./gooey.svelte";
	import Metal from "./metal.svelte";
	import Voices from "./voices.svelte";
	import { fixture, transferRows, transferTime, type Settings } from "./fixtures.js";
	import { BorderBeam } from "../../../registry/ui/border-beam/index.js";
	import { DistortionWave } from "../../../registry/ui/distortion-waves/index.js";
	import { ThinkingOrb } from "../../../registry/ui/thinking-orbs/index.js";
	import "./stage.css";

	let {
		settings,
		log,
		onValue,
	}: { settings: Settings; log?: (event: unknown) => void; onValue?: (value: number) => void } =
		$props();
	let on = $state(false);
	let playing = $state(false);
	let time = $state(transferTime());
	let source = $state<HTMLButtonElement>();
	const f = $derived(fixture(settings, on));
	function toggle() {
		on = !on;
	}
</script>

{#snippet receipt(sent: boolean)}
	<div class="fx-receipt">
		<span class="fx-badge" class:sent aria-hidden="true">{sent ? "✓" : ""}</span>
		<span>{sent ? "Sent" : "Sending"} to <strong>Maya Chen</strong></span>
		<span class="fx-amount">$1,250.00</span>
		<div class="fx-rows">
			{#each transferRows(sent, time) as [label, detail] (label)}
				<div>{label}<strong>{detail}</strong></div>
			{/each}
		</div>
	</div>
{/snippet}

<div class="fx-stage" data-theme={settings.theme} data-scene={settings.name}>
	{#if settings.name === "border-beam"}
		<div class="fx-examples">
			<BorderBeam
				{...f.beam}
				onActivate={() => log?.("active")}
				onDeactivate={() => log?.("inactive")}
			>
				<button class="fx-prompt" aria-pressed={f.beam.active} onclick={toggle}>
					<span>Prompt</span>Generate a video of Porsche car racing in 1980
					<span class="fx-actions"><span>＋</span><span>Generate</span></span>
				</button>
			</BorderBeam>
			<div class="fx-tools">
				<BorderBeam {...f.beam} size="sm"><div class="fx-stop" aria-hidden="true"></div></BorderBeam
				>
				<BorderBeam {...f.beam} size="line" borderRadius={20} duration={3.1}
					><div class="fx-search">Search</div></BorderBeam
				>
			</div>
			<BorderBeam {...f.beam}
				><div class="fx-skeleton" aria-hidden="true">
					<span></span><span></span><span></span>
				</div></BorderBeam
			>
		</div>
	{:else if settings.name === "thinking-orbs"}
		<div class="fx-gallery fx-orbs" class:still={settings.reduced || !settings.value}>
			{#each f.orbs as [state, label, size] (state)}
				<div class:large={size === 64}>
					<span
						><ThinkingOrb
							{...f.orb}
							{state}
							{size}
							style={size === 64 ? "width:56px;height:56px" : undefined}
						/><span>{label}</span></span
					>
				</div>
			{/each}
		</div>
	{:else if settings.name === "liquid-gooey"}
		<Gooey {settings} {onValue} />
	{:else if settings.name === "voice-glow" || settings.name === "voice-ring"}
		<Voices {settings} />
	{:else if settings.name === "metal-fx"}
		<Metal {settings} />
	{:else if settings.name === "img-fx"}
		{#await import("../../../registry/ui/img-fx/index.js")}
			<span role="status">载入图片动效…</span>
		{:then { ImageGeneration }}
			<div class="fx-gallery fx-photos">
				{#each f.presets as preset (preset)}
					<div>
						<ImageGeneration {...f.image} {preset} onCycle={log}
							><div class="fx-photo"></div></ImageGeneration
						>
					</div>
				{/each}
			</div>
		{:catch}
			<span role="alert">图片动效加载失败，请刷新重试。</span>
		{/await}
	{:else}
		<DistortionWave
			{...f.wave}
			{source}
			class="fx-transfer"
			onFinish={(sent) => {
				playing = false;
				log?.(sent);
			}}
		>
			{@render receipt(false)}
			{#snippet revealedContent()}{@render receipt(true)}{/snippet}
			{#snippet overlay()}
				<div class="fx-action">
					<BorderBeam
						size="pulse-outside"
						active={playing && !settings.reduced && !settings.value}
						theme={settings.theme}
						borderRadius={24}
					>
						<BorderBeam
							active={playing && !settings.reduced && !settings.value}
							theme={settings.theme === "dark" ? "light" : "dark"}
							duration={1.6}
							borderRadius={24}
						>
							<button
								class="fx-switch"
								bind:this={source}
								disabled={!!settings.value}
								onclick={() => {
									if (!on) time = transferTime();
									playing = true;
									toggle();
								}}>{(settings.value ? settings.value >= 50 : on) ? "Done" : "Confirm"}</button
							>
						</BorderBeam>
					</BorderBeam>
				</div>
			{/snippet}
		</DistortionWave>
	{/if}
</div>
