<script lang="ts">
	import { page } from "$app/state";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Button from "$lib/registry/ui/button/button.svelte";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import type { Component } from "svelte";

	let { data } = $props();
	const returnUrl = $derived.by(() => {
		const query = new URLSearchParams(page.url.search);
		query.delete("fromPreview");
		return (
			localizeHref(`/create/${data.example.name}`, getLocale()) + (query.size ? `?${query}` : "")
		);
	});

	const createExampleComponents = import.meta.glob("/src/lib/registry/examples/create/*/*.svelte");
	const exampleComponentPath = $derived(
		`/src/lib/registry/examples/create/${data.example.name}/${data.example.name}.svelte`
	);
	const loadExampleComponent = $derived(createExampleComponents[exampleComponentPath]);
	const ComponentPromise = $derived(
		loadExampleComponent
			? (loadExampleComponent() as Promise<{ default: Component }>)
			: Promise.reject(new Error(`Missing preview component: ${exampleComponentPath}`))
	);
</script>

{#if page.url.searchParams.get("fromPreview") === "true"}
	<Button
		class="absolute top-2 right-2 isolate z-10"
		href={returnUrl}
		aria-label={previewCopy("Return to theme editor", "返回主题编辑器")}
		variant="ghost"
		size="icon-sm"
	>
		<IconPlaceholder
			lucide="MinimizeIcon"
			tabler="IconMinimize"
			hugeicons="ArrowShrinkIcon"
			phosphor="CornersInIcon"
			remixicon="RiExpandDiagonalLine"
		/>
	</Button>
{/if}
{#await ComponentPromise then { default: Component }}
	<Component />
{/await}
