<script lang="ts">
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let { displayName = "Display name" } = $props();

	const id = $props.id();
</script>

<div class="grid w-full max-w-xs gap-2">
	<Label for={id}>{displayName}</Label>
	<Input {id} placeholder="Jordan Lee" />
</div>
