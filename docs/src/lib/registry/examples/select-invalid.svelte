<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		requiredFruit = "Required fruit",
		selectAFruit = "Select a fruit",
		requiredFruitOptions = "Required fruit options",
		pleaseSelectAFruit = "Please select a fruit.",
		apple = "Apple",
		banana = "Banana",
		blueberry = "Blueberry",
	} = $props();

	const fruits = $derived([
		{ value: "apple", label: apple },
		{ value: "banana", label: banana },
		{ value: "blueberry", label: blueberry },
	]);

	const id = $props.id();
	let value = $state("");
	const invalid = $derived(!value);
</script>

<Field.Field data-invalid={invalid || undefined} class="w-full max-w-48">
	<Field.Label for={id} required>{requiredFruit}</Field.Label>
	<Select.Root type="single" items={fruits} bind:value required name="requiredFruit">
		<Select.Trigger
			{id}
			aria-invalid={invalid}
			aria-required="true"
			aria-describedby={invalid ? `${id}-error` : undefined}
		>
			<Select.Value placeholder={selectAFruit} />
		</Select.Trigger>
		<Select.Content aria-label={requiredFruitOptions}>
			<Select.Group>
				{#each fruits as fruit (fruit.value)}
					<Select.Item value={fruit.value} label={fruit.label}>{fruit.label}</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
	{#if invalid}
		<Field.Error id={`${id}-error`}>{pleaseSelectAFruit}</Field.Error>
	{/if}
</Field.Field>
