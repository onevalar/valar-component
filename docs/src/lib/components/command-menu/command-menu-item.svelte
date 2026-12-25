<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		children,
		ref = $bindable(null),
		class: className,
		...restProps
	}: ComponentProps<typeof Command.Item> = $props();
</script>

<Command.Item
	bind:ref
	class={cn("h-9 !px-3 font-normal", className)}
	{...restProps}
>
	{@render children?.()}
</Command.Item>
