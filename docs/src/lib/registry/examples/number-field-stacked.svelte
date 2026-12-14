<script lang="ts">
	import { NumberField } from "$lib/registry/ui/number-field/index.js";

	let {
		inlineAlwaysLabel = "Right side-by-side (− / +, always visible)",
		inlineHoverLabel = "Right side-by-side (arrows, show on hover)",
		alwaysStackedLabel = "Right stacked up/down (always visible)",
		hoverStackedLabel = "Right stacked up/down (show on hover)",
		hintText = "Compare right side-by-side (24×24px buttons, easier to click) with right stacked up/down (more compact for narrow columns).",
		decrementLabel = "Decrease",
		incrementLabel = "Increase",
		invalidMessage = "Enter a valid number.",
		locale = "en-US",
	} = $props();

	let inlineWidth = $state<number | undefined>(360);
	let inlineAngle = $state<number | undefined>(45);
	let stackedWidth = $state<number | undefined>(360);
	let stackedRadius = $state<number | undefined>(8);
</script>

<div class="grid w-full max-w-sm gap-5">
	<div class="grid gap-2">
		<label for="number-inline-always" class="text-sm font-medium">{inlineAlwaysLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-inline-always"
			bind:value={inlineWidth}
			layout="inline"
			min={0}
			max={1920}
			step={10}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-inline-hover" class="text-sm font-medium">{inlineHoverLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-inline-hover"
			bind:value={inlineAngle}
			layout="inline"
			controls="hover"
			stepperIcon="arrows"
			min={0}
			max={360}
			step={15}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-stacked-always" class="text-sm font-medium">{alwaysStackedLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-stacked-always"
			bind:value={stackedWidth}
			layout="stacked"
			min={0}
			max={1920}
			step={10}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-stacked-hover" class="text-sm font-medium">{hoverStackedLabel}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-stacked-hover"
			bind:value={stackedRadius}
			layout="stacked"
			controls="hover"
			min={0}
			max={32}
			step={2}
		/>
	</div>
	<p class="text-xs text-muted-foreground">{hintText}</p>
</div>
