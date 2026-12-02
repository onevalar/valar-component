<script lang="ts">
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state([0.3, 0.7]);
</script>

<Example title="Controlled">
	<div class="grid w-full gap-3">
		<div class="flex items-center justify-between gap-2">
			<Label for="slider-demo-temperature">{previewCopy("Temperature", "温度")}</Label>
			<span class="text-sm text-muted-foreground">
				{value.join(", ")}
			</span>
		</div>
		<Slider
			id="slider-demo-temperature"
			thumbLabels={[
				previewCopy("Minimum temperature", "最低温度"),
				previewCopy("Maximum temperature", "最高温度"),
			]}
			type="multiple"
			bind:value
			min={0}
			max={1}
			step={0.1}
		/>
	</div>
</Example>
