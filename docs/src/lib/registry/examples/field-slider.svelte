<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";

	const defaultCopy = {
		priceRange: "Price Range",
		setYourBudgetRange: "Set your budget range:",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let value = $state([200, 800]);
</script>

<Field.Field class="w-full max-w-xs">
	<Field.Title>{copy.priceRange}</Field.Title>
	<Field.Description>
		{copy.setYourBudgetRange} <span class="font-medium tabular-nums">${value[0]}</span> –
		<span class="font-medium tabular-nums">${value[1]}</span>
	</Field.Description>
	<Slider
		type="multiple"
		bind:value
		max={1000}
		min={0}
		step={10}
		class="mt-2 w-full"
		aria-label={copy.priceRange}
	/>
</Field.Field>
