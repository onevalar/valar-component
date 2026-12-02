<script lang="ts">
	import BlockViewerIframe from "./block-viewer-iframe.svelte";
	import { BlockViewerContext } from "./block-viewer.svelte";
	import type { Snippet } from "svelte";

	const ctx = BlockViewerContext.get();
	let { children }: { children?: Snippet } = $props();
</script>

<div class="flex flex-col gap-2 lg:hidden">
	<div class="flex items-center gap-2 px-2">
		<div class="line-clamp-1 text-sm font-medium">
			{ctx.item.description}
		</div>
		<div class="ms-auto shrink-0 font-mono text-xs text-muted-foreground">
			{ctx.item.name}
		</div>
	</div>
	{#if ctx.item.meta?.mobile === "component"}
		{@render children?.()}
	{:else}
		<div class="overflow-hidden rounded-xl border">
			<BlockViewerIframe class="aspect-[4/3] h-auto" />
		</div>
	{/if}
</div>
