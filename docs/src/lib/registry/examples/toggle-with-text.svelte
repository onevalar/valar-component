<script lang="ts">
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let { toggleItalic = "Toggle italic", italic = "Italic" } = $props();
</script>

<Toggle aria-label={toggleItalic}>
	<ItalicIcon />
	{italic}
</Toggle>
