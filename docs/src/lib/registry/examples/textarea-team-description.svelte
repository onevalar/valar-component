<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let {
		descriptionLabel = "Description",
		writeADescriptionForYour = "Write a description for your team…",
		characters = "characters",
	} = $props();

	const id = $props.id();
	const limit = 255;
	let description = $state("");
</script>

<Field.Field class="max-w-[640px]">
	<Field.Label for={id}>{descriptionLabel}</Field.Label>
	<Textarea
		{id}
		bind:value={description}
		appearance="settings"
		maxlength={limit}
		aria-describedby={`${id}-count`}
		placeholder={writeADescriptionForYour}
	/>
	<p id={`${id}-count`} class="text-right text-xs text-muted-foreground tabular-nums">
		{description.length} / {limit}
		{characters}
	</p>
</Field.Field>
