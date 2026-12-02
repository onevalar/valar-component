<script lang="ts">
	import BoldIcon from "@lucide/svelte/icons/bold";
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let {
		toggleItalic = "Toggle italic",
		italic = "Italic",
		toggleBold = "Toggle bold",
		bold = "Bold",
	} = $props();
</script>

<div class="flex flex-wrap items-center gap-2">
	<Toggle variant="outline" aria-label={toggleItalic}>
		<ItalicIcon />
		{italic}
	</Toggle>
	<Toggle variant="outline" aria-label={toggleBold}>
		<BoldIcon />
		{bold}
	</Toggle>
</div>
