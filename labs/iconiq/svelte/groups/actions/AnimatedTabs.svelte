<script lang="ts">
	import { tick } from "svelte";
	import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/svelte-ui/tabs";
	import type { TabItem } from "../../../groups/actions/data";
	import ActionIcon from "./ActionIcon.svelte";

	let {
		items,
		value,
		onValueChange,
		variant = "pill",
		orientation = "horizontal",
		disabled = false,
	}: {
		items: TabItem[];
		value: string;
		onValueChange: (val: string) => void;
		variant?: "pill" | "underline";
		orientation?: "horizontal" | "vertical";
		disabled?: boolean;
	} = $props();

	let rootEl = $state<HTMLDivElement | null>(null);
	let rect = $state<{ left: number; top: number; width: number; height: number } | null>(null);

	function measure() {
		const list = rootEl?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
		const active = list?.querySelector<HTMLElement>('[data-slot="tabs-trigger"][aria-selected="true"]');
		if (!list || !active) {
			rect = null;
			return;
		}
		rect = {
			left: active.offsetLeft,
			top: active.offsetTop,
			width: active.offsetWidth,
			height: active.offsetHeight,
		};
	}

	$effect(() => {
		void value;
		void variant;
		void orientation;
		const root = rootEl;
		if (!root) return;
		let ro: ResizeObserver | null = null;
		let cancelled = false;
		void tick().then(() => {
			if (cancelled) return;
			measure();
			const list = root.querySelector<HTMLElement>('[data-slot="tabs-list"]');
			if (list) {
				ro = new ResizeObserver(measure);
				ro.observe(list);
			}
		});
		return () => {
			cancelled = true;
			ro?.disconnect();
		};
	});

	const listVariant = $derived(variant === "underline" ? "line" : "default");

	const indicatorStyle = $derived.by(() => {
		if (!rect) return "";
		if (variant === "pill") {
			return `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
		}
		if (orientation === "vertical") {
			return `right:0;top:${rect.top}px;width:2px;height:${rect.height}px`;
		}
		return `left:${rect.left}px;bottom:0;width:${rect.width}px;height:2px`;
	});
</script>

<div bind:this={rootEl} style="width: 100%">
	<Tabs {value} {orientation} {disabled} loop {onValueChange} class="act-tabs">
		<TabsList variant={listVariant} class="act-tabs-list">
			{#if indicatorStyle}
				<span
					aria-hidden="true"
					class="act-tabs-indicator"
					data-variant={variant}
					style={indicatorStyle}
				></span>
			{/if}
			{#each items as tab (tab.value)}
				<TabsTrigger
					value={tab.value}
					disabled={disabled || Boolean(tab.disabled)}
					class="act-tabs-trigger"
				>
					<ActionIcon name={tab.icon} />
					<span>{tab.label}</span>
					{#if tab.badge}
						<span class="act-tabs-badge">{tab.badge}</span>
					{/if}
				</TabsTrigger>
			{/each}
		</TabsList>
		{#each items as tab (tab.value)}
			<TabsContent value={tab.value}>
				{#key value === tab.value ? `${tab.value}-active` : tab.value}
					<div class="act-tabs-panel">
						<p class="act-tabs-panel-title">{tab.title}</p>
						<p class="act-tabs-panel-body">{tab.body}</p>
					</div>
				{/key}
			</TabsContent>
		{/each}
	</Tabs>
</div>
