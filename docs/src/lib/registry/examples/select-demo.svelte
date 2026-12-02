<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		favoriteFruit = "Favorite fruit",
		selectAFruit = "Select a fruit",
		favoriteFruitOptions = "Favorite fruit options",
		fruitsLabel = "Fruits",
		apple = "Apple",
		banana = "Banana",
		blueberry = "Blueberry",
		grapes = "Grapes",
		pineapple = "Pineapple",
	} = $props();

	const fruits = $derived([
		{ value: "apple", label: apple },
		{ value: "banana", label: banana },
		{ value: "blueberry", label: blueberry },
		{ value: "grapes", label: grapes },
		{ value: "pineapple", label: pineapple },
	]);

	let value = $state("");
</script>

<Select.Root type="single" name="favoriteFruit" items={fruits} bind:value>
	<Select.Trigger class="w-full max-w-48" aria-label={favoriteFruit}>
		<Select.Value placeholder={selectAFruit} />
	</Select.Trigger>
	<Select.Content aria-label={favoriteFruitOptions}>
		<Select.Group>
			<Select.GroupHeading>{fruitsLabel}</Select.GroupHeading>
			{#each fruits as fruit (fruit.value)}
				<Select.Item value={fruit.value} label={fruit.label}>
					{fruit.label}
				</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
