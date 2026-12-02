<script lang="ts">
	import { t } from "$lib/i18n/index.js";
	import { Skeleton } from "$lib/registry/ui/skeleton/index.js";
	import ComponentPreview from "./component-preview.svelte";
	import ComponentPreviewTabs from "./component-preview-tabs.svelte";
	import type { Component } from "svelte";

	/**
	 * One state of a component as the docs show it: the live example, the "tune" editor where the
	 * component has one, and the code on demand.
	 */
	let { name }: { name: string } = $props();

	const modules = import.meta.glob<{ default: Component }>([
		"/src/lib/registry/examples/*.svelte",
		"/src/lib/registry/blocks/chart-bar-interactive.svelte",
	]);
	const loader = $derived(
		modules[`/src/lib/registry/examples/${name}.svelte`] ??
			modules[`/src/lib/registry/blocks/${name}.svelte`]
	);
</script>

{#if name === "demo-sidebar-icon"}
	<ComponentPreview type="block" {name} />
{:else if loader}
	{#await loader()}
		<Skeleton class="h-48 rounded-xl" />
	{:then module}
		<ComponentPreviewTabs {name} component={module.default} hideCode bare />
	{/await}
{:else}
	<p class="text-sm text-muted-foreground">{t("docs.noPreview")}</p>
{/if}
