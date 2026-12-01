<script lang="ts">
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let { actions = "Split button actions", button = "Button", add = "Add" } = $props();
</script>

<ButtonGroup.Root aria-label={actions}>
	<Button variant="secondary">{button}</Button>
	<ButtonGroup.Separator />
	<Button aria-label={add} variant="secondary" size="icon">
		<Plus />
	</Button>
</ButtonGroup.Root>
