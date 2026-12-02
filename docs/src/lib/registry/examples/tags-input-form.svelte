<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { TagsInput } from "$lib/registry/ui/tags-input/index.js";

	let {
		topics13TagsAt = "Topics (1–3 tags, at least 2 characters each)",
		listLabel = "Topics",
		tagsMustContainAtLeast = "Tags must contain at least 2 characters.",
		enterATopic = "Enter a topic",
		submit = "Submit",
		reset = "Reset",
		notSubmittedYet = "Not submitted yet",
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

	let result = $state<string>();
</script>

<form
	class="grid w-full max-w-sm gap-3"
	onsubmit={(event) => {
		event.preventDefault();
		result = JSON.stringify(new FormData(event.currentTarget).getAll("topics"));
	}}
>
	<label for="tags-form" class="text-sm font-medium">{topics13TagsAt}</label>
	<TagsInput
		{listLabel}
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
		id="tags-form"
		name="topics"
		required
		max={3}
		validate={(tag) => tag.length >= 2 || tagsMustContainAtLeast}
		placeholder={enterATopic}
	/>
	<div class="flex gap-2">
		<Button type="submit">{submit}</Button><Button type="reset" variant="outline">{reset}</Button>
	</div>
	<output class="text-sm break-all text-muted-foreground">{result ?? notSubmittedYet}</output>
</form>
