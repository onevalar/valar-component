<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";

	const defaultCopy = {
		rightClick: "Right click ({side})",
		longPress: "Long press ({side})",
		back: "Back",
		forward: "Forward",
		reload: "Reload",
		top: "Top",
		bottom: "Bottom",
		left: "Left",
		right: "Right",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const sides = ["top", "right", "bottom", "left"] as const;

	const sideNames = $derived({
		top: copy.top,
		bottom: copy.bottom,
		left: copy.left,
		right: copy.right,
	});
</script>

<div class="grid w-full max-w-sm grid-cols-2 gap-4">
	{#each sides as side (side)}
		<ContextMenu.Root>
			<ContextMenu.Trigger
				class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm"
			>
				<span class="hidden pointer-fine:inline-block">{copy.rightClick.replace("{side}", () => sideNames[side])}</span>
				<span class="hidden pointer-coarse:inline-block">{copy.longPress.replace("{side}", () => sideNames[side])}</span>
			</ContextMenu.Trigger>
			<ContextMenu.Content {side}>
				<ContextMenu.Group>
					<ContextMenu.Item>{copy.back}</ContextMenu.Item>
					<ContextMenu.Item>{copy.forward}</ContextMenu.Item>
					<ContextMenu.Item>{copy.reload}</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.Content>
		</ContextMenu.Root>
	{/each}
</div>
