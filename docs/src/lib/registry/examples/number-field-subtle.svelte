<script lang="ts">
	import { NumberField } from "$lib/registry/ui/number-field/index.js";

	let {
		hoverPlusMinusLabel = "Hover controls (− / +, no dividers)",
		hoverArrowsLabel = "Hover controls (left / right arrows, no dividers)",
		alwaysArrowsLabel = "Always-visible arrows (no dividers)",
		hintText = "Move the pointer over the field or focus it with the keyboard to reveal step controls. Touch devices keep controls visible.",
		decrementLabel = "Decrease",
		incrementLabel = "Increase",
		invalidMessage = "Enter a valid number.",
		locale = "en-US",
	} = $props();

	let width = $state<number | undefined>(360);
	let angle = $state<number | undefined>(45);
	let count = $state<number | undefined>(12);
</script>

<div class="grid w-full max-w-sm gap-5">
	<div class="grid gap-2">
		<label for="number-hover-plus-minus" class="text-sm font-medium">{hoverPlusMinusLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-hover-plus-minus"
			bind:value={width}
			controls="hover"
			min={0}
			max={1920}
			step={10}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-hover-arrows" class="text-sm font-medium">{hoverArrowsLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-hover-arrows"
			bind:value={angle}
			controls="hover"
			stepperIcon="arrows"
			min={0}
			max={360}
			step={15}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-always-arrows" class="text-sm font-medium">{alwaysArrowsLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-always-arrows"
			bind:value={count}
			stepperIcon="arrows"
			dividers={false}
			min={0}
			max={100}
		/>
	</div>
	<p class="text-xs text-muted-foreground">{hintText}</p>
</div>
