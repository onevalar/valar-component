<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		fontSize = "Font size",
		adjustTheSizeOfText = "Adjust the size of text across the app.",
		fontSizes = "Font sizes",
		defaultLabel = "Default",
		small = "Small",
		large = "Large",
	} = $props();

	const id = $props.id();
	const options = $derived([
		{ value: "default", label: defaultLabel },
		{ value: "small", label: small },
		{ value: "large", label: large },
	]);
	let value = $state("default");
</script>

<Field.Group class="max-w-xl">
	<Field.Field orientation="responsive" appearance="settings" class="rounded-lg border">
		<Field.Content>
			<Field.Label for={id}>{fontSize}</Field.Label>
			<Field.Description id={`${id}-description`}>{adjustTheSizeOfText}</Field.Description>
		</Field.Content>
		<Select.Root type="single" items={options} bind:value>
			<Select.Trigger size="settings" {id} aria-describedby={`${id}-description`}>
				<Select.Value />
			</Select.Trigger>
			<Select.Content appearance="settings" align="end" aria-label={fontSizes}>
				{#each options as option (option.value)}
					<Select.Item {...option} />
				{/each}
			</Select.Content>
		</Select.Root>
	</Field.Field>
</Field.Group>
