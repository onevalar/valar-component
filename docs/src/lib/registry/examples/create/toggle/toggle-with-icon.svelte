<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Icon">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle aria-label={previewCopy("Toggle bookmark", "切换书签")} pressed>
			<IconPlaceholder
				lucide="BookmarkIcon"
				tabler="IconBookmark"
				hugeicons="BookmarkIcon"
				phosphor="BookmarkIcon"
				remixicon="RiBookmarkLine"
				class="group-data-[state=on]/toggle:fill-accent-foreground"
			/>
		</Toggle>
		<Toggle variant="outline" aria-label={previewCopy("Toggle bookmark outline", "切换描边书签")}>
			<IconPlaceholder
				lucide="BookmarkIcon"
				tabler="IconBookmark"
				hugeicons="BookmarkIcon"
				phosphor="BookmarkIcon"
				remixicon="RiBookmarkLine"
				class="group-data-[state=on]/toggle:fill-accent-foreground"
			/>
			{previewCopy("Bookmark", "书签")}
		</Toggle>
	</div>
</Example>
