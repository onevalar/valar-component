<script lang="ts">
	import { SliderField } from "$lib/registry/ui/slider-field/index.js";

	let {
		heightLabel = "Height",
		opacityLabel = "Opacity",
		decreaseHeight = "Decrease height",
		increaseHeight = "Increase height",
		decreaseOpacity = "Decrease opacity",
		increaseOpacity = "Increase opacity",
		currentValues = "Current values: {height}px / {opacity}",
	} = $props();

	let height = $state(32);
	let opacity = $state(0.6);
</script>

<div class="grid w-full max-w-sm gap-6">
	<SliderField
		label={heightLabel}
		decrementLabel={decreaseHeight}
		incrementLabel={increaseHeight}
		bind:value={height}
		min={16}
		max={96}
		unit="px"
	/>
	<SliderField
		label={opacityLabel}
		decrementLabel={decreaseOpacity}
		incrementLabel={increaseOpacity}
		bind:value={opacity}
		min={0}
		max={1}
		step={0.05}
	/>
	<p class="text-sm text-muted-foreground" aria-live="polite">
		{currentValues.replace("{height}", String(height)).replace("{opacity}", String(opacity))}
	</p>
</div>
