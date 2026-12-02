<script lang="ts">
	import Metadata from "$lib/components/metadata.svelte";
	import { blockDescription } from "$lib/i18n/block-descriptions.js";
	import { getLocale } from "$lib/i18n/index.js";
	import { cn } from "$lib/utils.js";
	import type { PageProps } from "./$types.js";

	let { data }: PageProps = $props();
	const description = $derived(blockDescription(data.meta.name, getLocale(), data.meta.description) ?? data.meta.name);
</script>

<Metadata
	title={data.meta.name}
	{description}
	ogImage={{
		url: `/og?title=${encodeURIComponent(data.meta.name)}&description=${encodeURIComponent(description)}`,
	}}
	ogType="article"
/>

<div class={cn("bg-background", data.meta?.className)}>
	<data.component chinese={getLocale() === "zh"} />
</div>
