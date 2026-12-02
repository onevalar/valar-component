<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Icons">
	<ToggleGroup.Root type="multiple" variant="outline" spacing={2} size="sm">
		<ToggleGroup.Item
			value="star"
			aria-label={previewCopy("Toggle star", "切换星标")}
			class="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-foreground data-[state=on]:*:[svg]:stroke-foreground"
		>
			<IconPlaceholder
				lucide="StarIcon"
				tabler="IconStar"
				hugeicons="StarIcon"
				phosphor="StarIcon"
				remixicon="RiStarLine"
			/>
			{previewCopy("Star", "星标")}
		</ToggleGroup.Item>
		<ToggleGroup.Item
			value="heart"
			aria-label={previewCopy("Toggle heart", "切换爱心")}
			class="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-foreground data-[state=on]:*:[svg]:stroke-foreground"
		>
			<IconPlaceholder
				lucide="HeartIcon"
				tabler="IconHeart"
				hugeicons="FavouriteIcon"
				phosphor="HeartIcon"
				remixicon="RiHeartLine"
			/>
			{previewCopy("Heart", "爱心")}
		</ToggleGroup.Item>
		<ToggleGroup.Item
			value="bookmark"
			aria-label={previewCopy("Toggle bookmark", "切换书签")}
			class="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-foreground data-[state=on]:*:[svg]:stroke-foreground"
		>
			<IconPlaceholder
				lucide="BookmarkIcon"
				tabler="IconBookmark"
				hugeicons="BookmarkIcon"
				phosphor="BookmarkIcon"
				remixicon="RiBookmarkLine"
			/>
			{previewCopy("Bookmark", "书签")}
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</Example>
