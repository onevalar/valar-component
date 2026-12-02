<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		picture = "Picture",
		selected = "Selected",
		chooseAPictureToPreviewFile = "Choose a picture to preview file selection.",
	} = $props();

	const id = $props.id();
	let files = $state<FileList>();
</script>

<Field.Field class="max-w-xs">
	<Field.Label for={id}>{picture}</Field.Label>
	<Input {id} type="file" accept="image/*" aria-describedby={`${id}-description`} bind:files />
	<Field.Description id={`${id}-description`}>{chooseAPictureToPreviewFile}</Field.Description>
	{#if files?.length}
		<p role="status" class="text-xs [overflow-wrap:anywhere] text-muted-foreground">
			{selected}
			{files[0].name}
		</p>
	{/if}
</Field.Field>
