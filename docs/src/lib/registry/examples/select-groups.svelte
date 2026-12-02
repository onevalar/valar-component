<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		produce = "Produce",
		selectAFruit = "Select a fruit",
		produceOptions = "Produce options",
		fruitsLabel = "Fruits",
		vegetablesLabel = "Vegetables",
		apple = "Apple",
		banana = "Banana",
		blueberry = "Blueberry",
		carrot = "Carrot",
		broccoli = "Broccoli",
		spinach = "Spinach",
	} = $props();

	const fruits = $derived([
		{ value: "apple", label: apple },
		{ value: "banana", label: banana },
		{ value: "blueberry", label: blueberry },
	]);

	const vegetables = $derived([
		{ value: "carrot", label: carrot },
		{ value: "broccoli", label: broccoli },
		{ value: "spinach", label: spinach },
	]);

	let value = $state("");
</script>

<Select.Root type="single" items={[...fruits, ...vegetables]} bind:value>
	<Select.Trigger class="w-full max-w-48" aria-label={produce}>
		<Select.Value placeholder={selectAFruit} />
	</Select.Trigger>
	<Select.Content aria-label={produceOptions}>
		<Select.Group>
			<Select.GroupHeading>{fruitsLabel}</Select.GroupHeading>
			{#each fruits as fruit (fruit.value)}
				<Select.Item value={fruit.value} label={fruit.label}>{fruit.label}</Select.Item>
			{/each}
		</Select.Group>
		<Select.Separator decorative />
		<Select.Group>
			<Select.GroupHeading>{vegetablesLabel}</Select.GroupHeading>
			{#each vegetables as vegetable (vegetable.value)}
				<Select.Item value={vegetable.value} label={vegetable.label}>{vegetable.label}</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
