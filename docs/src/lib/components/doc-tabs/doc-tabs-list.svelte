<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		variant = "line",
		...restProps
	}: ComponentProps<typeof Tabs.List> = $props();
</script>

<Tabs.List
	{variant}
	class={cn(
		"w-full justify-start gap-6 rounded-none border-b-[0.5px] border-border p-0 group-data-horizontal/tabs:h-9 group-data-horizontal/tabs:py-0",
		className
	)}
	data-llm-ignore
	{...restProps}
/>
