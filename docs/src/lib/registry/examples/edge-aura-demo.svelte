<script lang="ts">
	import {
		EdgeAura,
		EDGE_AURA_PALETTES,
		type EdgeAuraPaletteName,
		type EdgeAuraState,
	} from "$lib/registry/ui/edge-aura/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		title: "Edge Aura",
		description:
			"Organic Canvas 2D edge glow with Valar restrained palette and container/viewport modes.",
		stateLabel: "State",
		stateIdle: "idle",
		stateTyping: "typing",
		savePulse: "Save pulse",
		kindle: "Kindle",
		pause: "Pause",
		resume: "Resume",
	};

	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let palette = $state<EdgeAuraPaletteName>("valar");
	let auraState = $state<EdgeAuraState>("idle");
	let savedAt = $state(0);
	let active = $state(true);
	let auraRef = $state<{ kindle: (x: number, y: number) => void } | null>(null);

	const paletteKeys = Object.keys(EDGE_AURA_PALETTES) as EdgeAuraPaletteName[];
</script>

<div
	class="relative flex min-h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-5 text-card-foreground"
>
	<EdgeAura
		bind:this={auraRef}
		mode="container"
		state={auraState}
		{palette}
		{active}
		{savedAt}
	/>

	<div class="relative z-10 flex flex-col gap-1">
		<span class="text-sm font-semibold">{copy.title} · {palette}</span>
		<span class="text-xs text-muted-foreground">
			{copy.description}
		</span>
	</div>

	<div class="relative z-10 flex flex-wrap items-center gap-2">
		{#each paletteKeys as name (name)}
			<Button
				size="xs"
				variant={palette === name ? "default" : "outline"}
				onclick={() => (palette = name)}
			>
				{name}
			</Button>
		{/each}
	</div>

	<div class="relative z-10 flex flex-wrap items-center gap-2">
		<Button
			size="xs"
			variant="secondary"
			onclick={() => (auraState = auraState === "idle" ? "typing" : "idle")}
		>
			{copy.stateLabel}: {auraState === "idle" ? copy.stateIdle : copy.stateTyping}
		</Button>
		<Button size="xs" variant="outline" onclick={() => (savedAt = Date.now())}>
			{copy.savePulse}
		</Button>
		<Button
			size="xs"
			variant="outline"
			onclick={(e) => auraRef?.kindle(e.clientX, e.clientY)}
		>
			{copy.kindle}
		</Button>
		<Button size="xs" variant="ghost" onclick={() => (active = !active)}>
			{active ? copy.pause : copy.resume}
		</Button>
	</div>
</div>
