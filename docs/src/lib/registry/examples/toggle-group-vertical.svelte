<script lang="ts">
	import BoldIcon from "@lucide/svelte/icons/bold";
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import UnderlineIcon from "@lucide/svelte/icons/underline";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";

	let {
		toggleBold = "Toggle bold",
		toggleItalic = "Toggle italic",
		toggleUnderline = "Toggle underline",
	} = $props();
</script>

<ToggleGroup.Root type="multiple" orientation="vertical" spacing={1} value={["bold", "italic"]}>
	<ToggleGroup.Item value="bold" aria-label={toggleBold}>
		<BoldIcon />
	</ToggleGroup.Item>
	<ToggleGroup.Item value="italic" aria-label={toggleItalic}>
		<ItalicIcon />
	</ToggleGroup.Item>
	<ToggleGroup.Item value="underline" aria-label={toggleUnderline}>
		<UnderlineIcon />
	</ToggleGroup.Item>
</ToggleGroup.Root>
