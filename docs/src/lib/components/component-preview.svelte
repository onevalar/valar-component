<script lang="ts">
	import SidebarTuner from "$lib/features/workbench/sidebar-tuner.svelte";
	import { isInlineTunerSuppressed } from "$lib/features/workbench/tuner-host.svelte.js";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import ComponentPreviewTabs from "./component-preview-tabs.svelte";
	import type { PresetConfig } from "@valar/svelte-cli/preset";
	import type { Component } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		name,
		type = "example",
		class: className,
		align = "center",
		hideCode = false,
		previewClassName,
		previewStyle,
		tunable = true,
		...restProps
	}: HTMLAttributes<HTMLElement> & {
		name: string;
		align?: "center" | "start" | "end";
		description?: string;
		hideCode?: boolean;
		tunable?: boolean;
		previewClassName?: string;
		previewStyle?: PresetConfig["style"];
		type?: "block" | "component" | "example";
		component?: Component;
	} = $props();
	const effectiveTunable = $derived(tunable && !isInlineTunerSuppressed());
</script>

{#if type === "block" && name === "demo-sidebar-icon" && effectiveTunable}
	<div class="my-4 w-full overflow-hidden rounded-2xl border" data-preview-name={name} data-llm-ignore>
		<SidebarTuner />
	</div>
{:else if type === "block"}
	<div
		class="relative aspect-[4/2.5] w-full overflow-hidden rounded-md border md:-mx-4"
		data-preview-name={name}
		data-llm-ignore
	>
		<iframe src={localizeHref(`/view/${name}`, getLocale())} loading="lazy" class="absolute inset-0 size-full bg-background md:w-[1600px]" title={name}></iframe>
	</div>
{:else if type === "component" || type === "example"}
	<ComponentPreviewTabs
		{name}
		class={className}
		{align}
		{hideCode}
		{previewClassName}
		{previewStyle}
		{tunable}
		{...restProps}
	/>
{/if}
