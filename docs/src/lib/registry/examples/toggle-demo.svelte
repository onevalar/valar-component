<script lang="ts">
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let { toggleBookmark = "Toggle bookmark", bookmark = "Bookmark" } = $props();
</script>

<Toggle aria-label={toggleBookmark} size="sm" variant="outline">
	<BookmarkIcon class="group-aria-pressed/toggle:fill-foreground" />
	{bookmark}
</Toggle>
