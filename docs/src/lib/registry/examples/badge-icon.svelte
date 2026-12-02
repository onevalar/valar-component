<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Badge } from "$lib/registry/ui/badge/index.js";

	const defaultCopy = {
		verified: "Verified",
		bookmark: "Bookmark",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex flex-wrap gap-2">
	<Badge variant="secondary">
		<BadgeCheckIcon data-icon="inline-start" />
		{copy.verified}
	</Badge>
	<Badge variant="outline">
		{copy.bookmark}
		<BookmarkIcon data-icon="inline-end" />
	</Badge>
</div>
