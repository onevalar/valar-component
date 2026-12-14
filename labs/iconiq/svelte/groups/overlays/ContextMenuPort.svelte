<script lang="ts">
	import * as ContextMenu from "@valar/svelte-ui/context-menu";
	import type { Snippet } from "svelte";
	import type { ContextItemData } from "../../../groups/overlays/data";

	let {
		items,
		onSelect,
		children,
	}: {
		items: ContextItemData[];
		onSelect?: (id: string) => void;
		children?: Snippet;
	} = $props();
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger
		class="iq-ov-zone"
		tabindex={0}
		aria-label="右键触发区"
		disabled={!items.length}
	>
		{@render children?.()}
	</ContextMenu.Trigger>
	{#if items.length}
		<ContextMenu.Content>
			{#each items as item, i (item.id)}
				<ContextMenu.Item
					disabled={item.disabled}
					variant={item.destructive ? "destructive" : "default"}
					onSelect={() => onSelect?.(item.id)}
				>
					{item.label}
					{#if item.shortcut}
						<ContextMenu.Shortcut>{item.shortcut}</ContextMenu.Shortcut>
					{/if}
				</ContextMenu.Item>
				{#if item.separatorAfter && i < items.length - 1}
					<ContextMenu.Separator />
				{/if}
			{/each}
		</ContextMenu.Content>
	{/if}
</ContextMenu.Root>
