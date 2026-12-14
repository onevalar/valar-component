<script lang="ts">
	import { Toggle } from "@valar/svelte-ui/toggle";
	import {
		firstEnabledIndex,
		isRtl,
		lastEnabledIndex,
		nextEnabledIndex,
		type IconBarEntry,
	} from "../../../groups/actions/data";
	import ActionIcon from "./ActionIcon.svelte";

	let {
		items,
		value,
		onValueChange,
		disabled = false,
	}: {
		items: IconBarEntry[];
		value: string | null;
		onValueChange: (val: string | null) => void;
		disabled?: boolean;
	} = $props();

	let rootEl = $state<HTMLDivElement | null>(null);
	let preview = $state<Record<string, boolean>>({});
	let widths = $state<Record<string, number>>({});
	const measureMap: Record<string, HTMLSpanElement | null> = {};

	function trackMeasure(node: HTMLSpanElement, key: string) {
		measureMap[key] = node;
		const update = () => {
			widths = { ...widths, [key]: Math.ceil(node.getBoundingClientRect().width) };
		};
		update();
		const ro = new ResizeObserver(update);
		ro.observe(node);
		return {
			destroy() {
				ro.disconnect();
				delete measureMap[key];
			},
		};
	}

	function isItemDisabled(item: IconBarEntry) {
		return disabled || Boolean(item.disabled);
	}

	function isExpanded(item: IconBarEntry) {
		return !isItemDisabled(item) && (value === item.value || Boolean(preview[item.value]));
	}

	function handleKeyDown(e: KeyboardEvent, idx: number) {
		const rtl = isRtl(rootEl);
		const normalized = items.map((it) => ({ disabled: isItemDisabled(it) }));
		let nextIdx = -1;
		if (e.key === "ArrowRight") nextIdx = nextEnabledIndex(normalized, idx, rtl ? -1 : 1);
		else if (e.key === "ArrowLeft") nextIdx = nextEnabledIndex(normalized, idx, rtl ? 1 : -1);
		else if (e.key === "Home") nextIdx = firstEnabledIndex(normalized);
		else if (e.key === "End") nextIdx = lastEnabledIndex(normalized);
		else return;
		e.preventDefault();
		if (nextIdx >= 0) {
			rootEl?.querySelectorAll<HTMLButtonElement>('[data-slot="toggle"]')[nextIdx]?.focus();
		}
	}
</script>

<div bind:this={rootEl} role="toolbar" aria-label="快捷图标栏" aria-orientation="horizontal" class="act-iconbar">
	{#each items as item, idx (item.value)}
		{@const itemDisabled = isItemDisabled(item)}
		{@const selected = value === item.value}
		{@const expanded = isExpanded(item)}
		<Toggle
			variant="outline"
			size="default"
			class="act-iconbar-item"
			aria-label={item.label}
			pressed={selected}
			aria-expanded={expanded}
			disabled={itemDisabled}
			onPressedChange={() => {
				if (!itemDisabled) onValueChange(selected ? null : item.value);
			}}
			onkeydown={(e) => handleKeyDown(e, idx)}
			onmouseenter={() => {
				if (!itemDisabled) preview = { ...preview, [item.value]: true };
			}}
			onmouseleave={() => {
				preview = { ...preview, [item.value]: false };
			}}
			onfocus={(e) => {
				if (!itemDisabled && e.currentTarget.matches(":focus-visible")) {
					preview = { ...preview, [item.value]: true };
				}
			}}
			onblur={() => {
				preview = { ...preview, [item.value]: false };
			}}
		>
			<span class="act-iconbar-cell"><ActionIcon name={item.icon} /></span>
			<span class="act-iconbar-label-clip" style={`width:${expanded ? widths[item.value] || 0 : 0}px`}>
				<span class="act-iconbar-label">{item.label}</span>
			</span>
			<span use:trackMeasure={item.value} class="act-iconbar-measure" aria-hidden="true">
				{item.label}
			</span>
		</Toggle>
	{/each}
</div>
