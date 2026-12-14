<script lang="ts">
	import { NumberField } from "$lib/registry/ui/number-field/index.js";

	let {
		optionALabel = "Option A: Unified right vertical drag handle (Shift ×10)",
		optionBStackedLabel = "Option B: Leading prefix drag + right up/down buttons (click / hold only)",
		optionBInlineLabel = "Option B (inline): Leading prefix drag + right hover buttons (click / hold only)",
		hintText = "Responsibilities never mix: drag handles highlight as a single unit with a resize cursor; step buttons highlight individually with a normal pointer for click and press-and-hold only.",
		decrementLabel = "Decrease",
		incrementLabel = "Increase",
		invalidMessage = "Enter a valid number.",
		locale = "en-US",
	} = $props();

	let angle = $state<number | undefined>(45);
	let width = $state<number | undefined>(360);
	let offsetX = $state<number | undefined>(120);
</script>

<div class="grid w-full max-w-sm gap-5">
	<div class="grid gap-2">
		<label for="number-option-a-scrub" class="text-sm font-medium">{optionALabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-option-a-scrub"
			bind:value={angle}
			layout="scrub"
			min={0}
			max={360}
			step={1}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-option-b-stacked" class="text-sm font-medium">{optionBStackedLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-option-b-stacked"
			bind:value={width}
			layout="stacked"
			prefix="W"
			scrub
			repeat
			min={0}
			max={1920}
			step={1}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-option-b-inline" class="text-sm font-medium">{optionBInlineLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-option-b-inline"
			bind:value={offsetX}
			layout="inline"
			controls="hover"
			prefix="X"
			scrub
			repeat
			min={-960}
			max={960}
			step={1}
		/>
	</div>
	<p class="text-xs text-muted-foreground">{hintText}</p>
</div>
