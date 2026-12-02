<script lang="ts">
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let { toggleItalic = "Toggle italic" } = $props();
</script>

<Toggle size="lg" aria-label={toggleItalic}>
	<ItalicIcon class="size-4" />
</Toggle>
