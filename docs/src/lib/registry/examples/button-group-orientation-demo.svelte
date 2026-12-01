<script lang="ts">
	import Minus from "@lucide/svelte/icons/minus";
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let { controls = "Media controls", increase = "Increase", decrease = "Decrease" } = $props();
</script>

<ButtonGroup.Root orientation="vertical" aria-label={controls} class="h-fit">
	<Button aria-label={increase} variant="outline" size="icon">
		<Plus />
	</Button>
	<Button aria-label={decrease} variant="outline" size="icon">
		<Minus />
	</Button>
</ButtonGroup.Root>
