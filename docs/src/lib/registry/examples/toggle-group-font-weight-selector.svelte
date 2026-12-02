<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";

	let {
		fontWeightLabel = "Font Weight",
		use = "Use",
		toSetTheFontWeight = "to set the font weight.",
		light = "Light",
		normal = "Normal",
		medium = "Medium",
		bold = "Bold",
	} = $props();

	const weights = $derived([
		{ value: "light", label: light, class: "font-light" },
		{ value: "normal", label: normal, class: "font-normal" },
		{ value: "medium", label: medium, class: "font-medium" },
		{ value: "bold", label: bold, class: "font-bold" },
	]);

	let fontWeight = $state("normal");
</script>

<Field.Field>
	<Field.Label>{fontWeightLabel}</Field.Label>
	<ToggleGroup.Root type="single" bind:value={fontWeight} variant="outline" spacing={2} size="lg">
		{#each weights as weight (weight.value)}
			<ToggleGroup.Item
				value={weight.value}
				aria-label={weight.label}
				class="flex size-16 flex-col items-center justify-center rounded-xl"
			>
				<span class="text-2xl leading-none {weight.class}">Aa</span>
				<span class="text-xs text-muted-foreground">{weight.label}</span>
			</ToggleGroup.Item>
		{/each}
	</ToggleGroup.Root>
	<Field.Description>
		{use} <code class="rounded-md bg-muted px-1 py-0.5 font-mono">font-{fontWeight}</code>
		{toSetTheFontWeight}
	</Field.Description>
</Field.Field>
