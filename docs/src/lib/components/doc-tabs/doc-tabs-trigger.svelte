<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof Tabs.Trigger> = $props();
</script>

<Tabs.Trigger
	class={cn(
		"flex-none rounded-none border-0 px-0.5 text-sm font-medium after:bottom-0 after:h-0.5",
		className
	)}
	{...restProps}
/>
