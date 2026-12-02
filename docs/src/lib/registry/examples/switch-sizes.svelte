<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	let { createMore = "Create more", usePointerCursors = "Use pointer cursors" } = $props();

	const id = $props.id();
</script>

<Field.Group class="w-full max-w-xs">
	<Field.Field orientation="horizontal">
		<Field.Label for={`${id}-sm`}>{createMore}</Field.Label>
		<Switch id={`${id}-sm`} size="sm" />
	</Field.Field>
	<Field.Field orientation="horizontal">
		<Field.Label for={`${id}-default`}>{usePointerCursors}</Field.Label>
		<Switch id={`${id}-default`} size="default" />
	</Field.Field>
</Field.Group>
