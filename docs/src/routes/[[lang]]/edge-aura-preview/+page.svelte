<script lang="ts">
	import { onMount } from "svelte";
	import AuraPreview from "$lib/features/workbench/studio/aura-preview.svelte";
	import { wb } from "$lib/features/workbench/copy.js";
	import { auraPreviewSchema } from "$lib/features/workbench/edge-aura-tuning.js";
	import { previewReceiver } from "$lib/features/workbench/frame-receiver.js";
	import { UserConfig, UserConfigContext, parseUserConfigValue } from "$lib/user-config.svelte.js";
	import type { z } from "zod";
	UserConfigContext.set(new UserConfig(parseUserConfigValue({})));
	let applied = $state.raw<z.infer<typeof auraPreviewSchema>>();
	onMount(
		previewReceiver("valar-edge-aura-preview", auraPreviewSchema, (next) => (applied = next))
	);
</script>

<svelte:head>
	<title>{wb("流光视口预览", "Edge Aura viewport")} · Valar</title>
	<meta name="robots" content="noindex" />
</svelte:head>
{#if applied}
	<main class="grid min-h-dvh place-items-center bg-card text-card-foreground">
		<AuraPreview
			viewport
			state={{
				...applied,
				tokens: Object.entries(applied.tokens).map(([name, value]) => ({
					name,
					value: value ?? "",
				})),
				requestClose: () => {},
			}}
		/>
	</main>
{/if}
