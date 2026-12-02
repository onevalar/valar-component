<script lang="ts">
	import BoldIcon from "@lucide/svelte/icons/bold";
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import UnderlineIcon from "@lucide/svelte/icons/underline";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";

	let {
		toggleBold = "Toggle bold",
		toggleItalic = "Toggle italic",
		toggleStrikethrough = "Toggle strikethrough",
	} = $props();
</script>

<ToggleGroup.Root variant="outline" type="multiple">
	<ToggleGroup.Item value="bold" aria-label={toggleBold}>
		<BoldIcon />
	</ToggleGroup.Item>
	<ToggleGroup.Item value="italic" aria-label={toggleItalic}>
		<ItalicIcon />
	</ToggleGroup.Item>
	<ToggleGroup.Item value="strikethrough" aria-label={toggleStrikethrough}>
		<UnderlineIcon />
	</ToggleGroup.Item>
</ToggleGroup.Root>
