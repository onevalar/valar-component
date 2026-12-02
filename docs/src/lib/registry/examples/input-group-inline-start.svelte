<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		inputText = "Input",
		searchText = "Search...",
		iconPositionedAtTheStart = "Icon positioned at the start.",
	} = $props();
</script>

<Field.Field class="max-w-sm">
	<Field.Label for="inline-start-input">{inputText}</Field.Label>
	<InputGroup.Root>
		<InputGroup.Input id="inline-start-input" placeholder={searchText} />
		<InputGroup.Addon align="inline-start">
			<SearchIcon class="text-muted-foreground" />
		</InputGroup.Addon>
	</InputGroup.Root>
	<Field.Description>{iconPositionedAtTheStart}</Field.Description>
</Field.Field>
