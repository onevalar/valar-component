<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		lockedFruit = "Locked fruit",
		managedByYourWorkspace = "Managed by your workspace.",
		availableFruit = "Available fruit",
		selectAFruit = "Select a fruit",
		availableFruitOptions = "Available fruit options",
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
		{ value: "grapes", label: grapes, disabled: true },
		{ value: "pineapple", label: pineapple },
	]);

	const id = $props.id();
	let value = $state("");
</script>

<div class="flex w-full max-w-48 flex-col gap-3">
	<Select.Root type="single" items={fruits} value="apple" disabled>
		<Select.Trigger class="w-full" aria-label={lockedFruit} aria-describedby={id}>
			<Select.Value />
		</Select.Trigger>
	</Select.Root>
	<p {id} class="text-xs text-muted-foreground">{managedByYourWorkspace}</p>
	<Select.Root type="single" items={fruits} bind:value>
		<Select.Trigger class="w-full" aria-label={availableFruit}>
			<Select.Value placeholder={selectAFruit} />
		</Select.Trigger>
		<Select.Content aria-label={availableFruitOptions}>
			{#each fruits as fruit (fruit.value)}
				<Select.Item value={fruit.value} label={fruit.label} disabled={fruit.disabled}>
					{fruit.label}
				</Select.Item>
			{/each}
		</Select.Content>
	</Select.Root>
</div>
