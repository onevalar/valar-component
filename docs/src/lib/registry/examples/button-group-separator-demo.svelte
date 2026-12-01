<script lang="ts">
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let { actions = "Clipboard actions", copy = "Copy", paste = "Paste" } = $props();
</script>

<ButtonGroup.Root aria-label={actions}>
	<Button variant="secondary" size="sm">{copy}</Button>
	<ButtonGroup.Separator />
	<Button variant="secondary" size="sm">{paste}</Button>
</ButtonGroup.Root>
