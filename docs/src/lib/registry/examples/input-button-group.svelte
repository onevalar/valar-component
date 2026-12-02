<script lang="ts">
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let { search = "Search", typeToSearch = "Type to search..." } = $props();
</script>

<Field.Field>
	<Field.Label for="input-button-group">{search}</Field.Label>
	<ButtonGroup.Root>
		<Input id="input-button-group" placeholder={typeToSearch} />
		<Button variant="outline">{search}</Button>
	</ButtonGroup.Root>
</Field.Field>
