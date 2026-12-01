<script lang="ts">
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let {
		smallExamples = "Small button examples",
		defaultExamples = "Default button examples",
		largeExamples = "Large button examples",
		small = "Small",
		regular = "Default",
		large = "Large",
		button = "Button",
		group = "Group",
		add = "Add",
	} = $props();
</script>

<div class="flex flex-col items-start gap-8">
	<ButtonGroup.Root aria-label={smallExamples}>
		<Button variant="outline" size="sm">{small}</Button>
		<Button variant="outline" size="sm">{button}</Button>
		<Button variant="outline" size="sm">{group}</Button>
		<Button aria-label={add} variant="outline" size="icon-sm">
			<Plus />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={defaultExamples}>
		<Button variant="outline">{regular}</Button>
		<Button variant="outline">{button}</Button>
		<Button variant="outline">{group}</Button>
		<Button aria-label={add} variant="outline" size="icon">
			<Plus />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={largeExamples}>
		<Button variant="outline" size="lg">{large}</Button>
		<Button variant="outline" size="lg">{button}</Button>
		<Button variant="outline" size="lg">{group}</Button>
		<Button aria-label={add} variant="outline" size="icon-lg">
			<Plus />
		</Button>
	</ButtonGroup.Root>
</div>
