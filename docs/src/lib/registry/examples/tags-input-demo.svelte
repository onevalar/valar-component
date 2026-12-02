<script lang="ts">
	import { untrack } from "svelte";
	import { TagsInput } from "$lib/registry/ui/tags-input/index.js";

	let {
		tagLabel = "Technology tags",
		pressEnterAfterTypingOr = "Press Enter after typing, or paste multiple tags",
		separateTagsWithCommasIn = "Separate tags with commas. In an empty field, press Backspace to select a tag and again to remove it.",
		chinese = "Chinese",
		removeTag = "Remove {tag}",
		requiredMessage = "Add at least one tag.",
		emptyTag = "A tag cannot be empty.",
		invalidTag = "Invalid tag.",
		duplicateTag = "This tag already exists.",
		maxTags = "Up to {max} tags.",
		addedTag = "Added {tag}",
		removedTag = "Removed {tag}",
		selectedTag = "Selected {tag}. Press Delete to remove it.",
	} = $props();

	let tags = $state(["Svelte", untrack(() => chinese)]);
</script>

<div class="grid w-full max-w-sm gap-3">
	<label for="tags-basic" class="text-sm font-medium">{tagLabel}</label>
	<TagsInput
		listLabel={tagLabel}
		removeLabel={(tag) => removeTag.replace("{tag}", () => String(tag))}
		{requiredMessage}
		messages={{
			empty: emptyTag,
			invalid: invalidTag,
			duplicate: duplicateTag,
			max: (max) => maxTags.replace("{max}", () => String(max)),
			added: (tag) => addedTag.replace("{tag}", () => String(tag)),
			removed: (tag) => removedTag.replace("{tag}", () => String(tag)),
			selected: (tag) => selectedTag.replace("{tag}", () => String(tag)),
		}}
		id="tags-basic"
		bind:value={tags}
		placeholder={pressEnterAfterTypingOr}
		aria-describedby="tags-hint"
	/>
	<p id="tags-hint" class="text-xs text-muted-foreground">
		{separateTagsWithCommasIn}
	</p>
	<output class="text-sm break-all text-muted-foreground">{JSON.stringify(tags)}</output>
</div>
