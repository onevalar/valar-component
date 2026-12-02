<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		search = "Search",
		search2 = "Search...",
		searchIssues = "Search issues",
		searchQuery = "Search query:",
	} = $props();

	const id = $props.id();
	let query = $state("");
	let result = $state("");
</script>

<form
	class="grid w-full max-w-xs gap-2"
	onsubmit={(event) => {
		event.preventDefault();
		result = query.trim();
	}}
>
	<Field.Label for={id}>{searchIssues}</Field.Label>
	<Field.Field orientation="horizontal">
		<Input {id} type="search" bind:value={query} placeholder={search2} />
		<Button type="submit" disabled={!query.trim()}>{search}</Button>
	</Field.Field>
	{#if result}<p role="status" class="text-xs [overflow-wrap:anywhere] text-muted-foreground">
			{searchQuery}
			{result}
		</p>{/if}
</form>
