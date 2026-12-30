<script lang="ts">
	import Choice from "./choice.svelte";
	import { wb } from "../copy.js";
	import type { TunerVersion } from "../tuner.js";

	let {
		title,
		versions,
		value,
		onselect,
		comparison = false,
		disabled = false,
		container,
	}: {
		title: string;
		versions: readonly TunerVersion[];
		value: string;
		onselect: (selection: string) => void;
		comparison?: boolean;
		disabled?: boolean;
		container?: HTMLElement | null;
	} = $props();

	// Persisted version IDs are UUIDs. Keep the Select sentinel out of storage.
	const base = "library";
	const options = $derived([
		{
			value: base,
			label: comparison
				? wb("当前组件库样式", "Current library style")
				: wb("默认样式", "Default style"),
		},
		...versions.map(({ id, name }) => ({ value: id, label: name })),
	]);
</script>

<Choice
	{container}
	{disabled}
	class={comparison ? "mx-auto max-w-full min-w-0" : "max-w-full min-w-0"}
	label={title +
		(comparison ? wb(" 对比版本", " comparison version") : wb(" 使用版本", " active version"))}
	items={options}
	value={value || base}
	onselect={(next) => onselect(next === base ? "" : next)}
/>
